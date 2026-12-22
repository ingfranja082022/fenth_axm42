drop policy if exists "Require AAL2 for profiles" on public.profiles;
drop policy if exists "Require AAL2 for customer records" on public."Cliente";
drop policy if exists "Require AAL2 for financed purchases" on public."Compra";
drop policy if exists "Require AAL2 for purchase payment plans" on public."Plan_pagos";
drop policy if exists "Require AAL2 for ID documents" on public.documentos;
drop policy if exists "Require AAL2 for private ID PDFs" on storage.objects;

drop function if exists public.get_login_sms_phone();

notify pgrst, 'reload schema';
