-- Aceite dos Termos de Uso e da Política de Privacidade (13/12/2026).
-- Cada aceite é uma linha: quem, de qual conta, qual versão, quando, de onde.
-- Versão nova dos termos => o sistema pede o aceite de novo. Ninguém edita nem
-- apaga um aceite: é o comprovante.

create table if not exists public.aceites_termos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  conta_id uuid references public.contas(id) on delete cascade,
  versao text not null,
  aceito_em timestamptz not null default now(),
  aparelho text,
  ip text
);

create index if not exists aceites_termos_usuario on public.aceites_termos (usuario_id, versao);

alter table public.aceites_termos enable row level security;

-- cada um lê os próprios aceites; o master lê todos
drop policy if exists aceites_ler on public.aceites_termos;
create policy aceites_ler on public.aceites_termos for select
  using (
    usuario_id = auth.uid()
    or exists (select 1 from public.perfis p where p.id = auth.uid() and p.papel = 'master')
  );

-- gravação só pela função abaixo, que pega a conta e o IP do lado do servidor
create or replace function public.aceitar_termos(p_versao text, p_aparelho text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_conta uuid;
begin
  if auth.uid() is null then
    return jsonb_build_object('ok', false, 'motivo', 'sem login');
  end if;
  select conta_id into v_conta from public.perfis where id = auth.uid();
  insert into public.aceites_termos (usuario_id, conta_id, versao, aparelho, ip)
  values (
    auth.uid(), v_conta, p_versao, left(p_aparelho, 300),
    coalesce(current_setting('request.headers', true)::jsonb ->> 'x-forwarded-for', '')
  );
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.aceitar_termos(text, text) from public, anon;
grant execute on function public.aceitar_termos(text, text) to authenticated;
