import React, { useEffect, useState } from 'react'
import { supabase } from '../dados/supabase.js'
import { usuarioAtual } from '../dados/armazenamento.js'
import { VERSAO_TERMOS } from '../dados/legal.js'

// Janela do primeiro acesso: enquanto o usuário não aceitar a versão atual dos
// Termos e da Política, ela fica por cima de tudo e não fecha. A base legal do
// serviço é a execução do contrato, então isto é aceite dos Termos, não
// "consentimento". O aceite vai para aceites_termos pela função aceitar_termos,
// que grava também a conta e o IP do lado do servidor.
export default function AceiteTermos() {
  const usuario = usuarioAtual()
  const [precisa, setPrecisa] = useState(false)
  const [marcado, setMarcado] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!usuario || usuario.papel === 'master') return
    let vivo = true
    supabase
      .from('aceites_termos')
      .select('id')
      .eq('usuario_id', usuario.id)
      .eq('versao', VERSAO_TERMOS)
      .limit(1)
      .then(({ data, error }) => {
        if (vivo && !error && (!data || data.length === 0)) setPrecisa(true)
      })
    return () => {
      vivo = false
    }
  }, [usuario?.id])

  if (!precisa) return null

  async function aceitar() {
    setErro('')
    setOcupado(true)
    const { data, error } = await supabase.rpc('aceitar_termos', {
      p_versao: VERSAO_TERMOS,
      p_aparelho: navigator.userAgent,
    })
    setOcupado(false)
    if (error || !data?.ok) {
      setErro('Não foi possível registrar agora. Tente de novo.')
      return
    }
    setPrecisa(false)
  }

  return (
    <div className="janela-fundo">
      <div className="janela">
        <div className="janela-cabeca">
          <h2>Termos de Uso e Privacidade</h2>
        </div>
        <p>
          Para continuar usando o Clima Pro, leia e aceite os{' '}
          <a href="#/termos" target="_blank" rel="noreferrer">
            Termos de Uso
          </a>{' '}
          e a{' '}
          <a href="#/privacidade" target="_blank" rel="noreferrer">
            Política de Privacidade
          </a>
          .
        </p>
        <label className="aceite-caixa">
          <input type="checkbox" checked={marcado} onChange={(e) => setMarcado(e.target.checked)} />
          <span>Li e aceito os Termos de Uso e a Política de Privacidade.</span>
        </label>
        {erro ? <p className="erro">{erro}</p> : null}
        <div className="janela-pe">
          <button className="botao principal" disabled={!marcado || ocupado} onClick={aceitar}>
            {ocupado ? 'Registrando...' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  )
}
