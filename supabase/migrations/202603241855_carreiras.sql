create table public.candidaturas_fixo (
    id uuid default gen_random_uuid() primary key,
    nome text not null,
    email text not null,
    telefone text not null,
    linkedin text,
    cargo text not null,
    portfolio text,
    curriculo_url text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.candidaturas_freelancer (
    id uuid default gen_random_uuid() primary key,
    nome text not null,
    email text not null,
    telefone text not null,
    linkedin text,
    cargo text not null,
    portfolio text,
    curriculo_url text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS (opcional para inserir sem autenticação se a política permitir)
alter table public.candidaturas_fixo enable row level security;
alter table public.candidaturas_freelancer enable row level security;

-- Habilitar inserção pública (anon)
create policy "Permitir inserção pública em candidaturas_fixo" 
on public.candidaturas_fixo for insert 
with check (true);

create policy "Permitir inserção pública em candidaturas_freelancer" 
on public.candidaturas_freelancer for insert 
with check (true);
