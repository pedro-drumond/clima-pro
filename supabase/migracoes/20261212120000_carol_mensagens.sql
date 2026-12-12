-- 12/12/2026. Conversas com a Carol, a assistente de IA do sistema.
--
-- Cada linha é uma pergunta e a resposta dela. `encaminhado` marca o que ela não
-- resolveu e precisa de uma pessoa (Pedro ou Mauro olham uma vez por dia);
-- `resumo` é o que ela entendeu do pedido. Só a função de servidor `carol` grava
-- aqui. Quem está logado não lê nem grava direto; o master lê tudo, para o
-- painel de casos.

create table if not exists public.carol_mensagens (
  id uuid primary key default gen_random_uuid(),
  conta_id uuid references public.contas(id) on delete cascade,
  usuario_id uuid,
  pergunta text not null,
  resposta text not null,
  encaminhado boolean not null default false,
  resumo text,
  resolvido_em timestamptz,
  criado_em timestamptz not null default now()
);

create index if not exists carol_mensagens_conta_dia on public.carol_mensagens (conta_id, criado_em);
create index if not exists carol_mensagens_encaminhadas on public.carol_mensagens (criado_em) where encaminhado;

alter table public.carol_mensagens enable row level security;

drop policy if exists "master le as conversas da carol" on public.carol_mensagens;
create policy "master le as conversas da carol" on public.carol_mensagens
  for select using (public.eh_master());
