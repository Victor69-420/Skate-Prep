-- ============================================================
-- Schema Supabase — Skate Prep
-- Rode isso no SQL Editor do seu projeto Supabase
-- ============================================================

-- Perfil estendido do usuário (complementa auth.users)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  nome text,
  stance text check (stance in ('regular', 'goofy')) default 'regular',
  nivel text check (nivel in ('iniciante', 'amador', 'avancado')) default 'iniciante',
  objetivo text check (objetivo in ('mobilidade', 'forca', 'equilibrio', 'geral')) default 'geral',
  dias_por_semana int default 3,
  criado_em timestamp with time zone default now()
);

alter table public.profiles enable row level security;

create policy "Usuário vê e edita seu próprio perfil"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Histórico de treinos concluídos
create table if not exists public.treinos_concluidos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  rotina_id text not null,          -- ex: 'aquecimento', 'alongamento', 'forca'
  rotina_nome text,
  duracao_segundos int,
  nivel text,
  concluido_em timestamp with time zone default now()
);

alter table public.treinos_concluidos enable row level security;

create policy "Usuário vê seu próprio histórico"
  on public.treinos_concluidos for select
  using (auth.uid() = user_id);

create policy "Usuário insere seu próprio histórico"
  on public.treinos_concluidos for insert
  with check (auth.uid() = user_id);

-- Sequência (streak) e estatísticas agregadas simples
create table if not exists public.estatisticas (
  user_id uuid references auth.users(id) on delete cascade primary key,
  streak_atual int default 0,
  maior_streak int default 0,
  total_treinos int default 0,
  ultimo_treino_em date
);

alter table public.estatisticas enable row level security;

create policy "Usuário vê e atualiza suas próprias estatísticas"
  on public.estatisticas for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Exercícios favoritos / personalizados (para a Biblioteca Livre)
create table if not exists public.treinos_personalizados (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  nome text not null,
  exercicios jsonb not null, -- array de ids de exercícios da biblioteca local + séries/reps
  criado_em timestamp with time zone default now()
);

alter table public.treinos_personalizados enable row level security;

create policy "Usuário gerencia seus próprios treinos personalizados"
  on public.treinos_personalizados for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Trigger: cria profile e estatisticas automaticamente ao registrar usuário
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nome) values (new.id, new.raw_user_meta_data->>'nome');
  insert into public.estatisticas (user_id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
