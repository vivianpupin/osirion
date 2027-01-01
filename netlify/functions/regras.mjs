// Instala as regras do Firestore (as mesmas de firestore.rules) usando a conta de serviço da FIREBASE_SA.
// Assim ninguém precisa colar as regras à mão no console. O texto é fixo aqui: quem chama não escolhe nada.
// Se as regras instaladas já são estas, não faz nada. Ao mudar firestore.rules, atualizar REGRAS abaixo também.
import admin from "firebase-admin";
import { db } from "../lib/push.mjs";

const REGRAS = "rules_version = '2';\n// Cada pessoa só lê e escreve a própria jornada.\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /jornadas/{uid} {\n      allow read, write: if request.auth != null && request.auth.uid == uid;\n    }\n    // a inscrição das notificações e os horários de cada pessoa\n    match /avisos/{uid} {\n      allow read, write: if request.auth != null && request.auth.uid == uid;\n    }\n    // o perfil da ponte: nome, nível, o universo e as conquistas (nunca os sonhos).\n    // Quem tem conta pode abrir um perfil pelo endereço (não dá para listar todos); só a dona escreve.\n    match /perfis/{uid} {\n      allow get: if request.auth != null;\n      allow list: if false;\n      // a lista de quem está ligado (ligados) só a função da ponte escreve: ninguém se liga sozinho a outra pessoa\n      allow create: if request.auth != null && request.auth.uid == uid && !('ligados' in request.resource.data);\n      allow update: if request.auth != null && request.auth.uid == uid && !request.resource.data.diff(resource.data).affectedKeys().hasAny(['ligados']);\n      allow delete: if false;\n    }\n    // os convites da ponte, guardados pelo e-mail de quem foi chamado: só essa pessoa lê\n    match /convites/{email} {\n      allow get: if request.auth != null && request.auth.token.email != null && request.auth.token.email.lower() == email;\n      allow list, write: if false;\n    }\n    // os encontros entre duas pessoas: só as duas leem; quem escreve é a função da ponte\n    match /encontros/{id} {\n      allow read: if request.auth != null && request.auth.uid in resource.data.membros;\n      allow write: if false;\n      // os sonhos da manhã ficam lacrados: só a função abre, e só para quem já anotou o seu\n      match /sonhos/{quem} {\n        allow read, write: if false;\n      }\n    }\n  }\n}\n";
let feito = false;

export default async () => {
  if (!process.env.FIREBASE_SA) return Response.json({ ok: false, erro: "sem FIREBASE_SA" }, { status: 503 });
  if (feito) return Response.json({ ok: true, ja: true });
  try {
    db();
    const sr = admin.securityRules();
    const atual = await sr.getFirestoreRuleset().catch(() => null);
    const igual = atual && (atual.source || []).some(f => (f.content || "").trim() === REGRAS.trim());
    if (!igual) await sr.releaseFirestoreRulesetFromSource(REGRAS);
    feito = true;
    return Response.json({ ok: true, instalou: !igual });
  } catch (e) {
    return Response.json({ ok: false, erro: String(e && e.message || e).slice(0, 300) }, { status: 500 });
  }
};
