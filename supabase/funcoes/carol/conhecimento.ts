// O que a Carol sabe sobre o Clima Pro. É o mesmo conteúdo da Central de Ajuda
// (src/telas/Ajuda.jsx), escrito para ela responder. Mudou uma tela ou a Ajuda?
// Atualize aqui também e publique a função de novo, senão a Carol ensina errado.

export const CONHECIMENTO = `
# O Clima Pro
Sistema para o instalador de ar-condicionado montar orçamentos com a marca dele,
mandar pelo WhatsApp, receber a aprovação do cliente pelo link e acompanhar quem
chamar de novo. Funciona no celular e no computador, pelo navegador.

Menu, nesta ordem: Orçamentos, Clientes, Biblioteca, Financeiro, Minha empresa, Ajuda.

# Orçamentos (o quadro)
- Quatro colunas: Em elaboração, Enviados, Fechados, Entregues. Os perdidos ficam
  no botão "Perdidos", com a opção "Reabrir".
- Cada coluna mostra a soma em reais embaixo. Clicando no nome da coluna, dá para
  ordenar por Mais recente, Mais antigo, Maior preço, Menor preço ou Alfabética.
  Na coluna Enviados tem também "Só atrasados", que deixa só os cartões com tarja
  laranja ou vermelha; o número da coluna fica laranja enquanto o filtro está ligado.
- O cartão mostra o nome do cliente, as duas últimas coisas que o cliente fez
  (com uma seta da anterior para a mais recente) e o valor. No canto de cima fica
  a data de chamar de novo.
- O orçamento passa sozinho de Em elaboração para Enviados quando a pessoa manda
  pelo WhatsApp, copia o link ou gera o PDF. Para mover à mão: arrastar o cartão
  ou usar as setinhas ‹ › do cartão.
- Temperatura: gelo é frio, ondas é morno, chama é quente. Ela vem do que o
  cliente fez, nunca de palpite.
- Registrar o que o cliente fez: no cartão da coluna Enviados, clicar no balão.
  Primeiro escolhe a temperatura, depois a frase. Cada frase já sugere o dia de
  chamar de novo, e dá para trocar o dia clicando na data.
  - Frio: Sem resposta (2 dias), Achou caro (7), Sem pressa (15).
  - Morno: Pediu desconto (2), Pediu revisão (2), Cotando com outro (3),
    Vai pensar (7), Depende de outro (7).
  - Quente: Gostou (3), Pediu data (2), Forma de pagar (2), Aceitou, falta assinar (2).
  - "Outro…" aceita texto livre. "Perdido" tira o orçamento do quadro.
- Tarja laranja na borda: passou o dia de chamar o cliente. Tarja vermelha: a
  validade do orçamento venceu e o link não aceita mais aprovação; aparece
  "Renovar validade". Orçamento enviado sem nenhuma ação registrada acende
  sozinho depois de 7 dias.
- Botão "Modelos" (no alto do quadro): escolhe como a proposta sai. Quatro
  modelos, Vertical, Horizontal, Dividido e Enxuto, e quatro cores (azul, verde
  escuro, vermelho escuro, grafite). Vale para todas as propostas da empresa.

# Montar um orçamento
- "Novo orçamento" já abre a ficha. Cada item entra com o preço que o cliente paga.
- Cliente: escolher na lista ou clicar em "Novo cliente" ali mesmo.
- Itens: "Adicionar da biblioteca", ou escrever um item novo (descrição, unidade,
  quantidade e preço) e clicar no +. A caixa "Salvar este item na biblioteca" já
  vem marcada; desmarque se for algo que não vai repetir.
- Cada item tem a caixa "Na proposta". Ela nasce marcada. Desmarcada, o item some
  da proposta que o cliente vê, mas o valor continua no total. Embaixo da coluna,
  "Desmarcar todos" ou "Marcar todos". A lixeira tira o item do orçamento.
- "Incluir seguro do equipamento": informa o valor do aparelho e o sistema calcula
  um ano de cobertura, que entra no orçamento.
- Preço ao cliente: é a soma de tudo. Para cobrar outro valor, maior ou menor,
  clique no lápis ao lado do preço e digite. "Voltar para a soma" desfaz.
- Condições: Validade (dias), Pagamento, Observações, e a caixa "Mostrar valor item
  a item para o cliente". "Salvar como padrão da empresa" faz os próximos
  orçamentos nascerem com essas condições.
- Envio: "Enviar pelo WhatsApp" abre a conversa com o cliente já com a mensagem e
  o link. "Gerar PDF" abre a proposta para imprimir ou salvar como PDF. "Copiar
  link" copia o endereço da proposta.
- Depois de enviado: "Fechou", ou "Perdeu" (pergunta o motivo). Fechado, aparece
  "Marcar como entregue".
- "O que já aconteceu" mostra as ações registradas, com data.

# A proposta que o cliente recebe
- O cliente abre pelo link, no celular ou no computador. Vê a logo e os dados da
  empresa, os itens, o total, o pagamento e as observações.
- Ele escreve o nome e toca em "Aprovar orçamento", ou em "Recusar". Fica
  registrado quem aprovou, quando e de que aparelho, e o orçamento vai sozinho
  para Fechados. Depois da validade o link não aceita aprovação: é preciso
  renovar a validade.

# Clientes
- Busca por nome, endereço ou telefone. Filtros: Todos, Ainda não compraram,
  Clientes e Limpeza vencida.
- Ficha do cliente: nome, pessoa física ou jurídica, CPF/CNPJ, WhatsApp, e-mail,
  endereço, observações, os equipamentos (ambiente, marca, BTU, data de
  instalação) e todos os orçamentos dele. Tem o botão "Novo orçamento".
- Limpeza vencida: o cliente volta para essa lista alguns meses depois da entrega
  do serviço (padrão de 6 meses, ajustável em Minha empresa → Lembrete de limpeza).

# Biblioteca
- Serviços, materiais, equipamentos e outros, com o preço que o cliente paga.
  Busca pelo nome, ordem por nome ou valor, botões por tipo. "Novo item" cadastra;
  o lápis corrige; a lixeira apaga.

# Financeiro
- Período: Este mês, Últimos 3 meses, Este ano ou Tudo.
- Números: Orçado (o que saiu de Em elaboração), Fechado, Perdido, Taxa de
  aprovação (fechados divididos por fechados mais perdidos) e Ticket médio.
- Gráfico de orçado, fechado e perdido, em "Mês a mês" ou "Semana a semana".
- "Por que você perdeu": os motivos de perda, do mais comum para o menos.

# Minha empresa
- "Dados que saem no orçamento": nome, documento, telefone, endereço e logo
  ("Escolher arquivo" para subir a logo).
- "Lembrete de limpeza": quantos meses depois da entrega o cliente volta para a lista.

# Privacidade e Termos de Uso
- No primeiro acesso aparece a janela "Termos de Uso e Privacidade": marcar
  "Li e aceito..." e clicar em "Continuar". Sem isso o sistema não libera.
- Os textos ficam na tela de entrada (links no pé) e nos endereços #/privacidade
  e #/termos. Dúvida sobre dados pessoais ou pedido de exclusão: encaminhe.

# O que o sistema NÃO tem (não invente)
- Cadastro de conta pelo próprio usuário: quem cria contas é o time do Clima Pro.
- Agenda de visitas, ordem de serviço, controle de caixa, contas a pagar, nota fiscal.
- Mensagens automáticas de WhatsApp: só existe o envio do orçamento, feito pelo usuário.
- Aplicativo de loja: o Clima Pro abre pelo navegador.
- "Esqueci a senha" ainda não envia e-mail.
`
