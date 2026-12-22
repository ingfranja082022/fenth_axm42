create table if not exists public.documentos (
  id uuid primary key default gen_random_uuid(),
  cedula bigint not null
    references public."Cliente"(cedula) on update cascade,
  nombre_archivo text not null,
  ruta_storage text not null unique,
  tipo_mime text not null default 'application/pdf'
    check (tipo_mime = 'application/pdf'),
  created_at timestamptz not null default now()
);

create index if not exists documentos_cedula_idx
  on public.documentos (cedula);

alter table public.documentos enable row level security;

grant select, insert, delete on table public.documentos to authenticated;

drop policy if exists "Users can read own ID documents" on public.documentos;
create policy "Users can read own ID documents"
on public.documentos
for select
to authenticated
using (
  exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
      and p.cedula::text = public.documentos.cedula::text
  )
);

drop policy if exists "Users can add own ID documents" on public.documentos;
create policy "Users can add own ID documents"
on public.documentos
for insert
to authenticated
with check (
  ruta_storage like (select auth.uid()::text) || '/%'
  and exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
      and p.cedula::text = public.documentos.cedula::text
  )
);

drop policy if exists "Users can delete own ID documents" on public.documentos;
create policy "Users can delete own ID documents"
on public.documentos
for delete
to authenticated
using (
  exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
      and p.cedula::text = public.documentos.cedula::text
  )
);

insert into storage.buckets (id, name, public, allowed_mime_types)
values (
  'cedulas-clientes',
  'cedulas-clientes',
  false,
  array['application/pdf']::text[]
)
on conflict (id) do update
set public = false,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Users can read own ID PDFs" on storage.objects;
create policy "Users can read own ID PDFs"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'cedulas-clientes'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Users can upload own ID PDFs" on storage.objects;
create policy "Users can upload own ID PDFs"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'cedulas-clientes'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Users can delete own ID PDFs" on storage.objects;
create policy "Users can delete own ID PDFs"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'cedulas-clientes'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);
