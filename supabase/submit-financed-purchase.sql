alter table public.documentos
  add column if not exists id_compra bigint
    references public."Compra"(id_compra) on delete cascade,
  add column if not exists tipo_documento text not null default 'cedula';

create unique index if not exists documentos_credito_tipo_unique_idx
  on public.documentos (id_compra, tipo_documento);

do $$
declare
  v_identity text;
  v_default text;
  v_max_id bigint;
begin
  select a.attidentity::text, pg_catalog.pg_get_expr(d.adbin, d.adrelid)
  into v_identity, v_default
  from pg_catalog.pg_attribute as a
  left join pg_catalog.pg_attrdef as d
    on d.adrelid = a.attrelid
    and d.adnum = a.attnum
  where a.attrelid = 'public."Compra"'::regclass
    and a.attname = 'id_compra'
    and not a.attisdropped;

  if v_identity is null then
    raise exception 'Expected public."Compra".id_compra to exist.';
  end if;

  if v_identity = '' and v_default is null then
    create sequence if not exists public.compra_id_compra_seq;

    select coalesce(max(id_compra), 0)
    into v_max_id
    from public."Compra";

    perform pg_catalog.setval(
      'public.compra_id_compra_seq'::regclass,
      v_max_id + 1,
      false
    );

    alter sequence public.compra_id_compra_seq
      owned by public."Compra".id_compra;

    alter table public."Compra"
      alter column id_compra
      set default nextval('public.compra_id_compra_seq'::regclass);
  end if;
end
$$;

revoke insert, update, delete
on table public."Compra", public."Plan_pagos", public.documentos
from anon, authenticated;

alter table public."Compra"
  alter column estado_compra set default 'Pendiente';

alter table public."Plan_pagos"
  add column if not exists estado_cuota text;

alter table public."Plan_pagos"
  alter column estado_cuota set default 'Debe';

create or replace function public.set_compra_default_status()
returns trigger
language plpgsql
set search_path = pg_catalog
as $function$
begin
  if nullif(pg_catalog.btrim(new.estado_compra), '') is null then
    new.estado_compra := 'Pendiente';
  end if;

  return new;
end;
$function$;

drop trigger if exists set_compra_default_status on public."Compra";
create trigger set_compra_default_status
before insert on public."Compra"
for each row
execute function public.set_compra_default_status();

create or replace function public.set_plan_pago_default_status()
returns trigger
language plpgsql
set search_path = pg_catalog
as $function$
begin
  if nullif(pg_catalog.btrim(new.estado_cuota), '') is null then
    new.estado_cuota := 'Debe';
  end if;

  return new;
end;
$function$;

drop trigger if exists set_plan_pago_default_status on public."Plan_pagos";
create trigger set_plan_pago_default_status
before insert on public."Plan_pagos"
for each row
execute function public.set_plan_pago_default_status();

update public."Plan_pagos" as pp
set estado_cuota = case
  when pp.cuota <= coalesce(c.cuotas_pagadas, 0) then 'Pagado'
  else 'Debe'
end
from public."Compra" as c
where c.id_compra = pp.id_compra
  and nullif(pg_catalog.btrim(pp.estado_cuota), '') is null;

update public."Compra"
set estado_compra = case
  when coalesce(cuotas_compra, 0) > 0
    and coalesce(cuotas_pagadas, 0) >= cuotas_compra then 'Pagada'
  else 'Pendiente'
end
where nullif(pg_catalog.btrim(estado_compra), '') is null;

create or replace function public.submit_financed_purchase(
  p_valor_compra bigint,
  p_cuotas_compra bigint,
  p_interes_compra bigint,
  p_plan_pagos jsonb,
  p_nombre_archivo text,
  p_ruta_storage text,
  p_tipo_mime text
)
returns bigint
language plpgsql
security definer
set search_path = pg_catalog
as $function$
declare
  v_email text := pg_catalog.lower(coalesce((select auth.jwt() ->> 'email'), ''));
  v_user_id text;
  v_cedula bigint;
  v_financed_purchase_enabled boolean;
  v_id_compra bigint;
begin
  if auth.uid() is null or v_email = '' then
    raise exception using errcode = '42501', message = 'Authentication is required.';
  end if;

  if p_valor_compra is null or p_valor_compra <= 0
    or p_cuotas_compra is null or p_cuotas_compra < 1 or p_cuotas_compra > 60
    or p_interes_compra is null or p_interes_compra < 0 then
    raise exception using errcode = '22023', message = 'Purchase values are invalid.';
  end if;

  if p_plan_pagos is null or pg_catalog.jsonb_typeof(p_plan_pagos) <> 'array' then
    raise exception using errcode = '22023', message = 'The payment schedule must be an array.';
  end if;

  if pg_catalog.jsonb_array_length(p_plan_pagos) <> p_cuotas_compra then
    raise exception using errcode = '22023', message = 'The payment schedule does not match the number of installments.';
  end if;

  if p_nombre_archivo is null
    or pg_catalog.lower(p_nombre_archivo) not like '%.pdf'
    or p_tipo_mime is distinct from 'application/pdf' then
    raise exception using errcode = '22023', message = 'A PDF identification document is required.';
  end if;

  v_user_id := auth.uid()::text;
  if p_ruta_storage is null
    or pg_catalog.split_part(p_ruta_storage, '/', 1) <> v_user_id then
    raise exception using errcode = '42501', message = 'The document path does not belong to this user.';
  end if;

  if not exists (
    select 1
    from storage.objects as o
    where o.bucket_id = 'cedulas-clientes'
      and o.name = p_ruta_storage
  ) then
    raise exception using errcode = 'P0002', message = 'The uploaded PDF could not be found in private storage.';
  end if;

  select
    nullif(pg_catalog.btrim(p.cedula::text), '')::bigint,
    coalesce(p.financed_purchase_enabled, false)
  into strict v_cedula, v_financed_purchase_enabled
  from public.profiles as p
  where pg_catalog.lower(p.email) = v_email
  for update;

  if not v_financed_purchase_enabled then
    raise exception using errcode = '42501', message = 'Your account does not have access to financed purchases.';
  end if;

  if v_cedula is null or not exists (
    select 1
    from public."Cliente" as c
    where c.cedula = v_cedula
      and c.telefono is not null
      and nullif(pg_catalog.btrim(c.direccion), '') is not null
      and nullif(pg_catalog.btrim(c.tipo_documento), '') is not null
  ) then
    raise exception using errcode = '23514', message = 'Complete your personal information before submitting a purchase.';
  end if;

  insert into public."Compra" (
    cedula,
    fecha_compra,
    valor_compra,
    cuotas_compra,
    interes_compra,
    estado_compra,
    dias_mora,
    cuotas_pagadas
  )
  values (
    v_cedula,
    current_date,
    p_valor_compra,
    p_cuotas_compra,
    p_interes_compra,
    'Pendiente de firma',
    0,
    0
  )
  returning id_compra into v_id_compra;

  insert into public."Plan_pagos" (
    id_compra,
    fecha_cuota,
    cuota,
    estado_cuota,
    valor_cuota,
    valor_interes,
    valor_capital,
    "Saldo"
  )
  select
    v_id_compra,
    (plan.item ->> 'fecha_cuota')::date,
    (plan.item ->> 'cuota')::bigint,
    'Debe',
    (plan.item ->> 'valor_cuota')::bigint,
    (plan.item ->> 'valor_interes')::bigint,
    (plan.item ->> 'valor_capital')::bigint,
    (plan.item ->> 'saldo')::bigint
  from pg_catalog.jsonb_array_elements(p_plan_pagos) as plan(item);

  insert into public.documentos (
    cedula,
    id_compra,
    tipo_documento,
    nombre_archivo,
    ruta_storage,
    tipo_mime
  )
  values (
    v_cedula,
    v_id_compra,
    'cedula',
    p_nombre_archivo,
    p_ruta_storage,
    p_tipo_mime
  );

  return v_id_compra;
end;
$function$;

revoke all on function public.submit_financed_purchase(bigint, bigint, bigint, jsonb, text, text, text)
from public, anon, authenticated;
grant execute on function public.submit_financed_purchase(bigint, bigint, bigint, jsonb, text, text, text)
to authenticated;

grant select on table public."Compra", public."Plan_pagos" to authenticated;

alter table public."Compra" enable row level security;
alter table public."Plan_pagos" enable row level security;

drop policy if exists "Users can read own financed purchases" on public."Compra";
create policy "Users can read own financed purchases"
on public."Compra"
for select
to authenticated
using (
  exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
      and p.cedula::text = public."Compra".cedula::text
  )
);

drop policy if exists "Users can read own purchase payment plans" on public."Plan_pagos";
create policy "Users can read own purchase payment plans"
on public."Plan_pagos"
for select
to authenticated
using (
  exists (
    select 1
    from public."Compra" as c
    join public.profiles as p
      on p.cedula::text = c.cedula::text
    where c.id_compra = public."Plan_pagos".id_compra
      and pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
  )
);

notify pgrst, 'reload schema';
