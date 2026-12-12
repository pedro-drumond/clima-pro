import React, { useEffect, useRef, useState } from 'react'
import { supabase } from '../dados/supabase.js'

// A Carol: botão flutuante no canto de baixo e uma coluna à direita com a
// conversa. Quem responde é a função de servidor `carol`, que fala com o Gemini;
// a conversa fica só na tela (o servidor guarda cada pergunta para o painel).

const BOAS_VINDAS = 'Oi! Eu sou a Carol. Posso te ajudar a usar o Clima Pro. O que você quer saber?'

function Rosto({ tamanho = 26 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13" />
      <rect x="3" y="12.5" width="3.6" height="5.5" rx="1.6" />
      <rect x="17.4" y="12.5" width="3.6" height="5.5" rx="1.6" />
      <path d="M19.2 18v.6a2.4 2.4 0 0 1-2.4 2.4H13.5" />
    </svg>
  )
}

export default function Carol() {
  const [aberta, setAberta] = useState(false)
  const [mensagens, setMensagens] = useState([{ papel: 'carol', texto: BOAS_VINDAS }])
  const [texto, setTexto] = useState('')
  const [esperando, setEsperando] = useState(false)
  const fim = useRef(null)

  useEffect(() => {
    if (fim.current) fim.current.scrollIntoView({ block: 'end' })
  }, [mensagens, aberta, esperando])

  useEffect(() => {
    if (!aberta) return
    const tecla = (e) => {
      if (e.key === 'Escape') setAberta(false)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [aberta])

  async function enviar() {
    const pergunta = texto.trim()
    if (!pergunta || esperando) return
    const conversa = [...mensagens, { papel: 'usuario', texto: pergunta }]
    setMensagens(conversa)
    setTexto('')
    setEsperando(true)
    // a saudação é da tela, não vai para o servidor
    const { data, error } = await supabase.functions.invoke('carol', {
      body: { mensagens: conversa.slice(1) },
    })
    let resposta = data?.resposta
    if (!resposta) {
      let corpo = null
      try {
        corpo = error?.context ? await error.context.json() : null
      } catch {
        corpo = null
      }
      resposta = corpo?.erro || data?.erro || 'A Carol não conseguiu responder agora. Tente de novo em instantes.'
    }
    setMensagens((atual) => [...atual, { papel: 'carol', texto: resposta }])
    setEsperando(false)
  }

  return (
    <>
      {!aberta ? (
        <button className="carol-botao" title="Carol, assistente do Clima Pro" onClick={() => setAberta(true)}>
          <Rosto />
        </button>
      ) : null}

      {aberta ? (
        <aside className="carol-painel">
          <div className="carol-topo">
            <span className="carol-nome">
              <span className="carol-avatar">
                <Rosto tamanho={18} />
              </span>
              Carol
            </span>
            <button className="botao-icone" title="Fechar" onClick={() => setAberta(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="carol-conversa">
            {mensagens.map((m, n) => (
              <div key={n} className={'carol-msg ' + (m.papel === 'carol' ? 'dela' : 'minha')}>
                {m.texto}
              </div>
            ))}
            {esperando ? <div className="carol-msg dela carol-digitando">…</div> : null}
            <div ref={fim} />
          </div>

          <form
            className="carol-pergunta"
            onSubmit={(e) => {
              e.preventDefault()
              enviar()
            }}
          >
            <textarea
              rows={2}
              value={texto}
              placeholder="Escreva a sua pergunta"
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  enviar()
                }
              }}
            />
            <button className="botao principal" type="submit" disabled={esperando || !texto.trim()}>
              Enviar
            </button>
          </form>
        </aside>
      ) : null}
    </>
  )
}
