grant select on table public."Cliente" to authenticated;
revoke insert, update, delete on table public."Cliente" from anon, authenticated;

alter table public."Cliente" enable row level security;
alter table public."Cliente"
  add column if not exists departamento text,
  add column if not exists ciudad text;

drop policy if exists "Cliente can read own row by profile cedula" on public."Cliente";

create policy "Cliente can read own row by profile cedula"
on public."Cliente"
for select
to authenticated
using (
  exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = pg_catalog.lower((select auth.jwt() ->> 'email'))
      and p.cedula::text = public."Cliente".cedula::text
  )
);

alter table public."Cliente"
  add column if not exists whatsapp_reminders_enabled boolean not null default false;

drop function if exists public.save_cliente_profile(bigint, text, text, bigint, text);
drop function if exists public.save_cliente_profile(bigint, text, text, bigint, text, text, text);

create or replace function public.save_cliente_profile(
  p_telefono bigint,
  p_direccion text,
  p_tipo_documento text,
  p_cedula bigint,
  p_full_name text,
  p_departamento text,
  p_ciudad text,
  p_whatsapp_reminders_enabled boolean
)
returns void
language plpgsql
security definer
set search_path = pg_catalog
as $function$
declare
  v_email text := pg_catalog.lower(coalesce((select auth.jwt() ->> 'email'), ''));
  v_current_cedula bigint;
begin
  if auth.uid() is null or v_email = '' then
    raise exception using errcode = '42501', message = 'Authentication is required.';
  end if;

  if p_telefono is null
    or p_cedula is null
    or nullif(pg_catalog.btrim(p_direccion), '') is null
    or nullif(pg_catalog.btrim(p_tipo_documento), '') is null
    or nullif(pg_catalog.btrim(p_full_name), '') is null
    or nullif(pg_catalog.btrim(p_departamento), '') is null
    or nullif(pg_catalog.btrim(p_ciudad), '') is null
    or p_whatsapp_reminders_enabled is null then
    raise exception using errcode = '22023', message = 'All customer fields are required.';
  end if;

  if not exists (
    select 1
    from public."Departamentos" as d
    join public."Ciudad" as c on c.id_departamento = d."ID"
    where d.nombre_departamento = pg_catalog.btrim(p_departamento)
      and c.nombre_ciudad = pg_catalog.btrim(p_ciudad)
  ) then
    raise exception using errcode = '22023', message = 'The selected city does not belong to the selected department.';
  end if;

  select nullif(pg_catalog.btrim(p.cedula::text), '')::bigint
  into strict v_current_cedula
  from public.profiles as p
  where pg_catalog.lower(p.email) = v_email
  for update;

  if exists (
    select 1
    from public.profiles as p
    where p.cedula::text = p_cedula::text
      and pg_catalog.lower(p.email) <> v_email
  ) then
    raise exception using errcode = '23505', message = 'This identification number is already assigned to another profile.';
  end if;

  if p_cedula is distinct from v_current_cedula
    and exists (
      select 1
      from public."Cliente" as c
      where c.cedula = p_cedula
    ) then
    raise exception using errcode = '23505', message = 'This identification number is already in use.';
  end if;

  if v_current_cedula is null then
    insert into public."Cliente" (
      telefono,
      direccion,
      tipo_documento,
      departamento,
      ciudad,
      cedula,
      whatsapp_reminders_enabled
    )
    values (
      p_telefono,
      pg_catalog.btrim(p_direccion),
      pg_catalog.btrim(p_tipo_documento),
      pg_catalog.btrim(p_departamento),
      pg_catalog.btrim(p_ciudad),
      p_cedula,
      p_whatsapp_reminders_enabled
    );
  else
    update public."Cliente"
    set telefono = p_telefono,
        direccion = pg_catalog.btrim(p_direccion),
        tipo_documento = pg_catalog.btrim(p_tipo_documento),
        departamento = pg_catalog.btrim(p_departamento),
        ciudad = pg_catalog.btrim(p_ciudad),
        cedula = p_cedula,
        whatsapp_reminders_enabled = p_whatsapp_reminders_enabled
    where cedula = v_current_cedula;

    if not found then
      insert into public."Cliente" (
        telefono,
        direccion,
        tipo_documento,
        departamento,
        ciudad,
        cedula,
        whatsapp_reminders_enabled
      )
      values (
        p_telefono,
        pg_catalog.btrim(p_direccion),
        pg_catalog.btrim(p_tipo_documento),
        pg_catalog.btrim(p_departamento),
        pg_catalog.btrim(p_ciudad),
        p_cedula,
        p_whatsapp_reminders_enabled
      );
    end if;
  end if;

  update public.profiles
  set cedula = p_cedula,
      full_name = pg_catalog.btrim(p_full_name)
  where pg_catalog.lower(email) = v_email;
end;
$function$;

drop function if exists public.save_cliente_profile(bigint, text, text, bigint);
drop function if exists public.save_cliente_profile(bigint, text, text, bigint, text);

revoke all on function public.save_cliente_profile(bigint, text, text, bigint, text, text, text, boolean) from public, anon, authenticated;
grant execute on function public.save_cliente_profile(bigint, text, text, bigint, text, text, text, boolean) to authenticated;

notify pgrst, 'reload schema';
