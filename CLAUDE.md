# Tekclima (antigo Clima Pro)

O sistema se chama **Tekclima** desde 15/12. A pasta, o repositório e o Supabase
continuam com o nome antigo.

Gerador de orçamento + mini CRM para instaladores de ar-condicionado. React + Vite,
Supabase, publicado na Cloudflare Workers. Sócios: Pedro Drumond Jr e Mauro Filho.
O Marco Souto saiu em 12/12: não contar com ele para nada.

---

## Como trabalhar com o Pedro

**Ele não é programador.** Desde 06/10 o trabalho é no Claude Code, que faz tudo
sozinho na máquina dele: edita, roda o build, faz o commit **e o push**. Não deixe
comando para ele rodar. Se alguma coisa só ele pode fazer (senha, clique num
painel, pagamento), diga **na primeira linha da resposta** o que é, passo a passo:
onde abrir, o que digitar, onde clicar.

**Resposta curta.** Mensagem longa custa dez minutos de leitura e mata a troca.
Resuma e deixe ele perguntar.

**Avalie antes de concordar.** Ele quer crítica, não validação. Nunca mude de
posição sem nomear o fato novo que justificou a mudança. Em decisão importante,
apresente prós e contras antes da recomendação, e declare o grau de confiança.
Quando ele criticar algo seu, avalie se a crítica procede — defenda o que merece
defesa.

**"O que você acha?" é pergunta, não aprovação.** Dê a opinião e pare. Implemente
só quando ele disser "pode fazer". E ele quer **ver na tela antes**: para mudança
visual, monte uma amostra e mande a imagem, não o código pronto.

**Pedido para um lugar vale só naquele lugar.** Se o mesmo componente ou texto
aparece em outra tela, mude só onde ele pediu e PERGUNTE sobre as outras,
nomeando onde estão.

**Nunca escreva subtítulo explicando o que a funcionalidade faz.** Ele não quer.
Quando precisar, ele pede.

**Texto justificado** em parágrafo corrido (`text-align: justify`).

**Nada de badge grande e colorido.** Marcação discreta.

**Português do Brasil natural.** Sem três frases seguidas com a mesma forma, sem
frase que só anuncia a explicação que vem depois, sem antítese do tipo "X, mas
não Y".

**Banco:** você aplica migração direto pelo Supabase, mas **pergunta antes de
qualquer coisa destrutiva** — apagar coluna, apagar linha, alterar em massa.

---

## Onde as coisas estão

```
src/dados/        vocabulario.js   as frases de ação, temperaturas, prazos
                  agenda.js        estadoDoCartao: tudo que o cartão mostra
                  acoes.js         gravação no Supabase
                  armazenamento.js leitura, cache e conversão banco ↔ app
                  parametros.js    os poucos ajustes de conta
src/telas/        uma tela por arquivo
src/componentes/  base.jsx (campos, Janela, topo), icones.jsx, proposta.jsx
src/estilo.css    tudo; sem CSS-in-JS
site/             site de marketing, Worker separado
docs/             os documentos do projeto (contexto, decisões, reuniões)
```

Build: `npm run build`. O deploy é automático pelo Cloudflare Workers Builds
quando o `main` recebe push.

Supabase: projeto `wmkalrkerjmqzkjiowto`, região São Paulo.

**Onde entrar no Supabase (12/12):** organização **"pedro uol"** (plano grátis,
endereço `supabase.com/dashboard/org/gdumyytbtghkvaekmpum`), a mesma dos
projetos LZ7 Requisições e MedHelper-Psi. Login provável:
pedro.drumond@uol.com.br (a confirmar com o Pedro). O Pedro tem várias contas
do Supabase; a do RH Tracker é outra.

**Neste projeto só se acessa o Supabase do Clima Pro** (pedido do Pedro em
30/10). O conector geral do Supabase, que enxerga RH Tracker, FounderFit e CRM
RH, está bloqueado em `.claude/settings.local.json`. O acesso ao banco é pelo
servidor `supabase-climapro` do `.mcp.json`, preso ao projeto
`wmkalrkerjmqzkjiowto` e conectado com a conta do Supabase do Clima Pro.

---

## Decisões que não dá para deduzir do código

**A Carol (assistente de IA, 12/12).** Botão flutuante no canto de baixo à
direita (`src/componentes/Carol.jsx`), coluna de conversa à direita. Quem
responde é a função de servidor `carol` (`supabase/funcoes/carol/`), que chama o
Gemini com a chave do secret `GEMINI_API_KEY` (modelo no secret `GEMINI_MODEL`,
padrão `gemini-3.5-flash-lite`). O que ela sabe está em
`supabase/funcoes/carol/conhecimento.ts`: **mudou uma tela ou a Ajuda, atualize
esse arquivo e publique a função de novo**, senão ela ensina errado. Limite de 30
perguntas por empresa por dia. O que ela não resolve sai com `encaminhado = true`
na tabela `carol_mensagens`, para o Pedro e o Mauro olharem uma vez por dia.
A chave do Gemini que funciona (12/12) é a "Default Gemini API Key" (…jbCA) do
projeto "Default Gemini Project" (gen-lang-client-0439891792), na conta
pedro.drumond.pessoal@gmail.com, paga pela conta "Pedro CPF pre pago" (pré-pago,
no CPF do Pedro, o mesmo saldo do RH Tracker e dos vídeos). Nunca usar a
"Founder Fit" (…kOwA), que é a do Tracker. O projeto próprio que o Pedro criou na
contato@ ("Sistema ar condicionado", gen-lang-client-0008738607) só gera chave
nova do tipo "AQ.", e o Gemini recusa essas chaves de projeto novo com 401
ACCESS_TOKEN_TYPE_UNSUPPORTED (defeito do Google). Quando o Google corrigir,
trocar para a chave desse projeto. Se o saldo zerar, a Carol para junto com o
Tracker.

**Conta de demonstração (16/12).** É a antiga "Pedro Clima", agora **Silva
Ar-Condicionado** (login pedro.drumond.pessoal@gmail.com, conta
`61564706-d8fd-48ee-8d1d-f909fd5376f0`). Tudo nela é inventado (e-mails
@exemplo.com.br, telefones 90000-00xx) e serve para vídeos e telas. As datas
envelhecem: antes de gravar, empurrar as datas para frente. Nunca gravar com a
Mais Que Eficiencia, que é empresa de verdade.

**Termos de Uso e Privacidade (13/12).** São para o **usuário da plataforma**,
não para o cliente dele. Janela de aceite no primeiro acesso
(`src/componentes/AceiteTermos.jsx`), gravada em `aceites_termos`; textos em
`src/dados/legal.js` (subir `VERSAO_TERMOS` obriga novo aceite). Controladora:
RH Renováveis; encarregado: Pedro. **Nada de link dos termos na proposta nem na
Ajuda** (Pedro, 13/12): só na tela de entrada e na janela de aceite.

**Orçamento só por preço de venda** (reunião de 13/10). Saiu o orçamento por
margem e imposto e a escolha entre três modelos: "Novo orçamento" já abre a
ficha, e cada item entra com o preço que o cliente paga. Na biblioteca também
só existe preço (o campo no banco ainda se chama `custo`, mas guarda o preço).
Orçamento antigo feito por margem e item antigo cadastrado como custo são
convertidos na leitura (`semMargem` e `itemSemCusto` em `armazenamento.js`), e
o orçamento vai para o banco já convertido na primeira gravação. As colunas
`imposto_pct`, `margem_pct` e `custo_unit` continuam no banco sem uso.

**O cartão do quadro tem três coisas na esquerda e uma na direita.** Nome; as
duas últimas ações com uma seta apontando da anterior para a mais recente; o
valor. No alto à direita, só a data do próximo passo. Altura fixa de 96px para a
coluna nunca dançar.

**São três relógios e eles não se misturam:**
1. O dia de chamar de novo — vem da ação registrada, cada frase tem seu prazo.
2. Orçamento enviado sem nenhuma ação registrada — sete dias corridos, fixo.
3. A validade do orçamento — quando vence, o link para de aceitar aprovação.

Tarja laranja na borda = você está atrasado para ligar. Tarja vermelha = a
validade venceu. O canto de cima **sempre** mostra o próximo passo; a validade só
ocupa esse canto enquanto não existe nenhuma ação registrada.

**A temperatura vem da ação, nunca de palpite.** O usuário escolhe primeiro a
temperatura (gelo / ondas de calor / chama) e depois a frase. Todas as frases são
coisas que **o cliente fez**. As frases e os prazos estão em
`src/dados/vocabulario.js`.

**Ação repetida em seguida vira contagem** — `cotando (2)` em vez de
`cotando → cotando`. Alternado não junta. A contagem é feita antes de cortar nas
duas últimas.

**Alinhamento de desenho ao lado de texto** (`src/componentes/icones.jsx`): cada
ícone foi empurrado dentro da própria caixa até o **centro de massa da tinta**
cair em 12, não o centro da caixa. A chama é bicuda em cima e gorda embaixo:
centrando a caixa, ela parece afundada. Os números vieram de medição no
navegador. Não mexa neles sem medir de novo. E a seta entre as ações é um SVG,
não um caractere de texto, porque caractere depende da fonte do sistema.

**A limpeza conta da entrega**, não do aparelho cadastrado. Antes dependia do
equipamento ter data da última limpeza, e ninguém preenchia — a lista vivia
vazia. Hoje conta da data em que o orçamento entrou em Entregues, e cada serviço
entregue reinicia o relógio.

**Não existe mais automação de WhatsApp.** Decisão do Pedro em 06/10: tentar
automatizar demais piora. Sobrou só o botão "Enviar pelo WhatsApp" dentro do
orçamento, com texto fixo em `parametros.js`. As listas são informação; quem fala
com o cliente é o instalador, do jeito dele.

**O link da proposta usa um token sorteado**, não o id do orçamento, para ninguém
chutar o link do orçamento seguinte. Visitante sem login não lê nenhuma tabela:
só as três funções da proposta (ver, aprovar, recusar).

**Trava de papel no perfil:** um gatilho no banco recusa mudança de papel ou de
conta feita por quem não é master. Existe porque o teste de 25/09 mostrou que o
dono de uma empresa conseguia se tornar master e enxergar todas as contas. Se
alguém reescrever as regras de acesso sem saber disso, a falha volta.

**As telas gravam com meio segundo de espera** depois da última tecla. Botão
"salvar" foi descartado: é um clique a mais em todo lugar.

---

## Armadilha conhecida

`device_commit_files` não faz nada quando o `stagedPath` se repete, e mesmo assim
responde sucesso — o arquivo no Mac fica velho. Sempre prepare cada entrega num
caminho novo.

---

## Pendente

- **Backup do banco**: o workflow está em `.github/workflows/backup-do-banco.yml`
  e roda todo dia, mas só funciona depois que o Pedro criar o segredo
  `SUPABASE_DB_URL` no GitHub. Até lá ele falha de propósito, para ninguém
  achar que tem backup.
- **E-mail do "Esqueci a senha"**: o código está pronto (ver `main.jsx`). Falta
  o Supabase ter um servidor de e-mail próprio (SMTP); o padrão dele não manda
  e-mail para fora da equipe.
- **Banco pausando**: o plano grátis pausa depois de uma semana sem uso
  (aconteceu em 13/10). O workflow `manter-banco-acordado.yml` consulta o banco
  a cada dois dias. A saída definitiva é o plano pago.
- **Proteção de senha vazada**: no Supabase ela só existe no plano pago.
- **Domínio tekclima.com.br** (comprado em 14/12, no CPF do Pedro): DNS na
  Cloudflare desde 16/12. O sistema fica em `app.tekclima.com.br` (rota no
  `wrangler.jsonc`); o antigo `frizo.pedro-4f6.workers.dev` continua ligado
  porque há propostas enviadas com ele. O site fica na raiz
  (Worker `tekclima-site`, pasta `site/`, publicado à mão com
  `npx wrangler deploy` dentro dela). Os dois no ar desde 16/12. O vídeo do site
  passa pelo `site/video.js`, porque o iPhone só toca vídeo entregue em pedaços;
  não tirar. O `contato@` ainda não recebe: a regra para pedro@rhrenovaveis.com.br
  está criada, mas a Cloudflare só liga o Email Routing depois que o `MX 0 .` e o
  SPF `-all` importados do Registro.br forem apagados no painel (o wrangler não
  mexe em DNS). O climapro.com.br ficou sem uso.
- Colunas órfãs no banco, da faxina de outubro: `uso` e `ultima_limpeza` em
  `equipamentos`, `cobrancas` em `orcamentos`. Só apagar com backup feito e
  autorização dele.
