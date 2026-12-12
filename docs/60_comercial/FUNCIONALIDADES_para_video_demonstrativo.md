# Clima Pro — todas as funcionalidades, para o vídeo demonstrativo

Escrito em 12/12/2026 a partir do código, para a conversa "Vídeos" montar o vídeo
demonstrativo. Vale o que está aqui; nada que não esteja aqui existe no sistema.
Nomes entre aspas são os textos exatos da tela.

## O produto em uma frase
Gerador de orçamento e mini CRM para o instalador de ar-condicionado: monta a
proposta com a marca dele, manda pelo WhatsApp, o cliente aprova pelo link, e o
quadro mostra quem chamar de novo para não deixar o orçamento esfriar.

Público: instalador e pequena empresa de instalação (1 a 5 pessoas, o dono vende
e instala). Linguagem simples; não usar "CRM", "funil", "lead".

## Menu (nesta ordem)
"Orçamentos" · "Clientes" · "Biblioteca" · "Financeiro" · "Minha empresa" · "Ajuda"

Funciona no celular e no computador (no celular o menu quebra em duas linhas e o
quadro vira uma coluna só).

## 1. Orçamentos — o quadro
- Quatro colunas: "Em elaboração", "Enviados", "Fechados", "Entregues". Os
  perdidos ficam fora, no botão "Perdidos (n)", com a opção "Reabrir".
- Cada coluna mostra a soma em reais no rodapé. Clicando no nome da coluna,
  ordena por "Mais recente", "Mais antigo", "Maior preço", "Menor preço",
  "Alfabética". Na coluna "Enviados" tem também "Só atrasados".
- O cartão mostra: nome do cliente, as duas últimas coisas que o cliente fez
  ligadas por uma seta, e o valor. No canto de cima, a data de chamar de novo.
- **Temperatura**: gelo (frio), ondas (morno), chama (quente). Ela vem do que o
  cliente fez, nunca de palpite.
- **Registrar o que o cliente fez** (balão no cartão, coluna Enviados): primeiro
  a temperatura, depois a frase. Cada frase já sugere o dia de chamar de novo:
  - Frio: "Sem resposta" (2 dias), "Achou caro" (7), "Sem pressa" (15)
  - Morno: "Pediu desconto" (2), "Pediu revisão" (2), "Cotando com outro" (3),
    "Vai pensar" (7), "Depende de outro" (7)
  - Quente: "Gostou" (3), "Pediu data" (2), "Forma de pagar" (2),
    "Aceitou, falta assinar" (2)
  - Também "Outro…" com texto livre, e "Perdido".
- **Alertas**: tarja laranja na borda = passou o dia de chamar; tarja vermelha =
  a validade do orçamento venceu (aí aparece "Renovar validade"). Orçamento
  enviado sem nenhuma ação acende sozinho depois de 7 dias.
- Mover cartão: arrastando ou pelas setinhas ‹ ›. O orçamento passa sozinho para
  "Enviados" quando você manda pelo WhatsApp, copia o link ou gera o PDF.

## 2. Montar o orçamento
- "Novo orçamento" já abre a ficha. Há um jeito só: cada item entra com o preço
  que o cliente paga.
- Cliente: escolher na lista ou "Novo cliente" ali mesmo (nome, WhatsApp, e-mail).
- Itens: "Adicionar da biblioteca" ou "Ou escrever um item novo" (descrição,
  unidade, quantidade, preço), com a caixa "Salvar este item na biblioteca".
- Cada item tem a caixa **"Na proposta"**: nasce marcada; desmarcada, o item some
  da proposta que o cliente vê, mas o valor continua no total. Embaixo,
  "Desmarcar todos" / "Marcar todos". A lixeira tira o item.
- "Incluir seguro do equipamento": informa o valor do aparelho e o sistema
  calcula um ano de cobertura, que entra no orçamento.
- **Preço ao cliente**: é a soma de tudo. O lápis ao lado deixa digitar outro
  valor, maior ou menor; "Voltar para a soma" desfaz.
- Condições: "Validade (dias)", "Pagamento", "Observações", "Mostrar valor item
  a item para o cliente", e "Salvar como padrão da empresa".
- Envio: "Enviar pelo WhatsApp" (abre a conversa com o cliente já com a mensagem
  e o link prontos), "Gerar PDF", "Copiar link". Depois: "Fechou" / "Perdeu"
  (pergunta o motivo) e "Marcar como entregue".
- "O que já aconteceu": histórico das ações registradas, com data.

## 3. A proposta que o cliente recebe
- Abre pelo link, no celular ou no computador. Mostra a logo e os dados da
  empresa, o cliente, os itens, o total, o pagamento e as observações.
- O cliente escreve o nome e toca em "Aprovar orçamento" (ou "Recusar", com o
  motivo). Fica registrado quem aprovou, quando e de que aparelho, e o orçamento
  vai sozinho para "Fechados". Passada a validade, o link não aceita aprovação.
- "Gerar PDF" também na proposta.
- **Modelos** (botão no quadro): quatro jeitos de a proposta sair, "Vertical",
  "Horizontal", "Dividido" e "Enxuto", e quatro cores (azul, verde escuro,
  vermelho escuro, grafite). Vale para todas as propostas da empresa.

## 4. Clientes
- Lista com busca ("Buscar por nome, endereço ou telefone") e filtros "Todos",
  "Ainda não compraram", "Clientes" e "Limpeza vencida (n)".
- Ficha do cliente: nome, pessoa física ou jurídica, CPF/CNPJ, WhatsApp, e-mail,
  endereço, observações; os **equipamentos** (ambiente, marca, BTU, data de
  instalação); e todos os orçamentos dele. Botão "Novo orçamento" na ficha.
- **Lembrete de limpeza**: o cliente volta para "Limpeza vencida" X meses depois
  da entrega do serviço (padrão 6, ajustável em "Minha empresa").

## 5. Biblioteca
- Serviços, materiais e equipamentos com preço salvo: "Serviço", "Material",
  "Equipamento", "Outros". Busca, ordem alfabética ou por valor, "Novo item",
  editar e apagar.

## 6. Financeiro
- Período: "Este mês", "Últimos 3 meses", "Este ano", "Tudo".
- Cinco números: "Orçado", "Fechado", "Perdido", "Taxa de aprovação",
  "Ticket médio".
- Gráfico de orçado, fechado e perdido, em "Mês a mês" ou "Semana a semana".
- "Por que você perdeu": os motivos de perda, do mais comum para o menos.

## 7. Minha empresa
- "Dados que saem no orçamento": nome, documento, telefone, endereço e **logo**.
- "Lembrete de limpeza": quantos meses depois da entrega.

## 8. Ajuda
- Central de ajuda com um cartão por assunto, explicando cada tela.

## O que NÃO existe (não mostrar nem prometer)
- Cadastro aberto: hoje só o administrador cria contas.
- Agenda de visitas, ordem de serviço, controle de caixa, nota fiscal.
- Mensagens automáticas de WhatsApp: só existe o envio do orçamento, que o
  instalador dispara.
- Assistente de IA (a "Carol"): está em estudo, ainda não existe.
- "Esqueci a senha" ainda não envia e-mail.

## Material pronto para o vídeo
- Vídeo promocional V1 (31 s), no formato celular com telas reais:
  `~/Documents/Claude/Projects/Clima Pro/video_promo/promo_clima_pro_v1.mp4`,
  roteiro em `video_promo/roteiro_v1.md`.
- Ferramentas e telas de demonstração em `~/climapro-video/`: uma cópia do
  sistema rodando só no Mac (`app/`), com dados fictícios em
  `app/src/dados/supabase.js` (empresa "Brisa Norte Climatização", clientes
  inventados), sem tocar no sistema no ar. Antes de fotografar, atualizar a
  cópia com o código atual: copiar `Clima Pro/src/` para `app/src/` sem
  sobrescrever `app/src/dados/supabase.js`, e rodar o build. `captura.mjs` tira
  as fotos (celular 390×844 e computador 1440×900), `promo.html` é a animação,
  `video.mjs` e `mix.mjs` renderizam e mixam (receita no guia
  `~/Documents/Claude/Projects/Comercial e marketing /GUIA_video_celular/`).
- Sistema no ar: https://frizo.pedro-4f6.workers.dev (o banco pausa quando fica
  uma semana sem uso; para fotografar, prefira a cópia local).
