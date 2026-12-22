alter table public.documentos
  add column if not exists id_compra bigint
    references public."Compra"(id_compra) on delete cascade,
  add column if not exists tipo_documento text not null default 'cedula',
  add column if not exists estado_firma text not null default 'no_requerida',
  add column if not exists docusign_envelope_id text,
  add column if not exists docusign_document_id text,
  add column if not exists ruta_storage_firmado text,
  add column if not exists nombre_archivo_firmado text,
  add column if not exists signed_at timestamptz;

create unique index if not exists documentos_credito_tipo_unique_idx
  on public.documentos (id_compra, tipo_documento);

create unique index if not exists documentos_ruta_storage_firmado_unique_idx
  on public.documentos (ruta_storage_firmado)
  where ruta_storage_firmado is not null;

create index if not exists documentos_docusign_envelope_idx
  on public.documentos (docusign_envelope_id)
  where docusign_envelope_id is not null;

create table if not exists public.credit_signing_requests (
  id_compra bigint primary key
    references public."Compra"(id_compra) on delete cascade,
  cedula bigint not null
    references public."Cliente"(cedula) on update cascade,
  docusign_envelope_id text unique,
  attempt integer not null default 0 check (attempt >= 0),
  estado text not null default 'preparando'
    check (estado in ('preparando', 'enviado', 'completado', 'fallido', 'rechazado', 'anulado')),
  error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  signed_at timestamptz
);

alter table public.credit_signing_requests
  add column if not exists attempt integer not null default 0 check (attempt >= 0);

alter table public.credit_signing_requests enable row level security;
revoke all on table public.credit_signing_requests from public, anon, authenticated;
grant all on table public.credit_signing_requests to service_role;

create table if not exists public.docusign_oauth_credentials (
  id text primary key check (id = 'primary'),
  encrypted_refresh_token text not null,
  account_id text not null,
  api_base_url text not null,
  updated_at timestamptz not null default now()
);

alter table public.docusign_oauth_credentials enable row level security;
revoke all on table public.docusign_oauth_credentials from public, anon, authenticated;
grant all on table public.docusign_oauth_credentials to service_role;

revoke update on table public.documentos from anon, authenticated;

grant select, insert, update on table public.documentos to service_role;
grant select, update on table public."Compra" to service_role;
grant select on table public."Plan_pagos", public."Cliente", public.profiles to service_role;
