alter table public.profiles
  add column if not exists financed_purchase_enabled boolean not null default false;

revoke update (financed_purchase_enabled) on table public.profiles from anon, authenticated;
grant select (financed_purchase_enabled) on table public.profiles to authenticated;

create or replace function public.get_admin_financed_purchase_access()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_email text := pg_catalog.lower(coalesce((select auth.jwt() ->> 'email'), ''));
  v_is_admin boolean;
begin
  if auth.uid() is null or v_email = '' then
    raise exception using errcode = '42501', message = 'Inicia sesión para consultar el acceso a compra financiada.';
  end if;

  select exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = v_email
      and pg_catalog.lower(p.role::text) in ('admin', 'administrador')
  )
  into v_is_admin;

  if not v_is_admin then
    raise exception using errcode = '42501', message = 'Se requiere rol de administrador.';
  end if;

  return coalesce((
    select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
      'full_name', customers.full_name,
      'email', customers.email,
      'cedula', customers.cedula,
      'financed_purchase_enabled', customers.financed_purchase_enabled
    ) order by pg_catalog.lower(coalesce(customers.full_name, customers.email)))
    from (
      select
        p.full_name,
        p.email,
        pg_catalog.btrim(p.cedula::text)::bigint as cedula,
        coalesce(p.financed_purchase_enabled, false) as financed_purchase_enabled
      from public.profiles as p
      where nullif(pg_catalog.btrim(p.cedula::text), '') ~ '^[0-9]+$'
        and coalesce(pg_catalog.lower(p.role::text), '') not in ('admin', 'administrador')
    ) as customers
  ), '[]'::jsonb);
end;
$function$;

create or replace function public.set_customer_financed_purchase_access(
  p_email text,
  p_enabled boolean
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_email text := pg_catalog.lower(coalesce((select auth.jwt() ->> 'email'), ''));
  v_is_admin boolean;
  v_updated_count integer;
begin
  if auth.uid() is null or v_email = '' then
    raise exception using errcode = '42501', message = 'Inicia sesión para cambiar el acceso a compra financiada.';
  end if;

  select exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = v_email
      and pg_catalog.lower(p.role::text) in ('admin', 'administrador')
  )
  into v_is_admin;

  if not v_is_admin then
    raise exception using errcode = '42501', message = 'Se requiere rol de administrador.';
  end if;

  if nullif(pg_catalog.btrim(p_email), '') is null or p_enabled is null then
    raise exception using errcode = '22023', message = 'El cliente y el estado del acceso son obligatorios.';
  end if;

  update public.profiles as p
  set financed_purchase_enabled = p_enabled
  where pg_catalog.lower(p.email) = pg_catalog.lower(pg_catalog.btrim(p_email))
    and coalesce(pg_catalog.lower(p.role::text), '') not in ('admin', 'administrador');

  get diagnostics v_updated_count = row_count;

  if v_updated_count <> 1 then
    raise exception using errcode = 'P0002', message = 'No se encontró un único perfil de cliente para actualizar.';
  end if;

  return pg_catalog.jsonb_build_object(
    'email', pg_catalog.lower(pg_catalog.btrim(p_email)),
    'financed_purchase_enabled', p_enabled
  );
end;
$function$;

revoke all on function public.get_admin_financed_purchase_access() from public, anon;
revoke all on function public.set_customer_financed_purchase_access(text, boolean) from public, anon;
grant execute on function public.get_admin_financed_purchase_access() to authenticated;
grant execute on function public.set_customer_financed_purchase_access(text, boolean) to authenticated;

notify pgrst, 'reload schema';
