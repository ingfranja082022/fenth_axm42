create or replace function public.get_admin_credit_dashboard()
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
    raise exception using errcode = '42501', message = 'Authentication is required.';
  end if;

  select exists (
    select 1
    from public.profiles as p
    where pg_catalog.lower(p.email) = v_email
      and pg_catalog.lower(p.role::text) in ('admin', 'administrador')
  )
  into v_is_admin;

  if not v_is_admin then
    raise exception using errcode = '42501', message = 'Administrator access is required.';
  end if;

  return (
    with purchase_summary as materialized (
      select
        c.id_compra,
        c.cedula,
        c.valor_compra,
        c.interes_compra,
        c.estado_compra,
        case
          when plan.installment_count > 0 then plan.pending_installments
          else greatest(coalesce(c.cuotas_compra, 0) - coalesce(c.cuotas_pagadas, 0), 0)
        end as pending_installments,
        case
          when plan.installment_count > 0 then plan.pending_principal
          else greatest(coalesce(c.valor_compra, 0), 0)
        end as remaining_principal,
        case
          when plan.installment_count > 0 then plan.total_interest
          else greatest(coalesce(c.interes_compra, 0), 0)
        end as total_interest,
        plan.overdue_balance,
        plan.overdue_since,
        next_installment.id_plan_pago as next_installment_id,
        next_installment.cuota as next_installment_number,
        next_installment.fecha_cuota as next_installment_date,
        next_installment.valor_cuota as next_installment_amount,
        coalesce(
          nullif(pg_catalog.btrim(customer.full_name), ''),
          nullif(pg_catalog.btrim(customer.email), ''),
          'Cliente ' || c.cedula::text
        ) as customer_name
      from public."Compra" as c
      left join lateral (
        select
          count(*) as installment_count,
          count(*) filter (
            where pp.cuota > coalesce(c.cuotas_pagadas, 0)
          ) as pending_installments,
          greatest(coalesce(sum(pp.valor_capital) filter (
            where pp.cuota > coalesce(c.cuotas_pagadas, 0)
          ), 0), 0) as pending_principal,
          greatest(coalesce(sum(pp.valor_interes), 0), 0) as total_interest,
          greatest(coalesce(sum(pp.valor_cuota) filter (
            where pp.cuota > coalesce(c.cuotas_pagadas, 0)
              and pp.fecha_cuota < current_date
          ), 0), 0) as overdue_balance,
          min(pp.fecha_cuota) filter (
            where pp.cuota > coalesce(c.cuotas_pagadas, 0)
              and pp.fecha_cuota < current_date
          ) as overdue_since
        from public."Plan_pagos" as pp
        where pp.id_compra = c.id_compra
      ) as plan on true
      left join lateral (
        select pp.id_plan_pago, pp.cuota, pp.fecha_cuota, pp.valor_cuota
        from public."Plan_pagos" as pp
        where pp.id_compra = c.id_compra
          and pp.cuota > coalesce(c.cuotas_pagadas, 0)
        order by pp.cuota
        limit 1
      ) as next_installment on true
      left join lateral (
        select p.full_name, p.email
        from public.profiles as p
        where p.cedula::text = c.cedula::text
        order by p.full_name nulls last
        limit 1
      ) as customer on true
    ),
    active_credits as (
      select s.*
      from purchase_summary as s
      where s.pending_installments > 0
        and coalesce(s.estado_compra, '') !~* '(pagad|cancel|terminad|cerrad|rechaz|inactiv|firma)'
    ),
    closed_credits as (
      select s.*
      from purchase_summary as s
      where s.pending_installments = 0
        or coalesce(s.estado_compra, '') ~* '(pagad|cancel|terminad|cerrad|rechaz|inactiv)'
    ),
    overdue_users as (
      select
        s.cedula,
        s.customer_name,
        sum(s.overdue_balance) as overdue_balance,
        current_date - min(s.overdue_since) as days_overdue
      from purchase_summary as s
      where s.overdue_balance > 0
        and s.overdue_since is not null
        and coalesce(s.estado_compra, '') !~* '(pagad|cancel|terminad|cerrad|rechaz|inactiv|firma)'
      group by s.cedula, s.customer_name
    ),
    monthly_interest as (
      select
        pg_catalog.to_char(pp.fecha_cuota, 'YYYY-MM') as month,
        coalesce(sum(pp.valor_interes), 0) as interest_total
      from public."Plan_pagos" as pp
      group by pg_catalog.to_char(pp.fecha_cuota, 'YYYY-MM')
    )
    select pg_catalog.jsonb_build_object(
      'active_count', (select count(*) from active_credits),
      'closed_count', (select count(*) from closed_credits),
      'active_credits', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'customer_name', a.customer_name,
          'id_compra', a.id_compra,
          'remaining_principal', a.remaining_principal,
          'pending_installments', a.pending_installments,
          'next_installment_id', a.next_installment_id,
          'next_installment_number', a.next_installment_number,
          'next_installment_date', a.next_installment_date,
          'next_installment_amount', a.next_installment_amount
        ) order by a.id_compra desc)
        from active_credits as a
      ), '[]'::jsonb),
      'closed_credits', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'customer_name', c.customer_name,
          'id_compra', c.id_compra,
          'principal', c.valor_compra,
          'interest_total', c.total_interest,
          'total_with_interest', c.valor_compra + c.total_interest
        ) order by c.id_compra desc)
        from closed_credits as c
      ), '[]'::jsonb),
      'overdue_credits', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'customer_name', o.customer_name,
          'overdue_balance', o.overdue_balance,
          'days_overdue', o.days_overdue
        ) order by o.days_overdue desc)
        from overdue_users as o
      ), '[]'::jsonb),
      'monthly_interest', coalesce((
        select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
          'month', m.month,
          'interest_total', m.interest_total
        ) order by m.month)
        from monthly_interest as m
      ), '[]'::jsonb)
    )
  );
end;
$function$;

revoke all on function public.get_admin_credit_dashboard() from public, anon;
grant execute on function public.get_admin_credit_dashboard() to authenticated;

notify pgrst, 'reload schema';
