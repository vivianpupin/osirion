// A ponte entre os mundos: liga duas contas e cuida dos encontros no sonho.
// Tudo o que mexe em duas pessoas passa por aqui (o app de uma pessoa não escreve no documento da outra).
// POST com o login da pessoa (Authorization: Bearer <idToken>) e { acao, ... }.
//   convidar { email }      guarda o convite para esse e-mail (e avisa, se a pessoa já tem conta)
//   ligar { com }           aceita o convite de "com": os dois perfis ficam ligados
//   recusar { com }         apaga o convite
//   souDona {}              a conta da dona do Osirion se registra (confere pelo e-mail, guardado só como hash)
//   dona {}                 devolve a conta da dona: quem entra no app recebe o chamado dela para a ponte
//   aceitarLink { com }     quem abriu o link de "com" e aceitou: os dois perfis ficam ligados
//   pedir { para, noite, lugar, recado }   pede um encontro
//   responder { id, sim }   aceita ou recusa o encontro
//   sonho { id, txt }       guarda o sonho da manhã do encontro (lacrado); devolve o da outra pessoa se ela já anotou
//   guardar { id, bateu }   guarda no fio entre os dois o que bateu
//   universoIr { ed } / universoVer { ed } / universoSonho { ed, tipo, palavras }   o encontro dos universos (ed = a noite)
import admin from "firebase-admin";
import { createHash } from "node:crypto";
import { db, auth, chaves, enviarDoc } from "../lib/push.mjs";

const FV = admin.firestore.FieldValue;
const limpa = (t, n) => String(t || "").replace(/\s+/g, " ").trim().slice(0, n);
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const isoOk = s => /^\d{4}-\d{1,2}-\d{1,2}$/.test(s);

async function avisar(d, uid, body) {
  try {
    const k = await chaves(d), s = await d.doc("avisos/" + uid).get();
    await enviarDoc(k, s, [{ title: "Osirion", body, tag: "ponte", url: "./?aba=atos&abrir=ponte" }], 86400);
  } catch (e) {}
}

const DONA = "c028e3a8e07118231793d6e5e71422d7272af8dbcb01ff4951e62032213f186c";

export default async req => {
  if (!process.env.FIREBASE_SA) return Response.json({ ok: false, erro: "sem FIREBASE_SA" }, { status: 503 });
  if (req.method !== "POST") return Response.json({ ok: false }, { status: 405 });
  const d = db();
  let eu;
  try { eu = await auth().verifyIdToken((req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "")); }
  catch (e) { return Response.json({ ok: false }, { status: 401 }); }
  let c; try { c = await req.json(); } catch (e) { return Response.json({ ok: false }, { status: 400 }); }
  const uid = eu.uid, meuEmail = (eu.email || "").toLowerCase();
  const perfil = async u => { const s = await d.doc("perfis/" + u).get(); return s.exists ? s.data() : null; };
  const meu = (await perfil(uid)) || {}, meuNome = limpa(meu.nome, 40) || "Alguém";
  const ligado = u => (meu.ligados || []).includes(u);
  const encontro = async id => {
    const ref = d.doc("encontros/" + limpa(id, 60)), s = await ref.get();
    if (!s.exists || !(s.data().membros || []).includes(uid)) return null;
    return { ref, e: s.data(), outro: s.data().membros.find(m => m !== uid) };
  };

  if (c.acao === "convidar") {
    const email = limpa(c.email, 120).toLowerCase();
    if (!emailOk(email) || email === meuEmail) return Response.json({ ok: false, erro: "email" }, { status: 400 });
    await d.doc("convites/" + email).set({ de: { [uid]: { nome: meuNome, em: Date.now() } } }, { merge: true });
    try { const u = await auth().getUserByEmail(email); if (!ligado(u.uid)) await avisar(d, u.uid, `${meuNome} quer se ligar a você na ponte entre os mundos.`); } catch (e) {}
    return Response.json({ ok: true });
  }
  if (c.acao === "ligar" || c.acao === "recusar") {
    const com = limpa(c.com, 128), ref = d.doc("convites/" + meuEmail), s = await ref.get();
    if (!meuEmail || !s.exists || !((s.data().de || {})[com])) return Response.json({ ok: false, erro: "sem convite" }, { status: 404 });
    await ref.update({ ["de." + com]: FV.delete() });
    if (c.acao === "recusar") return Response.json({ ok: true });
    await d.doc("perfis/" + uid).set({ ligados: FV.arrayUnion(com) }, { merge: true });
    await d.doc("perfis/" + com).set({ ligados: FV.arrayUnion(uid) }, { merge: true });
    await avisar(d, com, `${meuNome} aceitou se ligar a você na ponte entre os mundos.`);
    return Response.json({ ok: true });
  }
  // a dona do Osirion: todo mundo que entra no app recebe o chamado dela (uma vez) para a ponte
  if (c.acao === "souDona") {
    if (createHash("sha256").update(meuEmail).digest("hex") !== DONA) return Response.json({ ok: false }, { status: 403 });
    const ref = d.doc("config/dona"), ja = await ref.get();
    if (!ja.exists || !ja.data().uid) await ref.set({ uid }, { merge: true });
    return Response.json({ ok: true });
  }
  if (c.acao === "dona") {
    const s = await d.doc("config/dona").get();
    return Response.json({ ok: true, uid: s.exists ? s.data().uid || null : null });
  }
  // o convite por link: quem abriu o link de alguém e tocou em Aceitar fica ligado a essa pessoa
  if (c.acao === "aceitarLink") {
    const com = limpa(c.com, 128);
    if (!com || com === uid || !(await perfil(com))) return Response.json({ ok: false, erro: "sem perfil" }, { status: 404 });
    if (!ligado(com)) {
      await d.doc("perfis/" + uid).set({ ligados: FV.arrayUnion(com) }, { merge: true });
      await d.doc("perfis/" + com).set({ ligados: FV.arrayUnion(uid) }, { merge: true });
      await avisar(d, com, `${meuNome} aceitou o seu chamado e entrou na sua ponte entre os mundos.`);
    }
    return Response.json({ ok: true });
  }
  if (c.acao === "pedir") {
    const para = limpa(c.para, 128);
    if (!ligado(para) || !isoOk(c.noite)) return Response.json({ ok: false }, { status: 400 });
    // explorar junto: a exploração (qual, quanto tempo, as escolhas) vai no convite
    const ex = c.explo && typeof c.explo === "object" ? { id: limpa(c.explo.id, 20), alvo: limpa(c.explo.alvo, 80), sem: Math.max(1, Math.min(4, Math.round(+c.explo.sem) || 1)), esc: Array.isArray(c.explo.esc) ? c.explo.esc.slice(0, 4).map(x => limpa(x, 60)).filter(Boolean) : [], ini: /^\d{4}-\d{2}-\d{2}$/.test(c.explo.ini || "") ? c.explo.ini : "", noites: [1, 7].includes(+c.explo.noites) ? +c.explo.noites : 0, nomes: Array.isArray(c.explo.nomes) ? c.explo.nomes.slice(0, 2).map(x => limpa(x, 40)).filter(Boolean) : [] } : null;
    const ref = await d.collection("encontros").add(Object.assign({ membros: [uid, para], de: uid, para, noite: c.noite, lugar: limpa(c.lugar, 80), recado: limpa(c.recado, 160), estado: "pedido", anotou: {}, guardado: {}, criado: Date.now() }, ex && ex.id ? { explo: ex } : {}));
    await avisar(d, para, ex && ex.id ? `${meuNome} te chamou para uma expedição do lado de lá.` : `${meuNome} te convidou para um encontro no sonho.`);
    return Response.json({ ok: true, id: ref.id });
  }
  if (c.acao === "responder") {
    const x = await encontro(c.id);
    if (!x || x.e.para !== uid || x.e.estado !== "pedido") return Response.json({ ok: false }, { status: 404 });
    const msg = limpa(c.msg, 160);
    await x.ref.update(Object.assign({ estado: c.sim ? (x.e.explo ? "junto" : "marcado") : "recusado", respondido: Date.now() }, msg ? { resposta: msg } : {}));
    if (c.sim || msg) await avisar(d, x.outro, (c.sim ? (x.e.explo ? `${meuNome} entrou na expedição.` : `${meuNome} aceitou o encontro no sonho.`) : `${meuNome} respondeu ao seu convite.`) + (msg ? ` “${msg}”` : ""));
    return Response.json({ ok: true });
  }
  // quem para uma exploração a dois avisa a outra pessoa, que pode continuar por sua conta
  if (c.acao === "parar") {
    const x = await encontro(c.id);
    if (!x || x.e.estado !== "junto") return Response.json({ ok: false }, { status: 404 });
    await x.ref.update({ estado: "parado", parou: uid, parado: Date.now() });
    await avisar(d, x.outro, `${meuNome} saiu da expedição. Você pode continuar por sua conta.`);
    return Response.json({ ok: true });
  }
  // a expedição em grupo: quem chamou conta para cada pessoa quem mais está nela (até duas outras)
  if (c.acao === "nomes") {
    const x = await encontro(c.id);
    if (!x || x.e.estado !== "junto" || !x.e.explo) return Response.json({ ok: false }, { status: 404 });
    await x.ref.update({ "explo.nomes": Array.isArray(c.nomes) ? c.nomes.slice(0, 2).map(n => limpa(n, 40)).filter(Boolean) : [] });
    return Response.json({ ok: true });
  }
  if (c.acao === "sonho") {
    const x = await encontro(c.id);
    if (!x || x.e.estado !== "marcado") return Response.json({ ok: false }, { status: 404 });
    const txt = limpa(c.txt, 4000);
    // os sonhos ficam numa parte que o app não lê direto: só esta função abre o da outra pessoa, e só para quem já anotou o seu
    if (txt && !(x.e.anotou || {})[uid]) {
      await x.ref.collection("sonhos").doc(uid).set({ txt, em: Date.now() });
      await x.ref.update({ ["anotou." + uid]: true });
      if ((x.e.anotou || {})[x.outro]) await avisar(d, x.outro, `${meuNome} anotou o sonho do encontro. Os dois sonhos estão abertos.`);
    }
    const meuS = await x.ref.collection("sonhos").doc(uid).get();
    if (!meuS.exists) return Response.json({ ok: true, dela: null });
    const dela = await x.ref.collection("sonhos").doc(x.outro).get();
    return Response.json({ ok: true, dela: dela.exists ? dela.data().txt : null });
  }
  if (c.acao === "guardar") {
    const x = await encontro(c.id);
    if (!x) return Response.json({ ok: false }, { status: 404 });
    const bateu = (Array.isArray(c.bateu) ? c.bateu : []).slice(0, 8).map(b => limpa(b, 30));
    const forca = Math.max(0, Math.min(100, Math.round(+c.forca || 0)));
    await x.ref.update({ ["guardado." + uid]: { bateu, forca, em: Date.now() } });
    return Response.json({ ok: true });
  }
  // o mapa dos alvos: a contagem de viagens de todos os sonhadores para cada lugar (só o lugar e se chegou)
  if (c.acao === "alvosVer") {
    const ref = d.doc("alvos/contagem"), k = v => limpa(v, 60).replace(/[^a-z0-9_]/g, "");
    if (c.viagem && k(c.viagem.k)) { const kk = k(c.viagem.k), up = { t: { [kk]: FV.increment(1) } }; if (c.viagem.chegou) up.c = { [kk]: FV.increment(1) }; await ref.set(up, { merge: true }); }
    const x = (await ref.get()).data() || {}, n = {};
    for (const kk of (Array.isArray(c.ks) ? c.ks : []).slice(0, 200).map(k)) if (kk && (x.t || {})[kk]) n[kk] = { t: x.t[kk], c: (x.c || {})[kk] || 0 };
    return Response.json({ ok: true, n });
  }
  // o encontro dos universos: numa noite de lua cheia, solstício ou equinócio, todos os sonhadores dormem com o mesmo lugar.
  // Guarda só quem vai, as contagens e as palavras dos sonhos (sem texto e sem nome). Uma palavra só aparece quando duas pessoas ou mais sonharam com ela.
  if (c.acao === "universoIr" || c.acao === "universoVer" || c.acao === "universoSonho") {
    const ed = String(c.ed || ""), t = Date.parse(ed + "T12:00:00Z");
    if (!isoOk(ed) || !(Math.abs(t - Date.now()) < 40 * 864e5)) return Response.json({ ok: false }, { status: 400 });
    const ref = d.doc("universos/" + ed), eu = ref.collection("gente").doc(uid), minha = await eu.get();
    let vou = minha.exists, anotei = vou && !!minha.data().anotou;
    if (c.acao === "universoIr" && !vou) { await eu.set({ em: Date.now() }); await ref.set({ vao: FV.increment(1) }, { merge: true }); vou = true; }
    if (c.acao === "universoSonho" && vou && !anotei) {
      const tipo = Math.max(0, Math.min(4, Math.round(+c.tipo || 0)));
      const pal = [...new Set((Array.isArray(c.palavras) ? c.palavras : []).map(w => limpa(w, 24).toLowerCase()).filter(w => /^\p{Ll}{4,24}$/u.test(w)))].slice(0, 30);
      await eu.set({ anotou: Date.now() }, { merge: true }); anotei = true;
      const up = { anotaram: FV.increment(1) };
      if (tipo >= 1) up.lembraram = FV.increment(1);
      if (tipo >= 3) up.lucidos = FV.increment(1);
      if (pal.length) up.p = Object.fromEntries(pal.map(w => [w, FV.increment(1)]));
      await ref.set(up, { merge: true });
    }
    const s = await ref.get(), x = s.exists ? s.data() : {};
    const palavras = vou ? Object.entries(x.p || {}).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 14) : [];
    return Response.json({ ok: true, vou, anotei, vao: x.vao || 0, anotaram: x.anotaram || 0, lembraram: x.lembraram || 0, lucidos: x.lucidos || 0, palavras });
  }
  return Response.json({ ok: false }, { status: 400 });
};
