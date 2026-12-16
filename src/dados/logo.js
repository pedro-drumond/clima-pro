// A logo fica gravada dentro da conta e viaja em toda abertura do sistema e em
// toda proposta que o cliente abre. Foto de celular ou arte em alta passa de
// 10 MB, então ela é reduzida antes de gravar. 800 pixels sobram para a tela e
// para o PDF.
const LADO_MAXIMO = 800
const JA_E_LEVE = 400000 // tamanho do texto da imagem; dá uns 300 KB

export const logoPesada = (dados) => String(dados || '').length > JA_E_LEVE

function carregar(dados) {
  return new Promise((certo, errado) => {
    const img = new Image()
    img.onload = () => certo(img)
    img.onerror = errado
    img.src = dados
  })
}

function desenhar(img, lado) {
  const escala = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight))
  const tela = document.createElement('canvas')
  tela.width = Math.max(1, Math.round(img.naturalWidth * escala))
  tela.height = Math.max(1, Math.round(img.naturalHeight * escala))
  const ctx = tela.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, 0, tela.width, tela.height)
  return { tela, ctx }
}

function temTransparencia({ tela, ctx }) {
  const pontos = ctx.getImageData(0, 0, tela.width, tela.height).data
  for (let i = 3; i < pontos.length; i += 4) if (pontos[i] < 250) return true
  return false
}

// Devolve a imagem menor. Se não conseguir ler, ou se a menor sair maior que a
// original, devolve a original: melhor pesada do que sem logo.
export async function reduzirLogo(dados) {
  if (!logoPesada(dados)) return dados
  try {
    const img = await carregar(dados)
    if (!img.naturalWidth || !img.naturalHeight) return dados
    const grande = desenhar(img, LADO_MAXIMO)
    let menor = grande.tela.toDataURL('image/png')
    if (logoPesada(menor)) {
      // fundo transparente precisa continuar PNG, senão vira um quadro preto
      menor = temTransparencia(grande)
        ? desenhar(img, LADO_MAXIMO / 2).tela.toDataURL('image/png')
        : grande.tela.toDataURL('image/jpeg', 0.9)
    }
    return menor.length < dados.length ? menor : dados
  } catch {
    return dados
  }
}
