// O iPhone só toca vídeo entregue em pedaços (Range → 206), e os arquivos
// estáticos da Cloudflare só saem inteiros. Este Worker cuida só dos .mp4;
// o resto do site nem passa por aqui (ver run_worker_first no wrangler.jsonc).
export default {
  async fetch(pedido, env) {
    const inteiro = await env.ASSETS.fetch(new Request(pedido.url, { method: 'GET' }));
    if (!inteiro.ok) return inteiro;

    const cabecalhos = new Headers(inteiro.headers);
    cabecalhos.set('Accept-Ranges', 'bytes');
    const semCorpo = pedido.method === 'HEAD';

    const faixa = /^bytes=(\d*)-(\d*)$/.exec(pedido.headers.get('Range') || '');
    if (!faixa || (!faixa[1] && !faixa[2])) {
      return new Response(semCorpo ? null : inteiro.body, { headers: cabecalhos });
    }

    const dados = await inteiro.arrayBuffer();
    const total = dados.byteLength;
    const inicio = faixa[1] ? Number(faixa[1]) : Math.max(0, total - Number(faixa[2]));
    const fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), total - 1) : total - 1;
    if (inicio > fim || inicio >= total) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    }
    cabecalhos.set('Content-Range', `bytes ${inicio}-${fim}/${total}`);
    cabecalhos.set('Content-Length', String(fim - inicio + 1));
    return new Response(semCorpo ? null : dados.slice(inicio, fim + 1), { status: 206, headers: cabecalhos });
  },
};
