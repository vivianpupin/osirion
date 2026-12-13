// Voz ao vivo: o app fala direto com a OpenAI (WebRTC) e o texto aparece enquanto a pessoa conta o sonho.
// Esta função só entrega uma chave temporária (dura pouco e só serve para transcrever); a chave de verdade fica no Netlify.
// GET: diz se está pronto. POST (com o login da pessoa): devolve { segredo }.
// OPENAI_MODELO_VIVO troca o modelo, se quiser.
import { auth } from "../lib/push.mjs";

const CONTEXTO = "Relato de um sonho, em português do Brasil, contado logo ao acordar, em primeira pessoa e no presente. "
  + "Pode falar de sonho lúcido, viagem astral, projeção, paralisia do sono, nevoeiro, vibrações, Osirion, Duat, Arhat.";
const PALAVRAS = ["sonho", "sonho lúcido", "viagem astral", "projeção", "paralisia do sono", "nevoeiro", "vibrações", "Osirion", "Duat", "Arhat", "déjà vu"];

export default async req => {
  const chave = process.env.OPENAI_API_KEY;
  if (req.method === "GET") return Response.json({ pronto: !!chave && !!process.env.FIREBASE_SA });
  if (!chave || !process.env.FIREBASE_SA) return Response.json({ ok: false }, { status: 503 });
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  try { await auth().verifyIdToken(tok); } catch (e) { return Response.json({ ok: false }, { status: 401 }); }

  // o modelo mais novo, que escreve enquanto a pessoa fala; se a conta ainda não tiver ele, o gpt-4o-transcribe
  const modelos = process.env.OPENAI_MODELO_VIVO ? [process.env.OPENAI_MODELO_VIVO] : ["gpt-live-transcribe", "gpt-4o-transcribe"];
  let r, modelo;
  for (modelo of modelos) {
    const transcricao = { model: modelo, language: "pt" };
    if (/^gpt-(live-)?transcribe$/.test(modelo)) transcricao.keywords = PALAVRAS;
    else transcricao.prompt = CONTEXTO;
    r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: { Authorization: "Bearer " + chave, "Content-Type": "application/json" },
      body: JSON.stringify({
        expires_after: { anchor: "created_at", seconds: 600 },
        session: {
          type: "transcription",
          audio: { input: {
            transcription: transcricao,
            noise_reduction: { type: "near_field" },
            // pausas de quem lembra o sonho: 0,7 s de silêncio fecha a frase
            turn_detection: { type: "server_vad", threshold: 0.5, prefix_padding_ms: 300, silence_duration_ms: 700 },
          } },
        },
      }),
    });
    if (r.ok) break;
    let erro = r.status;
    try { erro = r.status + " " + (await r.text()).slice(0, 300); } catch (e) {}
    console.error("voz-ao-vivo", modelo, erro);
  }
  if (!r.ok) return Response.json({ ok: false, erro: r.status }, { status: 502 });
  const j = await r.json();
  const segredo = j.value || (j.client_secret && j.client_secret.value);
  if (!segredo) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ segredo, modelo });
};
