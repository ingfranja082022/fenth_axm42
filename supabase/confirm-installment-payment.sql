create or replace function public.confirm_installment_payment(p_id_plan_pago bigint)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_email text := pg_catalog.lower(coalesce((select auth.jwt() ->> 'email'), ''));
  v_is_admin boolean;
  v_id_compra bigint;
  v_installment_number bigint;
  v_next_installment_number bigint;
  v_total_installments bigint;
  v_paid_installments bigint;
  v_purchase_status text;
begin
  if auth.uid() is null or v_email = '' then
    raise exception using errcode = '42501', message = 'Se requiere iniciar sesión.';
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

  select pp.id_compra, pp.cuota
  into v_id_compra, v_installment_number
  from public."Plan_pagos" as pp
  where pp.id_plan_pago = p_id_plan_pago;

  if not found then
    raise exception using errcode = 'P0002', message = 'No se encontró la cuota solicitada.';
  end if;

  select c.cuotas_compra, coalesce(c.cuotas_pagadas, 0)
  into v_total_installments, v_paid_installments
  from public."Compra" as c
  where c.id_compra = v_id_compra
  for update;

  if not found then
    raise exception using errcode = 'P0002', message = 'No se encontró el crédito de la cuota.';
  end if;

  perform 1
  from public."Plan_pagos" as pp
  where pp.id_plan_pago = p_id_plan_pago
    and pp.id_compra = v_id_compra
  for update;

  if not found then
    raise exception using errcode = 'P0002', message = 'No se encontró la cuota solicitada.';
  end if;

  if v_installment_number <= v_paid_installments then
    raise exception using errcode = '23505', message = 'Esta cuota ya está marcada como pagada.';
  end if;

  v_next_installment_number := v_paid_installments + 1;

  if v_installment_number <> v_next_installment_number
    or v_installment_number > coalesce(v_total_installments, 0) then
    raise exception using errcode = '22023', message = 'Solo se puede confirmar la siguiente cuota pendiente.';
  end if;

  update public."Plan_pagos"
  set estado_cuota = 'Pagado'
  where id_plan_pago = p_id_plan_pago
    and id_compra = v_id_compra;

  v_paid_installments := v_installment_number;

  update public."Compra"
  set cuotas_pagadas = v_paid_installments,
      estado_compra = case
        when coalesce(v_total_installments, 0) > 0
          and v_paid_installments >= v_total_installments then 'Pagada'
        else estado_compra
      end
  where id_compra = v_id_compra
  returning estado_compra into v_purchase_status;

  return pg_catalog.jsonb_build_object(
    'id_compra', v_id_compra,
    'cuota', v_installment_number,
    'estado_cuota', 'Pagado',
    'cuotas_pagadas', v_paid_installments,
    'estado_compra', v_purchase_status
  );
end;
$function$;

revoke all on function public.confirm_installment_payment(bigint) from public, anon;
grant execute on function public.confirm_installment_payment(bigint) to authenticated;

notify pgrst, 'reload schema';
