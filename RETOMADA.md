# Clima Pro — retomada

Atualizado em 17/11/2026, antes da troca do plano do Claude para o Claude Team.
Quem pegar este projeto numa conversa nova começa por aqui, depois lê
`CLAUDE.md` (regras de trabalho e decisões técnicas) e
`docs/claude/RESUMO_conversa_06a30out2026.md` (o que foi feito, em detalhe).
Nenhuma senha ou chave está neste arquivo.

## O projeto

Gerador de orçamento e mini CRM para instaladores de ar-condicionado. Sócios:
Pedro Drumond Jr, Mauro Filho e Marco Souto (Marco usa a empresa "Mais Que
Eficiencia" no sistema para testar).

- Sistema no ar: https://frizo.pedro-4f6.workers.dev (o worker ainda se chama
  "frizo", nome antigo do projeto).
- Código: esta pasta e o repositório `pedro-drumond/clima-pro` no GitHub. Cada
  push no `main` publica sozinho pela Cloudflare. Não tem nada do RH Tracker.
- Banco: Supabase, projeto `wmkalrkerjmqzkjiowto`, na conta do Supabase "pedro
  uol" (separada da conta do RH Tracker).
- Só o usuário master (o Pedro) cria contas. Não existe cadastro aberto.

## Situação hoje (17/11)

- No ar desde 14/10: orçamento só por preço de venda; biblioteca só com preço;
  preço ao cliente editável pelo lápis (sem linha de desconto); caixa "Na
  proposta" em cada item (nasce marcada; desmarcada, o item some da proposta e
  continua no total); "Desmarcar todos" embaixo da coluna; lixeira no lugar de
  "Remover"; financeiro com perdidos e "Semana a semana"; filtro "Só atrasados"
  na coluna Enviados; proposta sem desenho de aparelho; aprovação com o nome de
  quem aprovou à direita.
- Desde 30/10 o Claude, neste projeto, só enxerga o Supabase do Clima Pro: o
  conector geral do Supabase está bloqueado em `.claude/settings.local.json` e
  o acesso é pelo servidor `supabase-climapro` (`.mcp.json`).
- Em 17/11 a ligação `supabase-climapro` apareceu conectada, mas a primeira
  consulta falhou com erro de autenticação do banco. Pode ser o banco pausado
  (o plano grátis pausa após uma semana sem uso) ou o login que precisa ser
  refeito. Não foi investigado.
- Vídeo promocional V1 pronto: `video_promo/promo_clima_pro_v1.mp4` (31 s,
  vertical). Roteiro em `video_promo/roteiro_v1.md`. Fonte da animação em
  `~/climapro-video/`, fora do iCloud.

## O que a conversa "Uso recente do Clima Pro" tratou (30/10)

Foi aberta só para ligar o `supabase-climapro` e ver quem usou o sistema.
- O login funcionou pela tela do `/mcp`, clicando em "Vincular" na coluna
  Status da lista. O botão "Vincular" da tela de detalhe não funcionou. Trocar
  de conta do Supabase no meio da autorização travou o processo até fechar o
  app com Cmd+Q. Isso também está na memória do Claude deste projeto.
- Pelo que ficou registrado, o último acesso do Marco foi em 20/10/2026, e a
  empresa dele tinha 4 orçamentos em "Em elaboração". O texto completo da
  resposta não foi recuperado; refazer a consulta antes de usar esse número.

## Decisões e o porquê

- **Orçamento de um jeito só, pelo preço de venda** (reunião de 13/10). Mauro
  achou confusa a escolha entre custo e preço, e o Marco contou que o instalador
  pequeno só trabalha com preço de venda. Orçamentos antigos feitos por margem
  são convertidos sozinhos, sem mudar o total.
- **Preço editável sem linha de desconto** (14/10). Palavras do Pedro: se o
  instalador quiser baixar o preço, "é problema dele".
- **Item oculto continua no total** (14/10). Serve para cobrar algo sem
  detalhar na proposta.
- **Sem automação de WhatsApp** (06/10). Automatizar demais piora; quem fala com
  o cliente é o instalador. Sobrou só o botão "Enviar pelo WhatsApp".
- **Filtro de atrasados dentro do menu da coluna**, sem aba nova, para não
  poluir a tela (sugestão do Mauro).
- **Proposta sem desenho de aparelho** (13/10). Ficam a logo, os 4 modelos e as
  cores.
- **Só o Supabase do Clima Pro neste projeto** (30/10). O Pedro não quer
  misturar com RH Tracker, FounderFit ou CRM.
- **Divulgação depois** (13/10). Primeiro o Marco testa no uso real; a base de
  cerca de 2.100 contatos da Febrava fica para quando o sistema estiver
  validado, com cadastro aberto. Começa grátis, e a monetização (assinatura ou
  patrocínio de fabricante) vem quando houver uso.
- Todas as decisões formais, com data: `docs/00_gestao/DECISOES.md` (D1 a D31).

## Próximos passos, em ordem

1. Refazer a ligação com o banco (`/mcp`, "Vincular" na lista) e rodar a
   consulta de uso, que está em `docs/claude/RESUMO_conversa_06a30out2026.md`.
   Responder ao Pedro quem usou e o que fez, principalmente o Marco.
2. Recolher o retorno do Marco sobre o uso real e corrigir o que ele apontar.
3. Banco sem pausa: decidir o plano pago do Supabase (US$ 25/mês), ou subir o
   robô `manter-banco-acordado`.
4. Subir os dois robôs prontos em `.github/workflows/` (backup diário e manter
   o banco acordado). O GitHub recusou porque a chave de acesso do Pedro não tem
   a permissão "workflow"; ele precisa marcar essa permissão.
5. Backup: o Pedro cria o segredo `SUPABASE_DB_URL` no repositório do GitHub.
6. "Esqueci a senha": ligar um servidor de e-mail (SMTP) no Supabase. O código
   já está pronto.
7. Ajustes de espaçamento do vídeo promocional, quando o Pedro mandar os prints.
8. Depois: nome novo, cadastro aberto por página de entrada (usuário por
   e-mail), painel de uso para os sócios, divulgação para a base da Febrava.

## Estratégia comercial

Primeira versão registrada em 12/12/2026 (áudio do Pedro para o Mauro):
`docs/60_comercial/ESTRATEGIA_COMERCIAL_inicial.md`. São quatro frentes:
influenciadores, e-mail para a base da Febrava pela Elétron (só em janeiro),
disparo por WhatsApp com um agente e um número novo, e geração de mais contatos.
Falta definir a oferta. Antes de qualquer disparo é preciso ter o cadastro aberto.

## Perguntas em aberto

- **Nome.** Existe um concorrente chamado ClimaPro (climaproapp.com.br, app de
  ordem de serviço a R$ 39,90/mês). O Marco ficou de propor outro nome. O
  domínio climapro.com.br é do Pedro, mas ainda não aponta para nada.
- **Plano do Supabase.** Pagar ou manter o grátis com o robô de acordar?
- **Cadastro aberto.** Como vai ser a página de entrada e se o uso continua
  grátis no começo.
- **Por que a consulta de 17/11 falhou:** banco pausado ou login a refazer?
- **Achado não pedido:** no celular, a linha "Orçamento nº … válido até …" da
  proposta passa um pouco da largura da tela.

## Onde está o histórico

- Esta conversa inteira (06 a 30/10), palavra por palavra:
  `docs/claude/conversa_06a30out2026_completa.zip` (só na pasta, não no GitHub).
- Resumo dela: `docs/claude/RESUMO_conversa_06a30out2026.md`.
- Diário: `docs/00_gestao/HISTORICO.md`. Situação: `docs/00_gestao/ONDE_PARAMOS.md`.
- Ata da reunião de 13/10: `docs/30_reunioes/2026-10-13_reuniao_socios.md`.
- Imagens de amostra das telas: `amostras/`. Robôs do GitHub ainda não
  enviados: `.github/workflows/`.
