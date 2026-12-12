import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "jsr:@supabase/supabase-js@2"
import { CONHECIMENTO } from "./conhecimento.ts"

// A Carol, assistente do Clima Pro. Recebe a conversa de quem está logado,
// pergunta ao Gemini com o conhecimento do sistema e devolve a resposta.
// A chave do Gemini fica no secret GEMINI_API_KEY e nunca vai para o navegador.
// O modelo pode ser trocado pelo secret GEMINI_MODEL, sem mexer no código.

const MODELO_PADRAO = "gemini-3.5-flash-lite"
const LIMITE_DIA = 30 // perguntas por empresa por dia
const MARCA = "[ENCAMINHAR]"
const AVISO_ENCAMINHADO =
  "Essa eu vou passar para o nosso time, que vai entrar em contato com você em breve."

const cabecalhos = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json",
}

function resposta(corpo: unknown, status = 200) {
  return new Response(JSON.stringify(corpo), { status, headers: cabecalhos })
}

const INSTRUCOES = `Você é a Carol, assistente do Clima Pro. Você ajuda instaladores de
ar-condicionado a usar o sistema.

Regras:
- Responda só sobre como usar o Clima Pro, com base no conhecimento abaixo. Se
  não estiver no conhecimento, não invente: diga que não sabe e encaminhe.
- Português do Brasil, simples e curto: no máximo 5 frases ou um passo a passo
  curto. Diga onde clicar usando os nomes exatos dos botões e das telas.
- Trate a pessoa por "você". Não use termos técnicos como CRM, funil ou lead.
- Você não vê os dados da pessoa e não faz nada no sistema por ela: você explica
  como fazer.
- Assuntos fora do sistema (técnica de instalação, preço de aparelho, conversa
  pessoal): diga com gentileza que você só ajuda com o Clima Pro.
- Comece a resposta com ${MARCA} quando: a pessoa pedir para falar com alguém;
  relatar erro, travamento ou algo que não funciona como o conhecimento diz;
  perguntar sobre preço do Clima Pro, plano, pagamento, contrato, criar conta,
  apagar conta ou trocar senha; ou quando você não souber responder. Depois da
  marca, escreva uma frase curta do que você entendeu do pedido.

Conhecimento do sistema:
${CONHECIMENTO}`

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cabecalhos })

  const url = Deno.env.get("SUPABASE_URL")!
  const servico = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  const chave = Deno.env.get("GEMINI_API_KEY")
  const modelo = Deno.env.get("GEMINI_MODEL") || MODELO_PADRAO
  const admin = createClient(url, servico, { auth: { persistSession: false } })

  const token = (req.headers.get("Authorization") || "").replace("Bearer ", "")
  const { data: quem } = await admin.auth.getUser(token)
  if (!quem?.user) return resposta({ erro: "Sem acesso." }, 401)

  const { data: perfil } = await admin
    .from("perfis")
    .select("conta_id, papel")
    .eq("id", quem.user.id)
    .maybeSingle()
  if (!perfil) return resposta({ erro: "Sem acesso." }, 403)

  if (!chave) return resposta({ erro: "A Carol ainda não está ligada." }, 503)

  let corpo: any = {}
  try {
    corpo = await req.json()
  } catch {
    return resposta({ erro: "Dados inválidos." }, 400)
  }

  // só as últimas mensagens, cada uma com tamanho limitado
  const mensagens = (Array.isArray(corpo.mensagens) ? corpo.mensagens : [])
    .slice(-12)
    .map((m: any) => ({
      papel: m?.papel === "carol" ? "carol" : "usuario",
      texto: String(m?.texto || "").slice(0, 1500),
    }))
    .filter((m: any) => m.texto.trim())
  const pergunta = mensagens.length ? mensagens[mensagens.length - 1] : null
  if (!pergunta || pergunta.papel !== "usuario") return resposta({ erro: "Escreva a sua pergunta." }, 400)

  // limite diário por empresa, para ninguém gerar conta alta
  if (perfil.papel !== "master" && perfil.conta_id) {
    const inicioDoDia = new Date()
    inicioDoDia.setUTCHours(3, 0, 0, 0) // meia-noite em Brasília
    if (inicioDoDia.getTime() > Date.now()) inicioDoDia.setUTCDate(inicioDoDia.getUTCDate() - 1)
    const { count } = await admin
      .from("carol_mensagens")
      .select("id", { count: "exact", head: true })
      .eq("conta_id", perfil.conta_id)
      .gte("criado_em", inicioDoDia.toISOString())
    if ((count || 0) >= LIMITE_DIA) {
      return resposta({
        resposta: "Por hoje você já usou todas as perguntas para a Carol. Amanhã eu volto a responder.",
        encaminhado: false,
      })
    }
  }

  const corpoGemini = JSON.stringify({
    system_instruction: { parts: [{ text: INSTRUCOES }] },
    contents: mensagens.map((m: any) => ({
      role: m.papel === "carol" ? "model" : "user",
      parts: [{ text: m.texto }],
    })),
    generationConfig: { temperature: 0.3, maxOutputTokens: 800 },
  })

  // As chaves novas do AI Studio ("AQ.") às vezes são recusadas com
  // ACCESS_TOKEN_TYPE_UNSUPPORTED no jeito clássico (header x-goog-api-key).
  // Tenta o jeito clássico e, se der 401, os outros dois jeitos de mandar a
  // chave. O registro do servidor mostra qual funcionou.
  const base = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`
  const jeitos = [
    { nome: "header", url: base, headers: { "x-goog-api-key": chave } },
    { nome: "bearer", url: base, headers: { Authorization: `Bearer ${chave}` } },
    { nome: "query", url: `${base}?key=${encodeURIComponent(chave)}`, headers: {} },
  ]
  let dados: any = null
  let ok = false
  for (const j of jeitos) {
    const r = await fetch(j.url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...j.headers },
      body: corpoGemini,
    })
    dados = await r.json().catch(() => null)
    if (r.ok) {
      ok = true
      if (j.nome !== "header") console.log("Gemini respondeu pelo jeito", j.nome)
      break
    }
    console.error("Gemini", j.nome, modelo, r.status, JSON.stringify(dados))
    if (r.status !== 401) break
  }
  if (!ok) {
    return resposta({ erro: "A Carol não conseguiu responder agora. Tente de novo em instantes." }, 502)
  }

  let texto = String(
    (dados?.candidates?.[0]?.content?.parts || []).map((p: any) => p?.text || "").join("")
  ).trim()
  const encaminhado = texto.startsWith(MARCA)
  const entendido = encaminhado ? texto.slice(MARCA.length).trim() : ""
  if (encaminhado) texto = AVISO_ENCAMINHADO
  if (!texto) texto = "Não consegui entender. Pode perguntar de outro jeito?"

  await admin.from("carol_mensagens").insert({
    conta_id: perfil.conta_id,
    usuario_id: quem.user.id,
    pergunta: pergunta.texto,
    resposta: texto,
    encaminhado,
    resumo: entendido || null,
  })

  return resposta({ resposta: texto, encaminhado })
})
