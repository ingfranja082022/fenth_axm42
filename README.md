# fenth_axm

Proyecto prototipo: página moderna para cambio de divisas.

Stack:
- React
- Vite
- TailwindCSS (Play CDN para prototipo)

Instrucciones rápidas:

1. Abrir terminal en la carpeta `fenth_axm`.
2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar en modo desarrollo:

```bash
npm run dev
```

## Configurar autenticación con Supabase

1. En Supabase, abre **Project Settings → API** y copia la URL del proyecto y la clave pública `anon`/publishable.
2. Si todavía no tienes `.env`, cópialo desde `.env.example`; luego asigna `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. Para desarrollo local, conserva `API_PORT=3001` y evita definir un `PORT` distinto en `.env`. En GoDaddy, el servidor prioriza el `PORT` que asigna la plataforma.
3. En **Authentication → Providers → Email**, desactiva **Confirm email** para que el registro cree una sesión inmediatamente. En **URL Configuration**, configura las URL locales y de producción permitidas.
4. Reinicia Vite después de guardar `.env`.

El registro usa Supabase Auth para crear el usuario en `auth.users`. También guarda nombre, celular, cédula, tipo de documento, dirección, departamento y ciudad en los metadatos de autenticación; al obtener una sesión, los persiste mediante `save_cliente_profile` en `public."Cliente"` y en `public.profiles`. Si Supabase requiere confirmar el correo, los datos quedan en los metadatos hasta el primer inicio de sesión. Ejecuta primero `supabase/colombian-locations.sql` para crear/cargar los departamentos y ciudades, y después `supabase/profile-update.sql` para instalar la función RPC que valida y guarda la selección en `Cliente`. Supabase gestiona la contraseña de forma segura; no se guarda en una tabla pública. Usa únicamente la clave pública `anon`/publishable en el frontend; nunca pongas una clave `service_role` en variables `VITE_*`.

El formulario inicial de simulación solicita únicamente el monto y el número de cuotas; la identidad y los datos de contacto se recopilan al crear la cuenta.

## Roles y estados de crédito

La aplicación lee el rol desde `public.profiles.role`. Los valores `admin` y `Administrador` muestran el panel administrativo; cualquier otro rol conserva el panel de usuario.

En una instalación nueva, ejecuta estos scripts en SQL Editor y en este orden:

1. [`supabase/documents.sql`](./supabase/documents.sql)
2. [`supabase/purchase-payment-plan.sql`](./supabase/purchase-payment-plan.sql)
3. [`supabase/profile-update.sql`](./supabase/profile-update.sql)
4. [`supabase/financed-purchase-access.sql`](./supabase/financed-purchase-access.sql)
5. [`supabase/docusign-credit-signing.sql`](./supabase/docusign-credit-signing.sql)
6. [`supabase/submit-financed-purchase.sql`](./supabase/submit-financed-purchase.sql)
7. [`supabase/admin-dashboard.sql`](./supabase/admin-dashboard.sql)
8. [`supabase/confirm-installment-payment.sql`](./supabase/confirm-installment-payment.sql)
9. [`supabase/loans.sql`](./supabase/loans.sql)
10. [`supabase/whatsapp-installment-reminders.sql`](./supabase/whatsapp-installment-reminders.sql)

En una instalación existente, ejecuta primero `financed-purchase-access.sql` y después vuelve a ejecutar `submit-financed-purchase.sql` para aplicar la validación del permiso en el servidor. Después de actualizar los scripts, vuelve a ejecutar `profile-update.sql` y `admin-dashboard.sql` para aplicar los cambios del registro y de la próxima cuota.

Las solicitudes nuevas de compra financiada se crean con `estado_compra = 'Pendiente de firma'` y sus cuotas con `estado_cuota = 'Debe'`. Al completar las firmas del cliente y del representante de Fenth en DocuSign, Connect archiva los PDF firmados y cambia el crédito a `Pendiente`. Las solicitudes sin firma no aparecen como créditos activos ni pueden pagarse. Después de recibir y verificar el pago completo fuera de la aplicación, un administrador puede confirmar la siguiente cuota pendiente desde el informe de créditos activos. La confirmación marca la cuota como `Pagado`, actualiza `cuotas_pagadas` y marca la compra como `Pagada` al completar todas las cuotas. La aplicación todavía no procesa cobros ni admite abonos parciales.

La app consulta `public.profiles.full_name` por el correo del usuario autenticado. En **SQL Editor**, ejecuta estos permisos y la política para permitir que cada persona lea únicamente su propio perfil:

```sql
grant select on table public.profiles to authenticated;
grant update (cedula) on table public.profiles to authenticated;

alter table public.profiles enable row level security;

drop policy if exists "Profiles can read own row by email" on public.profiles;

create policy "Profiles can read own row by email"
on public.profiles
for select
to authenticated
using (lower(email) = lower((select auth.jwt() ->> 'email')));

drop policy if exists "Profiles can update own cedula by email" on public.profiles;

create policy "Profiles can update own cedula by email"
on public.profiles
for update
to authenticated
using (lower(email) = lower((select auth.jwt() ->> 'email')))
with check (lower(email) = lower((select auth.jwt() ->> 'email')));
```

## Préstamos

Ejecuta `supabase/loans.sql` en SQL Editor para crear `Prestamos`, su historial `Prestamo_pagos`, las políticas de lectura propia y las funciones transaccionales. **Simular** guarda un registro con estado `Simulado` y calcula el interés fijo del 15%, pero no lo activa. El botón **Solicitar préstamo** vuelve a validar la elegibilidad y cambia ese registro a `Activo`; solo entonces aparece en **Mis préstamos** y puede pagarse. Se permite solicitar otro cuando todos los préstamos activos tienen pagado al menos el 80% del capital original. `Valor_interes` representa el interés del próximo periodo: se calcula sobre el capital pendiente y se actualiza al registrar un pago. Al volver a ejecutar el script actualizado, los préstamos activos antiguos sin pagos —creados por la simulación anterior— pasan a `Simulado`.

El acceso a préstamos se controla por perfil mediante `profiles.loan_access_enabled`, que inicia deshabilitado. Desde el panel de administrador puedes habilitarlo o deshabilitarlo por cliente; el permiso también se valida en las políticas RLS y en las funciones de simulación, solicitud y pago. El informe administrativo de préstamos agrupa mensualmente los intereses registrados en pagos (no intereses proyectados).

El acceso al submenú **Compra financiada** se controla de forma independiente por cliente con `profiles.financed_purchase_enabled`, deshabilitado por defecto. Ejecuta `supabase/financed-purchase-access.sql` y, desde el panel de administración, activa o desactiva el permiso por cliente. El submenú y el simulador solo se muestran a clientes habilitados; el acceso directo a la página también verifica el permiso.

En **Pagar préstamo**, el valor registrado debe cubrir como mínimo el interés del periodo y puede incluir un abono parcial o total al capital. Los pagos se registran con una periodicidad mínima de un mes. El último pago deja `total_capital` en cero; cada registro incrementa `numero_pagos` y queda en el historial. El formulario no procesa cobros: úsalo únicamente para registrar pagos que ya fueron recibidos.

## Recordatorios automáticos por WhatsApp

La integración usa WhatsApp Cloud API desde el servidor Node. Ejecuta `supabase/whatsapp-installment-reminders.sql` después de crear `Plan_pagos` y `Compra`. El script crea el historial protegido de notificaciones, una reserva única por cuota para impedir duplicados y una consulta administrativa disponible únicamente para perfiles con rol de administrador. Ejecuta también la versión actualizada de `supabase/profile-update.sql`: incorpora el consentimiento explícito para WhatsApp. Solo se envían recordatorios a clientes que hayan marcado la casilla de autorización al registrarse o desde **Mi cuenta → Actualizar datos**; la opción inicia desactivada.

Para validar con la cuenta de prueba de Meta:

1. En Meta Developers, agrega como destinatario de prueba el celular colombiano que figura en `public."Cliente".telefono` y crea/aprueba una plantilla en español con **tres variables en el cuerpo**, en este orden: nombre, número de cuota y valor. Por ejemplo: `Hola {{1}}, te recordamos que hoy vence la cuota {{2}} de tu crédito Fenth por {{3}}. Si ya pagaste, ignora este mensaje.`
2. Copia a `.env` las variables `WHATSAPP_GRAPH_API_VERSION`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_TEMPLATE_NAME` y `WHATSAPP_TEMPLATE_LANGUAGE` de la configuración de Meta. Usa el token y el número de teléfono de prueba; el nombre y el idioma deben coincidir con la plantilla aprobada. Mantén el token solo en el servidor, sin prefijo `VITE_`.
3. Confirma que `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` estén configuradas en el servidor, y establece `WHATSAPP_REMINDERS_ENABLED=true`.
4. Mantén `npm run server` ejecutándose en un proceso persistente. El servidor revisa las cuotas cada minuto desde las 8:00 a. m. (zona `America/Bogota`) y procesa las que vencen ese día. En el panel de administrador, abre **Notificaciones WhatsApp** y usa **Enviar recordatorios de hoy** para validar el envío sin esperar al siguiente ciclo automático. La ejecución manual también exige sesión y rol de administrador.

El panel conserva los últimos 200 intentos, con estado, fecha, ID devuelto por Meta y detalle del error. El estado **Enviado** significa que Cloud API aceptó la solicitud y devolvió un ID; no confirma entrega ni lectura por el cliente. Cada cuota se intenta una sola vez: incluso un fallo queda registrado y no se reintenta automáticamente para evitar mensajes duplicados. Si un proceso se interrumpe durante el envío, revisa el resultado en Meta antes de cualquier reenvío manual. El registro `En proceso` indica que no se pudo guardar una respuesta final y requiere verificación.

La sección **Actualizar datos** usa una función RPC para validar el correo autenticado y guardar `telefono`, `direccion`, `tipo_documento` y `cedula` en `public."Cliente"` y `public.profiles` en una sola transacción. En **SQL Editor**, ejecuta el script [`supabase/profile-update.sql`](./supabase/profile-update.sql). El script conserva RLS, permite leer solo la fila asociada a la cédula del perfil y reserva las escrituras para la función. La tabla `Cliente` debe tener `cedula` y `telefono` como `bigint`, y `direccion` y `tipo_documento` como texto.

Al seleccionar el PDF de la cédula en una solicitud de compra financiada, la app lo carga al bucket privado `cedulas-clientes` y llama a `submit_financed_purchase` para guardar la compra, sus cuotas y los metadatos del documento en una transacción. Ejecuta también [`supabase/documents.sql`](./supabase/documents.sql), [`supabase/purchase-payment-plan.sql`](./supabase/purchase-payment-plan.sql) y [`supabase/submit-financed-purchase.sql`](./supabase/submit-financed-purchase.sql) en SQL Editor.

## Firma de créditos con DocuSign

La integración genera el contrato, el pagaré y su carta de instrucciones con las plantillas aprobadas que compartiste. Los espacios acordados para producto/tienda, ciudad y canales de pago se conservan como campos pendientes. La firma autorizada del representante se inserta en el contrato y solo el cliente firma mediante DocuSign. Al completarse el sobre, los PDF firmados se guardan en `documentos` y la compra pasa de `Pendiente de firma` a `Pendiente`.

Antes de habilitar la integración:

1. Revoca y rota cualquier Secret Key de DocuSign que haya sido compartida en una conversación. No la vuelvas a pegar en chats ni la publiques.
2. Ejecuta `supabase/docusign-credit-signing.sql` en Supabase SQL Editor después de crear `Compra`, `Plan_pagos` y `documentos`; luego vuelve a ejecutar `supabase/submit-financed-purchase.sql` para que cada PDF de cédula quede asociado al crédito desde su creación.
3. Copia todas las variables de backend de `.env.example` a `.env` (el servidor carga `.env`, no `.env.example`) y sustituye los marcadores por valores reales. Mantén `SUPABASE_SERVICE_ROLE_KEY`, `DOCUSIGN_CLIENT_SECRET`, HMAC, la clave de cifrado y `DOCUSIGN_CREDITOR_SIGNATURE_BASE64` solo en el backend; no uses nombres `VITE_*` para ellas.
4. Usa el Integration Key y la Secret Key rotada del entorno demo. El `DOCUSIGN_REDIRECT_URI` debe coincidir exactamente con la Redirect URI registrada en DocuSign: `http://localhost:4173`. Autoriza la cuenta demo desde el panel de administrador.
5. Configura `DOCUSIGN_SIGNER_EMAIL` con el correo del representante cuyo perfil está en `profiles`; su nombre y cédula/NIT se obtienen de ese perfil.
   La firma PNG autorizada del representante se carga en `DOCUSIGN_CREDITOR_SIGNATURE_BASE64`; el servidor la inserta únicamente en el bloque de firma del acreedor del contrato. No se publica ni se envía como destinatario de DocuSign.
6. Genera localmente una clave de cifrado de 32 bytes para proteger el refresh token guardado en Supabase:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
   ```

   Guarda el resultado en `DOCUSIGN_TOKEN_ENCRYPTION_KEY` de `.env`; nunca lo compartas. Si se cambia, será necesario volver a autorizar DocuSign.
7. Inicia el servidor en una terminal:

   ```bash
   npm run server
   ```

   En desarrollo local debe indicar que escucha en el puerto `3001` (`API_PORT`). Si muestra otro puerto, revisa `API_PORT` y `PORT` en `.env`; el proxy del preview envía `/api` a `3001`. En GoDaddy, el servidor escucha en `process.env.PORT` si la plataforma lo define.

   En otra terminal, crea y ejecuta el preview:

   ```bash
   npm run build
   npm run preview -- --host 0.0.0.0
   ```

8. Expón el puerto `4173` con un túnel HTTPS temporal (por ejemplo, `ngrok http 4173`) y configura `DOCUSIGN_CONNECT_URL` con la URL pública terminada en `/api/docusign/connect`. La URL debe ser HTTPS y accesible por DocuSign.
9. Habilita HMAC para DocuSign Connect en la cuenta demo y configura el mismo secreto HMAC en DocuSign y en `DOCUSIGN_CONNECT_HMAC_SECRET`. El webhook usa mensajes JSON SIM y valida `X-Docusign-Signature-1` antes de procesarlos.

El servidor refresca y cifra el refresh token en Supabase; no guarda secretos en el navegador. Si cambias la clave de cifrado, revocas el consentimiento o cambias de cuenta, vuelve a conectar DocuSign desde el panel de administrador. Mientras `Mis créditos` esté abierto, la app verifica cada cinco segundos los sobres pendientes; si una notificación Connect no actualiza la compra, consulta el sobre en DocuSign y, al completarse, guarda los PDF firmados y actualiza el crédito. La acción manual de verificar/reintentar sigue disponible como respaldo. Si la creación del sobre falla después de guardar la compra, la solicitud conserva el estado `Pendiente de firma` y se puede reintentar desde el formulario.

Notas:
- La app obtiene tasas desde `https://api.exchangerate.host/latest`.
- Para un deployment/proyecto real se recomienda instalar Tailwind via PostCSS y configurar variables de entorno.
#