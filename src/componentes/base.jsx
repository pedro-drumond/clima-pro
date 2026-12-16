import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { observar, usuarioAtual, contaAtual, sair, banco, estaCarregando } from '../dados/armazenamento.js'
import { gravarPendentes, salvarConta } from '../dados/acoes.js'
import { logoPesada, reduzirLogo } from '../dados/logo.js'
import Carol from './Carol.jsx'
import AceiteTermos from './AceiteTermos.jsx'

export function useDados() {
  const [, forcar] = useState(0)
  useEffect(() => observar(() => forcar((n) => n + 1)), [])
  return {
    b: banco(),
    usuario: usuarioAtual(),
    conta: contaAtual(),
    carregando: estaCarregando(),
  }
}

export function Moldura({ children }) {
  const { usuario, conta } = useDados()
  const navegar = useNavigate()
  const master = usuario && usuario.papel === 'master'

  // logo antiga, gravada antes de existir a redução: diminui sozinha na
  // primeira vez que o dono entra
  const logo = conta?.logo
  useEffect(() => {
    if (!logoPesada(logo)) return
    reduzirLogo(logo).then((menor) => {
      const atual = contaAtual()
      if (menor !== logo && atual?.logo === logo) salvarConta({ ...atual, logo: menor })
    })
  }, [logo])

  return (
    <div className="app">
      <header className="topo">
        <nav className="menu">
          {master ? (
            <>
              <Item para="/master" texto="Contas" />
              <Item para="/master/parametros" texto="Parâmetros gerais" />
            </>
          ) : (
            <>
              <Item para="/orcamentos" texto="Orçamentos" />
              <Item para="/pessoas" texto="Clientes" />
              <Item para="/biblioteca" texto="Biblioteca" />
              <Item para="/numeros" texto="Financeiro" />
              <Item para="/empresa" texto="Minha empresa" />
              <Item para="/ajuda" texto="Ajuda" />
            </>
          )}
          <span className="menu-divisor" />
          <button
            className="menu-sair"
            onClick={async () => {
              gravarPendentes()
              await sair()
              navegar('/entrar')
            }}
          >
            Sair
          </button>
        </nav>

        <span className="topo-conta">{conta ? conta.nomeFantasia : usuario ? usuario.nome : ''}</span>

        <span className="topo-marca">
          <Marca />
        </span>
      </header>
      <div className="conteudo">{children}</div>
      <Carol />
      <AceiteTermos />
    </div>
  )
}

// janela por cima da tela, para cadastrar ou explicar sem sair de onde se está
export function Janela({ titulo, aoFechar, children }) {
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') aoFechar()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [aoFechar])

  return (
    <div className="janela-fundo" onClick={aoFechar}>
      <div className="janela" onClick={(e) => e.stopPropagation()}>
        <div className="janela-cabeca">
          <h2>{titulo}</h2>
          <button className="botao-icone" onClick={aoFechar} title="Fechar">
            <IconeFechar />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function IconeFechar() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

// o nome do sistema com o aparelho sorrindo do lado; usado no topo e na entrada
export function Marca() {
  return (
    <>
      <Logo />
      <span>
        Tek<i>clima</i>
      </span>
    </>
  )
}

// marca do Tekclima: o aparelho com cara de quem está satisfeito
export function Logo({ tamanho = 30 }) {
  return (
    <svg
      className="logo"
      width={tamanho}
      height={(tamanho * 12) / 21}
      viewBox="1.5 2.8 21 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="3.8" width="19" height="10" rx="2.6" />
      <path d="M8.2 7.5h1.9M13.9 7.5h1.9" />
      <path d="M8.7 10.1q3.3 2.2 6.6 0" />
    </svg>
  )
}

function Item({ para, texto, fim }) {
  return (
    <NavLink to={para} end={fim} className={({ isActive }) => (isActive ? 'ativo' : '')}>
      {texto}
    </NavLink>
  )
}

// tamanho: 'curto' para porcentagem, dias e quantidade; 'medio' para documento,
// telefone e valor; sem tamanho o campo ocupa a linha (nome, endereço, texto).
export function Campo({ rotulo, tamanho, children }) {
  return (
    <div className={'campo' + (tamanho ? ' ' + tamanho : '')}>
      <label>{rotulo}</label>
      {children}
    </div>
  )
}

export function Texto({ rotulo, valor, aoMudar, tamanho, ...resto }) {
  return (
    <Campo rotulo={rotulo} tamanho={tamanho}>
      <input value={valor ?? ''} onChange={(e) => aoMudar(e.target.value)} {...resto} />
    </Campo>
  )
}

export function Numero({ rotulo, valor, aoMudar, tamanho = 'curto', ...resto }) {
  return (
    <Campo rotulo={rotulo} tamanho={tamanho}>
      <input
        type="number"
        value={valor ?? 0}
        onChange={(e) => aoMudar(e.target.value === '' ? '' : Number(e.target.value))}
        {...resto}
      />
    </Campo>
  )
}

export function Area({ rotulo, valor, aoMudar, linhas = 3, tamanho }) {
  return (
    <Campo rotulo={rotulo} tamanho={tamanho}>
      <textarea rows={linhas} value={valor ?? ''} onChange={(e) => aoMudar(e.target.value)} />
    </Campo>
  )
}

export function Escolha({ rotulo, valor, aoMudar, opcoes, tamanho }) {
  return (
    <Campo rotulo={rotulo} tamanho={tamanho}>
      <select value={valor} onChange={(e) => aoMudar(e.target.value)}>
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.texto}
          </option>
        ))}
      </select>
    </Campo>
  )
}

// junta campos curtos na mesma linha
export function Linha({ children }) {
  return <div className="linha-campos">{children}</div>
}

export function Marcador({ situacao }) {
  const nomes = {
    contato: 'Primeiro contato',
    enviado: 'Enviado',
    fechado: 'Fechado',
    instalado: 'Entregue',
    perdido: 'Perdido',
  }
  return <span className={'marcador ' + situacao}>{nomes[situacao] || situacao}</span>
}

export function Vazio({ texto }) {
  return <p className="vazio">{texto}</p>
}
