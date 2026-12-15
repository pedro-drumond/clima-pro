import React from 'react'
import { Link } from 'react-router-dom'
import { Marca } from '../componentes/base.jsx'
import { PRIVACIDADE, TERMOS, ATUALIZADO_EM, VERSAO_TERMOS } from '../dados/legal.js'

// páginas públicas: abrem sem login, porque o cliente do instalador e quem
// ainda não entrou também precisam poder ler
export function Privacidade() {
  return <PaginaLegal titulo="Política de Privacidade" texto={PRIVACIDADE} />
}

export function Termos() {
  return <PaginaLegal titulo="Termos de Uso" texto={TERMOS} />
}

function PaginaLegal({ titulo, texto }) {
  return (
    <div className="legal">
      <div className="entrar-marca"><Marca /></div>
      <h1>{titulo}</h1>
      <p className="fraco">
        Versão {VERSAO_TERMOS}, atualizada em {ATUALIZADO_EM}.
      </p>
      {desenhar(texto)}
      <p className="legal-pe">
        <Link to="/privacidade">Política de Privacidade</Link>
        <span>·</span>
        <Link to="/termos">Termos de Uso</Link>
      </p>
    </div>
  )
}

// o subconjunto de markdown dos textos: título, item, negrito e parágrafo
function desenhar(texto) {
  const blocos = []
  let lista = null
  texto.split('\n').forEach((linha, i) => {
    const t = linha.trim()
    if (t.startsWith('- ')) {
      if (!lista) {
        lista = []
        blocos.push(<ul key={'l' + i}>{lista}</ul>)
      }
      lista.push(<li key={i}>{negrito(t.slice(2))}</li>)
      return
    }
    lista = null
    if (!t) return
    if (t.startsWith('## ')) blocos.push(<h2 key={i}>{t.slice(3)}</h2>)
    else blocos.push(<p key={i}>{negrito(t)}</p>)
  })
  return blocos
}

function negrito(t) {
  return t.split(/\*\*(.+?)\*\*/g).map((parte, i) => (i % 2 ? <strong key={i}>{parte}</strong> : parte))
}
