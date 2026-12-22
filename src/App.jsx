import React, { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

const translations = {
  es: {
    navHome: 'Inicio',
    navServices: 'Servicios',
    serviceCurrencies: 'Divisas',
    serviceLoans: 'Préstamos',
    serviceFinancedPurchase: 'Compra financiada',
    navAbout: 'Nosotros',
    navContact: 'Contáctenos',
    langToggle: 'EN',
    homeWelcome: 'Bienvenido a Fenth',
    homeHello: 'Hola,',
    activeCreditsTotal: 'Total de mis créditos activos',
    homeSummary: 'Resumen',
    homeTotal: 'Total',
    activeCreditsLoading: 'Cargando...',
    activeCreditsError: 'No se pudo cargar el total de créditos:',
    homeActionQuestion: '¿Qué quieres hacer?',
    roleLoading: 'Verificando el rol de tu cuenta...',
    roleLoadError: 'No se pudo verificar tu rol; se muestra la vista estándar por seguridad.',
    roleProfileMissing: 'No se encontró un perfil para este correo en profiles.',
    roleValueMissing: 'El perfil existe, pero no tiene un valor configurado en profiles.role.',
    adminActiveCredits: 'Créditos activos de usuarios',
    adminClosedCredits: 'Créditos cerrados',
    adminActiveCreditsButton: 'Ver créditos activos de usuarios',
    adminClosedCreditsButton: 'Ver historial de créditos cancelados',
    adminOverdueButton: 'Ver informe de usuarios morosos',
    adminInterestButton: 'Ver informe de ganancias',
    adminRemainingBalance: 'Saldo restante',
    adminPendingInstallments: 'Cuotas pendientes',
    adminNextInstallmentDate: 'Fecha próxima cuota',
    adminConfirmPaymentButton: 'Confirmar pago completo',
    adminConfirmPaymentPrompt: '¿Confirmas que recibiste el pago completo de la cuota {installment} de la compra {purchase}? Esta acción no realiza un cobro.',
    adminPaymentConfirmed: 'Cuota {installment} de la compra {purchase} marcada como Pagado.',
    adminPaymentError: 'No se pudo confirmar el pago:',
    adminPaymentSaving: 'Guardando...',
    adminNoPendingInstallment: 'Sin cuota pendiente',
    adminInterestTotal: 'Intereses',
    adminTotalWithInterest: 'Total con intereses',
    adminOverdueBalance: 'Saldo en mora',
    adminDaysOverdue: 'Días en mora',
    adminMonth: 'Mes',
    adminScheduledInterestNote: 'Intereses programados por fecha de cuota; no representa pagos recibidos.',
    adminReportsLoading: 'Cargando informes...',
    adminReportsError: 'No se pudieron cargar los informes:',
    adminNoData: 'No hay registros para mostrar.',
    loanAccessDenied: 'Tu cuenta no tiene acceso al módulo de préstamos. Contacta al administrador.',
    financedPurchaseAccessDenied: 'Tu cuenta no tiene acceso al módulo de compra financiada. Contacta al administrador.',
    adminLoanAccessTitle: 'Acceso a préstamos por cliente',
    adminLoanAccessDescription: 'Habilita o deshabilita el acceso a simulaciones, solicitudes, pagos e historial de préstamos.',
    adminLoanUsersLoading: 'Cargando clientes...',
    adminLoanAccessError: 'No se pudo actualizar el acceso a préstamos:',
    adminLoanAccessEnabled: 'Habilitado',
    adminLoanAccessDisabled: 'Deshabilitado',
    adminEnableLoanAccess: 'Habilitar',
    adminDisableLoanAccess: 'Deshabilitar',
    adminLoanAccessUpdated: 'Acceso a préstamos actualizado.',
    adminFinancedPurchaseAccessTitle: 'Acceso a compra financiada por cliente',
    adminFinancedPurchaseAccessDescription: 'Habilita o deshabilita el acceso al simulador de compra financiada para cada cliente.',
    adminFinancedPurchaseAccessError: 'No se pudo actualizar el acceso a compra financiada:',
    adminFinancedPurchaseAccessUpdated: 'Acceso a compra financiada actualizado.',
    adminLoanInterestButton: 'Intereses de préstamos',
    adminLoanInterestNote: 'Intereses efectivamente registrados en pagos de préstamos.',
    adminLoanInterestTotal: 'Total de intereses recibidos',
    adminWhatsAppNotificationsButton: 'Notificaciones WhatsApp',
    adminWhatsAppNotificationsDescription: 'Historial de recordatorios de cuotas y resultado de entrega.',
    adminWhatsAppRunButton: 'Enviar recordatorios de hoy',
    adminWhatsAppRunSuccess: 'Proceso finalizado: {sent} enviados correctamente y {failed} fallidos.',
    adminWhatsAppRunError: 'No se pudieron enviar los recordatorios:',
    adminWhatsAppSent: 'Enviado',
    adminWhatsAppFailed: 'Fallido',
    adminWhatsAppProcessing: 'En proceso',
    adminWhatsAppDueDate: 'Fecha de vencimiento',
    adminWhatsAppInstallment: 'Cuota',
    adminWhatsAppSentAt: 'Enviado el',
    adminWhatsAppMessageId: 'ID de WhatsApp',
    adminWhatsAppError: 'Error',
    payInstallment: 'Pagar cuota',
    payLoan: 'Pagar préstamo',
    myLoans: 'Mis préstamos',
    loanSimulationTitle: 'Solicita un préstamo',
    loanSimulationDescription: 'Ingresa el valor que necesitas para ver una simulación. Si deseas continuar, después podrás solicitar el préstamo. La tasa fija es del 15%.',
    loanValue: 'Valor del préstamo (COP)',
    loanSimulate: 'Simular',
    loanSimulating: 'Simulando...',
    loanSimulationError: 'No se pudo simular el préstamo:',
    loanPaymentThreshold: 'No puedes solicitar otro préstamo porque tienes un préstamo activo y aún no has pagado el 80% del capital.',
    loanSimulationReady: 'Resultado de la simulación',
    loanRequestButton: 'Solicitar préstamo',
    loanRequesting: 'Registrando solicitud...',
    loanRequestSuccess: 'Solicitud registrada. El préstamo ya está activo.',
    loanRequestError: 'No se pudo registrar la solicitud:',
    loanId: 'ID del préstamo',
    loanInterestValue: 'Valor del interés',
    loanTotalValue: 'Total (capital + interés)',
    loanCapital: 'Capital pendiente',
    loanInterestRate: 'Interés',
    loanPaidInterestTotal: 'Intereses pagados',
    loanPaymentCount: 'Número de pagos',
    loanStatus: 'Estado',
    loanActive: 'Activo',
    loanPaid: 'Pagado',
    loanNoLoans: 'Aún no tienes préstamos registrados.',
    loanLoadError: 'No se pudieron cargar tus préstamos:',
    loanHistory: 'Ver historial',
    loanPaymentTitle: 'Pagar préstamo',
    loanPaymentDescription: 'Elige un préstamo y registra el interés del periodo más el abono que desees hacer al capital. Debe pasar al menos un mes entre pagos.',
    loanPaymentAmount: 'Valor total del pago (COP)',
    loanCurrentInterest: 'Interés de este periodo',
    loanPaymentSubmit: 'Registrar pago',
    loanPaymentSaving: 'Registrando...',
    loanPaymentSuccess: 'Pago registrado correctamente.',
    loanPaymentDisclaimer: 'Este formulario registra un pago ya recibido; no procesa cobros.',
    loanPaymentRangeInvalid: 'Ingresa un pago igual o mayor al interés del periodo y no superior al interés más el capital pendiente.',
    loanAmountInvalid: 'Ingresa un valor entero mayor que cero.',
    loanPaymentNoLoans: 'No tienes préstamos activos para pagar.',
    loanHistoryTitle: 'Historial de pagos',
    loanNoPayments: 'Este préstamo todavía no tiene pagos registrados.',
    loanPrincipalContribution: 'Abono estimado a capital',
    loanPaymentNumber: 'Pago',
    loanPaymentDate: 'Fecha',
    loanPaymentPaidInterest: 'Interés pagado',
    loanPrincipalPaid: 'Abono a capital',
    loanBalanceAfterPayment: 'Capital restante',
    loanSignIn: 'Inicia sesión para consultar y gestionar tus préstamos.',
    viewCredits: 'Ver créditos',
    viewCertificates: 'Ver certificados',
    certificatesTitle: 'Consulta y descarga tus certificados',
    certificateGeneral: 'Certificado de paz y salvo general',
    certificateCredit: 'Certificado paz y salvo de crédito',
    certificateDebt: 'Certificado de deuda',
    certificatesBack: 'Volver al inicio',
    certificateUnavailable: 'La generación y descarga de certificados aún no está configurada.',
    certificateUnavailableTitle: 'Tu certificado de paz y salvo no está disponible',
    certificateUnavailableMessage: 'Debes realizar el pago total de tus créditos para poder generarlo.',
    certificateNoClosedTitle: 'Aún no tienes créditos cerrados',
    certificateNoClosedMessage: 'Cuando tengas un crédito totalmente pagado, aparecerá aquí para generar su certificado de paz y salvo.',
    certificateNoActiveTitle: 'No tienes créditos activos',
    certificateNoActiveMessage: 'No puedes generar un certificado de deuda porque actualmente no registras créditos activos.',
    certificateSelectCredit: 'Selecciona el crédito totalmente pagado',
    certificateGenerate: 'Generar certificado',
    certificatePurchaseId: 'Crédito',
    certificatePurchaseDate: 'Fecha de compra',
    certificateCreditAmount: 'Valor del crédito',
    certificateCreditInterest: 'Intereses',
    certificateCreditTotal: 'Total pagado',
    certificateCreditStatement: 'Fenth S.A.S certifica que el crédito indicado fue pagado en su totalidad y no registra saldo pendiente a la fecha de expedición.',
    certificateOutstandingBalance: 'Saldo pendiente de pago',
    certificatePendingInstallments: 'Cuotas pendientes',
    certificateTotalDebt: 'Deuda total pendiente',
    certificateDebtStatement: 'Fenth S.A.S expide el presente estado de deuda con el detalle de los créditos activos y sus saldos pendientes a la fecha de expedición.',
    certificateDebtBalanceError: 'No se pudo calcular el saldo de todos los créditos activos. Verifica los planes de pago antes de continuar.',
    certificateChecking: 'Validando tus créditos...',
    certificateValidationError: 'No se pudo validar si tienes créditos activos:',
    certificateProfileIncomplete: 'Completa tu nombre y número de identificación en tu perfil para generar el certificado.',
    certificatePreviewTitle: 'Certificado de paz y salvo general',
    certificateHolder: 'Titular',
    certificateIdentification: 'Identificación',
    certificateIssueDate: 'Fecha de expedición',
    certificateStatement: 'Fenth S.A.S certifica que la persona identificada en este documento no registra créditos activos en nuestros registros a la fecha de expedición.',
    certificateIssuedAtRequest: 'Se expide a solicitud del titular para los fines que estime pertinentes.',
    certificateElectronicNote: 'Documento generado electrónicamente por Fenth S.A.S.',
    certificateDownload: 'Descargar PDF',
    certificateClose: 'Cerrar',
    certificateDownloadError: 'No se pudo generar el PDF:',
    certificateLogoError: 'No se pudo cargar el logo del certificado.',
    financedPurchaseMessage: 'En Fenth si lo quieres te lo hacemos realidad',
    financedPurchaseEyebrow: 'Hazlo realidad con Fenth',
    financedPurchaseHeadline: '¿Lo viste y lo quieres?',
    financedPurchaseSubheadline: 'Nosotros lo hacemos realidad.',
    financedPurchaseDescription: 'Tú eliges el producto, nosotros ponemos el dinero. Paga en cuotas cómodas, fácil y rápido.',
    financedPurchaseCta: 'SIMULAR MI CRÉDITO',
    financedPurchaseProducts: ['Celular', 'Moto', 'Hogar', 'Joyas', 'Viajes'],
    financedPurchaseImageAlt: 'Joven sonriente imaginando nuevas posibilidades',
    creditFormTitle: 'Solicita tu simulación',
    creditFormDescription: 'Ingresa el valor aproximado y el número de cuotas para ver una simulación.',
    creditValue: 'Valor aproximado del producto (COP)',
    creditInstallments: 'Número de cuotas',
    creditSimulate: 'Simular',
    creditRate: 'Tasa fija mensual',
    creditPaymentPlan: 'Plan de pagos',
    creditMonth: 'Mes',
    creditPayment: 'Cuota',
    creditInterest: 'Interés',
    creditPrincipal: 'Abono a capital',
    creditBalance: 'Saldo',
    creditMonthlyPayment: 'Cuota mensual estimada',
    creditTotalPayable: 'Total a pagar',
    creditTotalInterest: 'Intereses estimados',
    creditPlanNote: 'Simulación referencial con cuota fija al 2,1% mensual. No incluye cargos adicionales ni seguros.',
    creditRequest: 'Solicitar',
    creditProfileChecking: 'Validando tus datos...',
    creditProfileIncomplete: 'Primero actualiza tu información personal desde Mi cuenta > Actualizar datos. Debes completar tipo de documento, cédula, dirección, teléfono, departamento y ciudad.',
    creditProfileValidationError: 'No se pudieron validar tus datos personales:',
    creditProfileTitle: 'Crea tu perfil para continuar',
    creditProfileDescription: 'Completa tu registro de Fenth. Cuando el perfil esté creado podrás adjuntar la cédula en PDF.',
    creditProfileCreate: 'Crear perfil',
    creditDocumentTitle: 'Adjunta tu cédula en PDF',
    creditDocumentDescription: 'Selecciona el archivo PDF de tu cédula para continuar con la solicitud.',
    creditDocumentPrivacy: 'El PDF se cargará al almacenamiento privado y quedará asociado a tu compra y plan de pagos.',
    creditChoosePdf: 'Seleccionar cédula en PDF',
    creditPdfSelected: 'Cédula guardada',
    creditPdfOnly: 'Selecciona un archivo PDF válido.',
    creditUploading: 'Subiendo PDF y guardando solicitud...',
    creditUploadSuccess: 'La solicitud se guardó y los documentos se enviaron a firma secuencial. El crédito quedará pendiente de firma hasta que firmen el cliente y Fenth.',
    creditSigningRetry: 'Verificar / reintentar firma',
    creditSigningComplete: 'DocuSign confirma que las firmas están completas. El crédito se actualizó y los documentos firmados se guardaron.',
    creditSigningStillPending: 'DocuSign aún muestra el sobre en proceso de firma.',
    creditSigningCheckError: 'No se pudo verificar automáticamente la firma:',
    creditSigningDeclined: 'DocuSign informa que el sobre fue rechazado. Revisa la solicitud antes de volver a enviarla.',
    creditSigningVoided: 'DocuSign informa que el sobre fue anulado. Puedes volver a intentar el envío.',
    creditSigningPendingList: 'Tienes solicitudes pendientes de firma:',
    creditSigningError: 'La compra se guardó, pero no se pudo iniciar la firma:',
    creditSessionExpired: 'La sesión expiró. Vuelve a iniciar sesión.',
    creditUploadError: 'No se pudo guardar la solicitud:',
    docusignTitle: 'Firma digital de créditos',
    docusignDescription: 'Conecta la cuenta demo de DocuSign para enviar los documentos de crédito a firma.',
    docusignConnect: 'Conectar DocuSign',
    docusignConnecting: 'Conectando…',
    docusignConnected: 'DocuSign está conectado en este servidor.',
    docusignDisconnected: 'DocuSign no está conectado.',
    docusignConnectionSuccess: 'Cuenta de DocuSign conectada correctamente.',
    docusignConnectionError: 'No se pudo conectar DocuSign:',
    creditSigningPending: 'Pendiente de firma',
    creditsTitle: 'Mis créditos',
    creditsActiveTab: 'Activos',
    creditsHistoryTab: 'Historial',
    creditsOutstandingTotal: 'Total pendiente por pagar',
    creditsActiveEmpty: 'No tienes créditos activos.',
    creditsHistoryEmpty: 'Aún no tienes créditos cerrados en tu historial.',
    creditClosedStatus: 'Cerrado',
    creditsEmptyTitle: 'Aún no tienes compras registradas',
    creditsEmptyDescription: 'Cuando realices una compra financiada, aparecerá aquí.',
    creditsLoading: 'Cargando tus compras...',
    creditsLoadError: 'No se pudieron cargar tus compras:',
    creditsPlanLoadError: 'No se pudo cargar el plan de pagos:',
    creditsPlanEmpty: 'Esta compra todavía no tiene cuotas registradas.',
    paymentPageTitle: 'Selecciona el crédito que deseas pagar',
    paymentPageBack: 'Volver al inicio',
    paymentSelectAll: 'Selecciona todos los créditos',
    paymentSelectCredit: 'Seleccionar crédito',
    paymentCreditStatus: 'Estado del crédito:',
    paymentMinimumValue: 'Valor mínimo:',
    paymentSelectedInstallments: 'Cuotas seleccionadas:',
    paymentViewInstallments: 'Ver cuotas',
    paymentSelectInstallment: 'Seleccionar cuota',
    paymentInstallmentCount: 'Cuotas pendientes',
    paymentChooseAmount: '¿Qué valor quieres pagar?',
    paymentMinimum: 'Pago mínimo',
    paymentTotal: 'Pago total',
    paymentSelectedAmount: 'Cuotas seleccionadas',
    paymentDebtContribution: 'Abona a tu deuda',
    paymentContinue: 'Continuar',
    paymentNoCredits: 'No tienes créditos activos con cuotas pendientes.',
    paymentLoading: 'Cargando tus cuotas...',
    paymentLoadError: 'No se pudieron cargar las cuotas:',
    paymentSelectionRequired: 'Selecciona al menos un crédito para continuar.',
    paymentAmountInvalid: 'Ingresa un valor mayor que cero y no superior al saldo pendiente.',
    paymentGatewayUnavailable: 'La pasarela de pago aún no está configurada. Puedes consultar el valor y la fecha de tus cuotas, pero no se realizará ningún cobro.',
    purchaseId: 'ID de compra',
    purchaseValue: 'Valor de compra',
    nextPaymentAmount: 'Valor próxima cuota',
    nextPaymentDate: 'Fecha próxima cuota',
    purchaseStatus: 'Estado',
    creditUpToDate: 'Al día',
    creditInArrears: 'En mora',
    purchaseActions: 'Acciones',
    viewPaymentPlan: 'Ver plan de pagos',
    paymentPlanForPurchase: 'Plan de pagos de la compra',
    installmentNumber: 'Cuota',
    installmentDueDate: 'Fecha de pago',
    installmentAmount: 'Valor de cuota',
    installmentInterest: 'Interés',
    installmentPrincipal: 'Abono a capital',
    installmentBalance: 'Saldo',
    accountMenuTitle: 'Mi cuenta',
    updateDataTitle: 'Actualizar datos',
    updateDataDescription: 'Edita y guarda los datos asociados a tu perfil.',
    departmentLabel: 'Departamento',
    cityLabel: 'Ciudad',
    selectDepartment: 'Selecciona un departamento',
    selectCity: 'Selecciona una ciudad',
    locationsLoading: 'Cargando departamentos y ciudades...',
    locationsLoadError: 'No se pudieron cargar los departamentos o ciudades:',
    departmentUnavailable: 'El departamento seleccionado no está disponible.',
    profileSave: 'Guardar datos',
    profileSaving: 'Guardando...',
    profileLoading: 'Cargando datos...',
    profileSaveSuccess: 'Datos actualizados correctamente.',
    profileSaveError: 'No se pudieron guardar los datos:',
    profileLoadError: 'No se pudieron cargar los datos:',
    profilePhoneLabel: 'Celular',
    whatsappReminderConsent: 'Acepto recibir recordatorios de pago de cuotas por WhatsApp en este número.',
    addressLabel: 'Dirección',
    idTypeLabel: 'Tipo de identificación',
    idNumberLabel: 'Número de identificación',
    profileDataUnavailable: 'Sin registrar',
    close: 'Cerrar',
    headerTitle: 'Fenth AXM — Cambio de Divisas',
    account: 'Cuenta',
    welcome: 'Bienvenido',
    signIn: 'Iniciar sesión',
    signUp: 'Registrarse',
    fullName: 'Nombre completo',
    mobilePhone: 'Número de celular',
    password: 'Contraseña',
    showPassword: 'Mostrar contraseña',
    hidePassword: 'Ocultar contraseña',
    noAccount: '¿No tienes cuenta? Regístrate',
    hasAccount: '¿Ya tienes cuenta? Inicia sesión',
    signOut: 'Cerrar sesión',
    accountReady: 'Sesión iniciada correctamente.',
    registrationReady: 'Cuenta creada correctamente.',
    registrationNeedsConfirmation: 'Supabase creó la cuenta, pero no habilitó una sesión. No vuelvas a registrarte con este correo. Comprueba en el mismo proyecto que Confirm email esté desactivado; después inicia sesión desde la opción “¿Ya tienes cuenta?”.',
    registrationProfileInvalid: 'Completa los datos personales, selecciona departamento y ciudad, e ingresa una cédula numérica y un teléfono válido.',
    registrationProfileSaveError: 'La cuenta se creó, pero no se pudieron guardar los datos del cliente:',
    registrationProfileFinalizeError: 'Los datos del cliente se guardaron, pero no se pudo finalizar el registro. Contacta soporte antes de modificar tus datos personales.',
    supabaseConfigMissing: 'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env para habilitar el acceso.',
    updateRates: 'Actualizar tasas',
    source: 'Fuente: exchangerate.host · Última actualización:',
    converterTitle: 'Convertidor',
    amountLabel: 'Cantidad',
    fromLabel: 'Desde',
    toLabel: 'Hacia',
    allCurrencies: 'Todas las monedas y su valor en COP',
    filterByCurrency: 'Filtrar por código (ej: USD)',
    orderBtn: 'Orden:',
    currencyHeader: 'Moneda',
    copValueHeader: '1 unidad = COP',
    rateHeader: 'Tasa (base)',
    quickSearch: 'Buscador rápido',
    allCurrenciesBtn: 'Todas las monedas',
    loading: 'Cargando...',
    aboutTitle: 'Nosotros',
    whoWeAre: 'Quiénes somos',
    whoWeAreText: 'Somos una empresa familiar, empezando en el mercado cambiario legalmente autorizados para esta actividad según la resolución No. 1659 del 12 de Septiembre de 2017 emitida por la DIAN. Nuestra compañía se basa en la transparencia y seriedad de nuestras operaciones y el excelente servicio que ofrecemos.',
    mission: 'Misión',
    missionText: 'Fenth AXM es una empresa enfocada en prestar el mejor servicio de compra y venta de moneda extranjera. Nos esforzamos por brindar una atención personalizada a todos nuestros clientes, buscando superar sus expectativas y mantener una relación comercial a largo plazo.',
    vision: 'Visión',
    visionText: 'Ser una empresa líder del mercado cambiario a nivel del Quindio, manteniendo tasas competitivas y servicios que respondan a los intereses del mercado. Continuaremos basando nuestras operaciones en el cumplimiento de los deberes legales y generando confianza y seguridad en nuestros clientes.',
    contactTitle: 'Contáctenos',
    contactForm: 'Formulario de Contacto',
    nameLabel: 'Nombre',
    emailLabel: 'Correo',
    subjectLabel: 'Asunto',
    messageLabel: 'Mensaje',
    sendBtn: 'Enviar',
    businessHours: 'Horarios de Atención',
    weekdaysHours: 'Lunes a viernes: 8:00 AM - 8:00 PM',
    weekendHours: 'Sábados, domingos y festivos: 8:00 AM - 5:00 PM',
    communicate: 'Comunícate',
    phone: '3234590362',
    successMessage: 'Mensaje enviado correctamente. Nos contactaremos pronto.',
    errorMessage: 'Error al enviar el mensaje. Por favor intenta de nuevo.',
    footerSocial: 'Síguenos en Instagram, WhatsApp y TikTok',
  },
  en: {
    navHome: 'Home',
    navServices: 'Services',
    serviceCurrencies: 'Currency exchange',
    serviceLoans: 'Loans',
    serviceFinancedPurchase: 'Financed purchase',
    navAbout: 'About Us',
    navContact: 'Contact Us',
    langToggle: 'ES',
    homeWelcome: 'Welcome to Fenth',
    homeHello: 'Hello,',
    activeCreditsTotal: 'My total active credits',
    homeSummary: 'Summary',
    homeTotal: 'Total',
    activeCreditsLoading: 'Loading...',
    activeCreditsError: 'The total credits could not be loaded:',
    homeActionQuestion: 'What would you like to do?',
    roleLoading: 'Checking your account role...',
    roleLoadError: 'Your role could not be verified; the standard view is shown for safety.',
    roleProfileMissing: 'No profile was found for this email in profiles.',
    roleValueMissing: 'The profile exists, but profiles.role has no value.',
    adminActiveCredits: 'Users’ active credits',
    adminClosedCredits: 'Closed credits',
    adminActiveCreditsButton: 'View users’ active credits',
    adminClosedCreditsButton: 'View cancelled credit history',
    adminOverdueButton: 'View overdue users report',
    adminInterestButton: 'View earnings report',
    adminRemainingBalance: 'Outstanding balance',
    adminPendingInstallments: 'Pending installments',
    adminNextInstallmentDate: 'Next installment date',
    adminConfirmPaymentButton: 'Confirm full payment',
    adminConfirmPaymentPrompt: 'Confirm that you received the full payment for installment {installment} of purchase {purchase}? This action does not charge the customer.',
    adminPaymentConfirmed: 'Installment {installment} of purchase {purchase} marked as Paid.',
    adminPaymentError: 'The payment could not be confirmed:',
    adminPaymentSaving: 'Saving...',
    adminNoPendingInstallment: 'No pending installment',
    adminInterestTotal: 'Interest',
    adminTotalWithInterest: 'Total with interest',
    adminOverdueBalance: 'Overdue balance',
    adminDaysOverdue: 'Days overdue',
    adminMonth: 'Month',
    adminScheduledInterestNote: 'Interest scheduled by installment due date; this does not represent payments received.',
    adminReportsLoading: 'Loading reports...',
    adminReportsError: 'The reports could not be loaded:',
    adminNoData: 'There are no records to display.',
    loanAccessDenied: 'Your account does not have access to the loans module. Contact the administrator.',
    financedPurchaseAccessDenied: 'Your account does not have access to financed purchases. Contact the administrator.',
    adminLoanAccessTitle: 'Loan access by customer',
    adminLoanAccessDescription: 'Enable or disable access to loan simulations, requests, payments, and history.',
    adminLoanUsersLoading: 'Loading customers...',
    adminLoanAccessError: 'Loan access could not be updated:',
    adminLoanAccessEnabled: 'Enabled',
    adminLoanAccessDisabled: 'Disabled',
    adminEnableLoanAccess: 'Enable',
    adminDisableLoanAccess: 'Disable',
    adminLoanAccessUpdated: 'Loan access updated.',
    adminFinancedPurchaseAccessTitle: 'Financed purchase access by customer',
    adminFinancedPurchaseAccessDescription: 'Enable or disable access to the financed purchase simulator for each customer.',
    adminFinancedPurchaseAccessError: 'Financed purchase access could not be updated:',
    adminFinancedPurchaseAccessUpdated: 'Financed purchase access updated.',
    adminLoanInterestButton: 'Loan interest',
    adminLoanInterestNote: 'Interest actually recorded from loan payments.',
    adminLoanInterestTotal: 'Total interest received',
    adminWhatsAppNotificationsButton: 'WhatsApp notifications',
    adminWhatsAppNotificationsDescription: 'Installment reminder history and delivery results.',
    adminWhatsAppRunButton: 'Send today’s reminders',
    adminWhatsAppRunSuccess: 'Process complete: {sent} sent successfully and {failed} failed.',
    adminWhatsAppRunError: 'The reminders could not be sent:',
    adminWhatsAppSent: 'Sent',
    adminWhatsAppFailed: 'Failed',
    adminWhatsAppProcessing: 'Processing',
    adminWhatsAppDueDate: 'Due date',
    adminWhatsAppInstallment: 'Installment',
    adminWhatsAppSentAt: 'Sent at',
    adminWhatsAppMessageId: 'WhatsApp ID',
    adminWhatsAppError: 'Error',
    payInstallment: 'Pay installment',
    payLoan: 'Pay loan',
    myLoans: 'My loans',
    loanSimulationTitle: 'Request a loan',
    loanSimulationDescription: 'Enter the amount you need to see a simulation. If you want to continue, you can request the loan afterward. The fixed rate is 15%.',
    loanValue: 'Loan amount (COP)',
    loanSimulate: 'Simulate',
    loanSimulating: 'Simulating...',
    loanSimulationError: 'The loan could not be simulated:',
    loanPaymentThreshold: 'You cannot request another loan because you have an active loan and have not yet paid 80% of its principal.',
    loanSimulationReady: 'Simulation result',
    loanRequestButton: 'Request loan',
    loanRequesting: 'Submitting request...',
    loanRequestSuccess: 'Request submitted. The loan is now active.',
    loanRequestError: 'The request could not be submitted:',
    loanId: 'Loan ID',
    loanInterestValue: 'Interest amount',
    loanTotalValue: 'Total (principal + interest)',
    loanCapital: 'Outstanding principal',
    loanInterestRate: 'Interest',
    loanPaidInterestTotal: 'Interest paid',
    loanPaymentCount: 'Number of payments',
    loanStatus: 'Status',
    loanActive: 'Active',
    loanPaid: 'Paid',
    loanNoLoans: 'You do not have any registered loans yet.',
    loanLoadError: 'Your loans could not be loaded:',
    loanHistory: 'View history',
    loanPaymentTitle: 'Pay loan',
    loanPaymentDescription: 'Choose a loan and register the current period interest plus any principal payment you want to make. At least one month must pass between payments.',
    loanPaymentAmount: 'Total payment amount (COP)',
    loanCurrentInterest: 'Interest for this period',
    loanPaymentSubmit: 'Register payment',
    loanPaymentSaving: 'Registering...',
    loanPaymentSuccess: 'Payment registered successfully.',
    loanPaymentDisclaimer: 'This form records a payment already received; it does not process charges.',
    loanPaymentRangeInvalid: 'Enter a payment at least equal to the period interest and no greater than interest plus outstanding principal.',
    loanAmountInvalid: 'Enter a whole amount greater than zero.',
    loanPaymentNoLoans: 'You have no active loans to pay.',
    loanHistoryTitle: 'Payment history',
    loanNoPayments: 'There are no payments recorded for this loan yet.',
    loanPrincipalContribution: 'Estimated principal payment',
    loanPaymentNumber: 'Payment',
    loanPaymentDate: 'Date',
    loanPaymentPaidInterest: 'Interest paid',
    loanPrincipalPaid: 'Principal payment',
    loanBalanceAfterPayment: 'Remaining principal',
    loanSignIn: 'Sign in to view and manage your loans.',
    viewCredits: 'View credits',
    viewCertificates: 'View certificates',
    certificatesTitle: 'View and download your certificates',
    certificateGeneral: 'General clearance certificate',
    certificateCredit: 'Credit clearance certificate',
    certificateDebt: 'Debt certificate',
    certificatesBack: 'Back to home',
    certificateUnavailable: 'Certificate generation and downloads are not configured yet.',
    certificateUnavailableTitle: 'Your clearance certificate is not available',
    certificateUnavailableMessage: 'You must pay off all your credits before generating it.',
    certificateNoClosedTitle: 'You do not have any closed credits yet',
    certificateNoClosedMessage: 'Once a credit is fully paid, it will appear here so you can generate its clearance certificate.',
    certificateNoActiveTitle: 'You have no active credits',
    certificateNoActiveMessage: 'A debt certificate cannot be generated because there are currently no active credits on your account.',
    certificateSelectCredit: 'Select a fully paid credit',
    certificateGenerate: 'Generate certificate',
    certificatePurchaseId: 'Credit',
    certificatePurchaseDate: 'Purchase date',
    certificateCreditAmount: 'Credit amount',
    certificateCreditInterest: 'Interest',
    certificateCreditTotal: 'Total paid',
    certificateCreditStatement: 'Fenth S.A.S certifies that the credit listed has been paid in full and has no outstanding balance as of the issue date.',
    certificateOutstandingBalance: 'Outstanding balance',
    certificatePendingInstallments: 'Pending installments',
    certificateTotalDebt: 'Total outstanding debt',
    certificateDebtStatement: 'Fenth S.A.S issues this statement of debt with the details of active credits and their outstanding balances as of the issue date.',
    certificateDebtBalanceError: 'The outstanding balances for all active credits could not be calculated. Verify the payment plans before continuing.',
    certificateChecking: 'Checking your credits...',
    certificateValidationError: 'We could not verify whether you have active credits:',
    certificateProfileIncomplete: 'Complete your name and identification number in your profile to generate the certificate.',
    certificatePreviewTitle: 'General clearance certificate',
    certificateHolder: 'Holder',
    certificateIdentification: 'Identification',
    certificateIssueDate: 'Issue date',
    certificateStatement: 'Fenth S.A.S certifies that the person identified in this document has no active credits in our records as of the issue date.',
    certificateIssuedAtRequest: 'Issued at the holder’s request for any appropriate purpose.',
    certificateElectronicNote: 'Document generated electronically by Fenth S.A.S.',
    certificateDownload: 'Download PDF',
    certificateClose: 'Close',
    certificateDownloadError: 'The PDF could not be generated:',
    certificateLogoError: 'The certificate logo could not be loaded.',
    financedPurchaseMessage: 'At Fenth, if you want it, we make it happen',
    financedPurchaseEyebrow: 'Make it happen with Fenth',
    financedPurchaseHeadline: 'Saw it and want it?',
    financedPurchaseSubheadline: 'We can make it happen.',
    financedPurchaseDescription: 'You choose the product, we provide the funds. Pay in comfortable installments, easily and quickly.',
    financedPurchaseCta: 'SIMULATE MY CREDIT',
    financedPurchaseProducts: ['Phone', 'Motorcycle', 'Home', 'Jewelry', 'Travel'],
    financedPurchaseImageAlt: 'A smiling young woman imagining new possibilities',
    creditFormTitle: 'Request your simulation',
    creditFormDescription: 'Enter the approximate value and number of installments to see a simulation.',
    creditValue: 'Approximate product value (COP)',
    creditInstallments: 'Number of installments',
    creditSimulate: 'Simulate',
    creditRate: 'Fixed monthly rate',
    creditPaymentPlan: 'Payment plan',
    creditMonth: 'Month',
    creditPayment: 'Payment',
    creditInterest: 'Interest',
    creditPrincipal: 'Principal',
    creditBalance: 'Balance',
    creditMonthlyPayment: 'Estimated monthly payment',
    creditTotalPayable: 'Total payable',
    creditTotalInterest: 'Estimated interest',
    creditPlanNote: 'Illustrative fixed-payment simulation at 2.1% monthly. Excludes additional charges and insurance.',
    creditRequest: 'Request',
    creditProfileChecking: 'Checking your details...',
    creditProfileIncomplete: 'First update your personal information in My account > Update details. Identification type, ID number, address, phone, department, and city must be complete.',
    creditProfileValidationError: 'Your personal details could not be verified:',
    creditProfileTitle: 'Create your profile to continue',
    creditProfileDescription: 'Complete your Fenth registration. Once your profile is created, you can attach your ID as a PDF.',
    creditProfileCreate: 'Create profile',
    creditDocumentTitle: 'Attach your ID as a PDF',
    creditDocumentDescription: 'Select a PDF copy of your ID to continue with the request.',
    creditDocumentPrivacy: 'The PDF will be uploaded to private storage and linked to your purchase and payment plan.',
    creditChoosePdf: 'Select ID PDF',
    creditPdfSelected: 'ID document saved',
    creditPdfOnly: 'Select a valid PDF file.',
    creditUploading: 'Uploading PDF and saving request...',
    creditUploadSuccess: 'The request was saved and the documents were sent for sequential signing. The credit will remain pending signature until the customer and Fenth have signed.',
    creditSigningRetry: 'Check / retry signature',
    creditSigningComplete: 'DocuSign confirms all signatures are complete. The credit was updated and signed documents were saved.',
    creditSigningStillPending: 'DocuSign still shows the envelope as awaiting signatures.',
    creditSigningCheckError: 'Could not automatically verify the signature:',
    creditSigningDeclined: 'DocuSign reports that the envelope was declined. Review the request before sending it again.',
    creditSigningVoided: 'DocuSign reports that the envelope was voided. You can try sending it again.',
    creditSigningPendingList: 'You have requests pending signature:',
    creditSigningError: 'The purchase was saved, but signature could not be started:',
    creditSessionExpired: 'Your session expired. Sign in again.',
    creditUploadError: 'The request could not be saved:',
    docusignTitle: 'Digital credit signature',
    docusignDescription: 'Connect the DocuSign demo account to send credit documents for signature.',
    docusignConnect: 'Connect DocuSign',
    docusignConnecting: 'Connecting…',
    docusignConnected: 'DocuSign is connected on this server.',
    docusignDisconnected: 'DocuSign is not connected.',
    docusignConnectionSuccess: 'DocuSign account connected successfully.',
    docusignConnectionError: 'Could not connect DocuSign:',
    creditSigningPending: 'Pending signature',
    creditsTitle: 'My credits',
    creditsActiveTab: 'Active',
    creditsHistoryTab: 'History',
    creditsOutstandingTotal: 'Total outstanding',
    creditsActiveEmpty: 'You do not have any active credits.',
    creditsHistoryEmpty: 'There are no closed credits in your history yet.',
    creditClosedStatus: 'Closed',
    creditsEmptyTitle: 'You have no purchases yet',
    creditsEmptyDescription: 'Your financed purchases will appear here.',
    creditsLoading: 'Loading your purchases...',
    creditsLoadError: 'Your purchases could not be loaded:',
    creditsPlanLoadError: 'The payment plan could not be loaded:',
    creditsPlanEmpty: 'This purchase does not have any installments yet.',
    paymentPageTitle: 'Select the credit you want to pay',
    paymentPageBack: 'Back to home',
    paymentSelectAll: 'Select all credits',
    paymentSelectCredit: 'Select credit',
    paymentCreditStatus: 'Credit status:',
    paymentMinimumValue: 'Minimum due:',
    paymentSelectedInstallments: 'Selected installments:',
    paymentViewInstallments: 'View installments',
    paymentSelectInstallment: 'Select installment',
    paymentInstallmentCount: 'Pending installments',
    paymentChooseAmount: 'How much would you like to pay?',
    paymentMinimum: 'Minimum payment',
    paymentTotal: 'Full payment',
    paymentSelectedAmount: 'Selected installments',
    paymentDebtContribution: 'Pay toward your balance',
    paymentContinue: 'Continue',
    paymentNoCredits: 'You have no active credits with pending installments.',
    paymentLoading: 'Loading your installments...',
    paymentLoadError: 'Your installments could not be loaded:',
    paymentSelectionRequired: 'Select at least one credit to continue.',
    paymentAmountInvalid: 'Enter an amount greater than zero and no more than the outstanding balance.',
    paymentGatewayUnavailable: 'The payment gateway is not configured yet. You can review installment amounts and dates, but no payment will be charged.',
    purchaseId: 'Purchase ID',
    purchaseValue: 'Purchase value',
    nextPaymentAmount: 'Next installment amount',
    nextPaymentDate: 'Next payment date',
    purchaseStatus: 'Status',
    creditUpToDate: 'Up to date',
    creditInArrears: 'Past due',
    purchaseActions: 'Actions',
    viewPaymentPlan: 'View payment plan',
    paymentPlanForPurchase: 'Payment plan for purchase',
    installmentNumber: 'Installment',
    installmentDueDate: 'Due date',
    installmentAmount: 'Installment amount',
    installmentInterest: 'Interest',
    installmentPrincipal: 'Principal',
    installmentBalance: 'Balance',
    accountMenuTitle: 'My account',
    updateDataTitle: 'Update details',
    updateDataDescription: 'Edit and save the details associated with your profile.',
    departmentLabel: 'Department',
    cityLabel: 'City',
    selectDepartment: 'Select a department',
    selectCity: 'Select a city',
    locationsLoading: 'Loading departments and cities...',
    locationsLoadError: 'Could not load departments or cities:',
    departmentUnavailable: 'The selected department is not available.',
    profileSave: 'Save details',
    profileSaving: 'Saving...',
    profileLoading: 'Loading details...',
    profileSaveSuccess: 'Details updated successfully.',
    profileSaveError: 'The details could not be saved:',
    profileLoadError: 'The details could not be loaded:',
    profilePhoneLabel: 'Mobile phone',
    whatsappReminderConsent: 'I agree to receive installment payment reminders by WhatsApp at this number.',
    addressLabel: 'Address',
    idTypeLabel: 'Identification type',
    idNumberLabel: 'Identification number',
    profileDataUnavailable: 'Not provided',
    close: 'Close',
    headerTitle: 'Fenth AXM — Currency Exchange',
    account: 'Account',
    welcome: 'Welcome',
    signIn: 'Sign in',
    signUp: 'Create account',
    fullName: 'Full name',
    mobilePhone: 'Mobile phone number',
    password: 'Password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    noAccount: "Don't have an account? Sign up",
    hasAccount: 'Already have an account? Sign in',
    signOut: 'Sign out',
    accountReady: 'You are signed in.',
    registrationReady: 'Account created successfully.',
    registrationNeedsConfirmation: 'Supabase created the account but did not issue a session. Do not register this email again. Verify Confirm email is disabled in the same project, then use “Already have an account?” to sign in.',
    registrationProfileInvalid: 'Complete your personal details, select a department and city, and enter a numeric ID number and valid phone number.',
    registrationProfileSaveError: 'The account was created, but customer details could not be saved:',
    registrationProfileFinalizeError: 'Customer details were saved, but registration could not be finalized. Contact support before changing your personal details.',
    supabaseConfigMissing: 'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the .env file to enable account access.',
    updateRates: 'Update rates',
    source: 'Source: Banco de la República · Last updated:',
    converterTitle: 'Converter',
    amountLabel: 'Amount',
    fromLabel: 'From',
    toLabel: 'To',
    allCurrencies: 'All currencies and their value in COP',
    filterByCurrency: 'Filter by code (e.g.: USD)',
    orderBtn: 'Order:',
    currencyHeader: 'Currency',
    copValueHeader: '1 unit = COP',
    rateHeader: 'Rate (base)',
    quickSearch: 'Quick search',
    allCurrenciesBtn: 'All currencies',
    loading: 'Loading...',
    aboutTitle: 'About Us',
    whoWeAre: 'Who We Are',
    whoWeAreText: 'We are a family company, legally authorized to operate in the foreign exchange market according to Resolution No. 1659 of September 12, 2017, issued by the DIAN (Colombian Tax and Customs Authority). Our company is built on the transparency and integrity of our operations and the excellent service we provide.',
    mission: 'Mission',
    missionText: 'Fenth AXM is a company focused on providing the best foreign currency exchange service. We strive to offer personalized attention to all our clients, seeking to exceed their expectations and maintain a long-term business relationship.',
    vision: 'Vision',
    visionText: 'To be a leading company in the foreign exchange market in the Quindio region, maintaining competitive rates and services that respond to market interests. We will continue to base our operations on compliance with legal duties and generating trust and security in our customers.',
    contactTitle: 'Contact Us',
    contactForm: 'Contact Form',
    nameLabel: 'Name',
    emailLabel: 'Email',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    sendBtn: 'Send',
    businessHours: 'Business Hours',
    weekdaysHours: 'Monday to Friday: 8:00 AM - 8:00 PM',
    weekendHours: 'Saturdays, Sundays, and holidays: 8:00 AM - 5:00 PM',
    communicate: 'Contact',
    phone: '3234590362',
    successMessage: 'Message sent successfully. We will contact you soon.',
    errorMessage: 'Error sending message. Please try again.',
    footerSocial: 'Follow us on Instagram, WhatsApp and TikTok',
  }
}

function SocialFooter({ lang }) {
  const t = translations[lang]

  return (
    <footer className="max-w-5xl mx-auto mt-8 px-4">
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-gray-600">
        <a href="https://www.instagram.com/fenth_axm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-pink-600 transition">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
          </svg>
          <span>@fenth_axm</span>
        </a>
        <span className="hidden sm:inline">·</span>
        <a href="https://wa.me/573234590362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-green-600 transition">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M12.04 2A10 10 0 0 0 2.16 13.2L2 22l8.9-2.34a10 10 0 1 0 1.14-17.66Zm0 18.2a8.2 8.2 0 0 1-4.18-1.16l-.3-.18-5.27 1.39 1.4-5.13-.2-.28a8.2 8.2 0 1 1 8.55 5.36Zm4.57-6.17c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8 1-.15.17-.3.19-.56.06-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.11-.11.25-.28.37-.42.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48a.92.92 0 0 0-.68.32 2.86 2.86 0 0 0-.9 2.16c0 1.27.92 2.5 1.05 2.67.13.17 1.81 2.77 4.39 3.88.61.26 1.09.42 1.46.54.61.19 1.17.16 1.61.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.22-.16-.48-.29Z" />
          </svg>
          <span>+57 323 459 0362</span>
        </a>
        <span className="hidden sm:inline">·</span>
        <a href="https://www.tiktok.com/@fenth_axm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-slate-800 transition">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M14.5 2h3.4a5.1 5.1 0 0 0 5.1 5.1v3.4a8.5 8.5 0 0 1-5.1-1.6v7.2a6.2 6.2 0 1 1-6.2-6.2c.3 0 .6 0 .9.1v3.4a2.8 2.8 0 1 0 2.8 2.8V2Z" />
          </svg>
          <span>@fenth_axm</span>
        </a>
      </div>
      <p className="mt-3 text-center text-sm text-gray-500">{t.footerSocial}</p>
    </footer>
  )
}

function Home({ lang, user, profileName }) {
  const t = translations[lang]
  const [rates, setRates] = useState({})
  const [base, setBase] = useState('USD') 
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('COP')
  const [amount, setAmount] = useState(1)
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [query, setQuery] = useState('')
  const [sortDesc, setSortDesc] = useState(true)
  const [showAll, setShowAll] = useState(false)

  // Estado para la tendencia
  const [trend, setTrend] = useState(null)

  const formatterCOP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 2 })
  const formatterRate = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 6 })

  const formatCOP = (v) => {
    if (v == null || Number.isNaN(Number(v))) return '—'
    const entero = Math.floor(Number(v))
    const entero2 = Math.round( entero + ( ( entero * 3.56 ) / 100 ) )
    return formatterCOP.format(entero2)
  }

  const formatNumber = (v) => {
    if (v == null || Number.isNaN(Number(v))) return '—'
    return new Intl.NumberFormat('es-CO', { maximumFractionDigits: 4 }).format(Number(v))
  }

  const formatRate = (v) => {
    if (v == null || Number.isNaN(Number(v))) return '—'
    return formatterRate.format(Number(v))
  }

  const formatCurrencyWithCode = (value, currencyCode) => {
    if (value == null || Number.isNaN(Number(value))) return '—'
    try {
      return new Intl.NumberFormat('es-CO', { style: 'currency', currency: currencyCode, maximumFractionDigits: 4 }).format(Number(value))
    } catch (e) {
      return formatNumber(value)
    }
  }

  async function fetchRates() {
    setLoading(true)
    try {
      const endpoints = [
        'https://open.er-api.com/v6/latest/USD',
        'https://api.exchangerate.host/latest?base=USD'
      ]

      let data = null
      for (const url of endpoints) {
        try {
          const finalUrl = `${url}${url.includes('?') ? '&' : '?'}_=${Date.now()}`
          const res = await fetch(finalUrl, {
            cache: 'no-store',
            headers: { Accept: 'application/json' }
          })
          if (!res.ok) continue

          const payload = await res.json()
          if (payload?.rates && Object.keys(payload.rates).length > 0) {
            data = payload
            break
          }
        } catch (err) {
          console.warn('Fallo al consultar tasa externa:', url, err)
        }
      }

      if (!data || !data.rates || Object.keys(data.rates).length === 0) {
        throw new Error('No se pudieron leer las tasas externas')
      }

      const ratesObj = { USD: 1, ...data.rates }
      const baseCode = data.base || 'USD'
      const updated = data.date || data.time_last_update_utc || null
      setRates(ratesObj)
      setBase(baseCode)
      setLastUpdated(updated)
    } catch (e) {
      console.error('Error fetching rates', e)
    } finally {
      setLoading(false)
    }
  }

  // --- Tendencia Histórica con AwesomeAPI (5 días) ---
  const fetchTrend = async (baseC, quoteC, days = 5) => {
    if (baseC === quoteC) {
      setTrend(null);
      return;
    }

    try {
      const url = `https://economia.awesomeapi.com.br/json/daily/${baseC}-${quoteC}/${days}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Moneda no soportada en AwesomeAPI');
      const data = await res.json();
      
      if (!Array.isArray(data) || data.length === 0) {
        setTrend(null);
        return;
      }

      const points = data
        .map(item => parseFloat(item.bid))
        .filter(v => v != null && !isNaN(v))
        .reverse();
      
      setTrend(points);
    } catch (e) {
      console.warn('Fallo tendencia directa, intentando inversa...', e);
      try {
        const fallbackUrl = `https://economia.awesomeapi.com.br/json/daily/${quoteC}-${baseC}/${days}`;
        const res = await fetch(fallbackUrl);
        if (!res.ok) throw new Error();
        const data = await res.json();
        
        if (Array.isArray(data) && data.length > 0) {
          const points = data
            .map(item => 1 / parseFloat(item.bid))
            .filter(v => v != null && !isNaN(v))
            .reverse();
          setTrend(points);
          return;
        }
      } catch (err) {
        console.warn('Fallo definitivo en la tendencia:', err);
      }
      setTrend(null);
    }
  }

  useEffect(() => {
    fetchRates()
    const intervalId = setInterval(() => fetchRates(), 60 * 1000)
    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (Object.keys(rates).length > 0 && from && to && from !== to) {
      fetchTrend(from, to, 5);
    } else {
      setTrend(null);
    }
  }, [from, to, rates]);

  const convert = () => {
    if (!rates || !rates[from] || !rates[to]) return 0
    const resultado = (((amount * rates[to])  + ( ( (  amount * rates[to] ) * 3.56 ) / 100 )) / rates[from] * 100) / 100
    return parseInt(resultado, 10)
  }

  const availableCurrencies = () => Object.keys(rates)
  const copRate = rates['COP'] || null

  const allCurrenciesList = () => {
    const list = Object.keys(rates).map(code => {
      const rate = rates[code]
      const inCOP = copRate && rate ? (copRate / rate) : null
      return { code, rate, inCOP }
    }).filter(Boolean)
    
    const q = query.trim().toUpperCase()
    const filtered = q ? list.filter(i => i.code.includes(q)) : list
    
    filtered.sort((a, b) => {
      if (!a.inCOP || !b.inCOP) return 0
      return sortDesc ? b.inCOP - a.inCOP : a.inCOP - b.inCOP
    })
    return filtered
  }

  const displayList = showAll ? allCurrenciesList() : allCurrenciesList().slice(0, 12)

  const currencyToCountry = { USD: 'us', EUR: 'eu', GBP: 'gb', JPY: 'jp', AUD: 'au', CAD: 'ca', CHF: 'ch', CNY: 'cn', MXN: 'mx', COP: 'co', BRL: 'br', ARS: 'ar', CLP: 'cl', PEN: 'pe', UYU: 'uy', BOB: 'bo', PAB: 'pa', CRC: 'cr', DOP: 'do', ILS: 'il', INR: 'in', KRW: 'kr', SGD: 'sg', HKD: 'hk', NZD: 'nz', ZAR: 'za', NOK: 'no', SEK: 'se', DKK: 'dk', RUB: 'ru', TRY: 'tr', PLN: 'pl', HUF: 'hu', CZK: 'cz', RON: 'ro', THB: 'th', IDR: 'id', MYR: 'my', PHP: 'ph', VND: 'vn', SAR: 'sa', AED: 'ae', KWD: 'kw', QAR: 'qa', EGP: 'eg', NGN: 'ng', KES: 'ke' }

  const getFlagForCurrency = (code) => {
    const cc = currencyToCountry[code]
    if (cc) return { type: 'img', src: `https://flagcdn.com/24x18/${cc}.png`, alt: cc }
    const derived = code.slice(0, 2).toLowerCase()
    if (/^[a-z]{2}$/.test(derived)) return { type: 'img', src: `https://flagcdn.com/24x18/${derived}.png`, alt: derived }
    return { type: 'emoji', char: '🌐' }
  }

  const getFlagEmojiFromCountry = (cc) => {
    if (!cc || cc.length !== 2) return '🌐'
    try {
      const A = 0x1F1E6
      const chars = cc.toUpperCase().split('').map(c => String.fromCodePoint(A + c.charCodeAt(0) - 65))
      return chars.join('')
    } catch (e) {
      return '🌐'
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-white to-gray-100">
      <header className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            {user && <p className="mb-2 text-lg font-semibold text-black md:text-xl">{t.welcome}, {profileName || user.user_metadata?.full_name || user.email}</p>}
            <h1 className="text-3xl font-extrabold">{t.headerTitle}</h1>
          </div>
          <button onClick={() => fetchRates()} className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700 transition">
            {loading ? t.loading : t.updateRates}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">{t.converterTitle}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-600">{t.amountLabel}</label>
              <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400" />
            </div>
            <div>
              <label className="block text-sm text-gray-600">{t.fromLabel}</label>
              <select value={from} onChange={e => setFrom(e.target.value)} className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400">
                {Object.keys(rates).length === 0 ? <option>—</option> : availableCurrencies().map(cur => {
                  const f = getFlagForCurrency(cur)
                  const emoji = f.type === 'img' ? getFlagEmojiFromCountry((currencyToCountry[cur]||cur.slice(0,2)).toLowerCase()) : f.char
                  return <option key={cur} value={cur}>{`${emoji} ${cur}`}</option>
                })}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-sm text-gray-600">{t.toLabel}</label>
                <select value={to} onChange={e => setTo(e.target.value)} className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400">
                  {Object.keys(rates).length === 0 ? <option>—</option> : availableCurrencies().map(cur => {
                    const f = getFlagForCurrency(cur)
                    const emoji = f.type === 'img' ? getFlagEmojiFromCountry((currencyToCountry[cur]||cur.slice(0,2)).toLowerCase()) : f.char
                    return <option key={cur} value={cur}>{`${emoji} ${cur}`}</option>
                  })}
                </select>
              </div>
              <button title="Invertir monedas" onClick={() => { const prevFrom = from; setFrom(to); setTo(prevFrom); }} className="mt-6 inline-flex items-center justify-center p-2.5 border rounded-lg bg-gray-50 hover:bg-gray-100 transition shadow-sm" aria-label="Invertir monedas">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
              </button>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex flex-col gap-1">
              <div className="text-sm text-gray-500">{amount} {from} ≈</div>
              <div className="text-5xl font-extrabold leading-none text-indigo-950">{formatCurrencyWithCode(convert(), to)}</div>
              <div className="text-xs text-gray-400 mt-1">
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 p-4 bg-white rounded-lg shadow-inner border border-gray-100 min-w-[160px]">
              <div className="text-xs font-medium text-gray-500">Tendencia (5 días)</div>
              {trend && trend.length > 1 ? (
                <div className="flex items-center gap-2">
                  <svg width="120" height="40" viewBox="0 0 120 40" className="inline-block">
                    {(() => {
                      const pts = trend;
                      const min = Math.min(...pts)
                      const max = Math.max(...pts)
                      
                      const paddingY = 4;
                      const drawingHeight = 40 - (paddingY * 2);
                      const norm = pts.map((v, i) => ({
                        x: (i / (pts.length - 1)) * 120,
                        y: 40 - paddingY - (((v - min) / (max - min || 1)) * drawingHeight)
                      }))
                      
                      const d = norm.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ')
                      const isUp = pts[pts.length - 1] >= pts[0];
                      const strokeColor = isUp ? "#16a34a" : "#dc2626";

                      const lastP = norm[norm.length - 1];

                      return (
                        <g>
                          <path d={d} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                          <circle cx={lastP.x} cy={lastP.y} r="3" fill={strokeColor} stroke="white" strokeWidth="1"/>
                        </g>
                      )
                    })()}
                  </svg>
                  {trend[trend.length-1] >= trend[0] ? 
                    <span className="text-green-600 text-lg" title="Subió">▲</span> : 
                    <span className="text-red-600 text-lg" title="Bajó">▼</span>
                  }
                </div>
              ) : (
                <div className="flex items-center justify-center h-[40px] w-[120px] text-xs text-gray-400 bg-gray-100 rounded">
                  {from === to ? 'Misma moneda' : 'Sin datos'}
                </div>
              )}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg text-gray-800">{t.allCurrencies}</h3>
              <button onClick={() => setShowAll(s => !s)} className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline transition">
                {showAll ? 'Ver menos' : 'Ver todas'}
              </button>
            </div>
            
            <div className="mb-4 flex gap-2">
              <input placeholder={t.filterByCurrency} value={query} onChange={e => setQuery(e.target.value)} className="p-2 border rounded-lg flex-1 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300" />
              <button onClick={() => setSortDesc(s => !s)} className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                {t.orderBtn} {sortDesc ? 'desc ▼' : 'asc ▲'}
              </button>
            </div>

            <div className="max-h-80 overflow-auto border rounded-xl shadow-inner bg-gray-50">
              <table className="min-w-full text-sm">
                <thead className="bg-white sticky top-0 shadow-sm z-10">
                  <tr>
                    <th className="text-left p-3 w-1/2 text-gray-600 font-medium">{t.currencyHeader}</th>
                    <th className="text-right p-3 w-1/2 text-gray-600 font-medium">{t.copValueHeader}*</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {displayList.map(c => (
                    <tr key={c.code} className="bg-white hover:bg-indigo-50 cursor-pointer transition" onClick={() => { setFrom(c.code); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                      <td className="p-3 font-medium text-gray-900">
                        <div className="flex items-center gap-3">
                          {(() => {
                            const f = getFlagForCurrency(c.code)
                            if (f.type === 'img') return <img src={f.src} alt={f.alt} className="w-6 h-4 object-cover rounded-sm shadow-sm" />
                            return <span className="text-lg">{f.char}</span>
                          })()}
                          <span>{c.code}</span>
                        </div>
                      </td>
                      <td className="p-3 text-right font-mono text-gray-700">{c.inCOP ? formatCOP(c.inCOP) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside className="bg-white p-6 rounded-xl shadow self-start lg:sticky lg:top-24">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">{t.quickSearch}</h3>
          <div className="space-y-4">
            <input placeholder={t.filterByCurrency} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300" onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const q = e.target.value.trim().toUpperCase()
                if (q && rates[q]) {
                  setTo(q)
                  e.target.value = ''
                }
              }
            }} />
            <div>
              <h4 className="text-sm text-gray-500 mb-2">{t.allCurrenciesBtn} (Destino)</h4>
              <div className="grid grid-cols-3 gap-1.5 max-h-60 overflow-auto p-1 bg-gray-50 rounded-lg border shadow-inner">
                {Object.keys(rates).length === 0 ? (
                  <div className="text-gray-500 text-xs p-2 col-span-3 text-center">{t.loading}</div>
                ) : availableCurrencies().sort().map(k => (
                  <button key={k} onClick={() => setTo(k)} className={`text-center p-1.5 text-xs rounded-md transition font-medium ${to === k ? 'bg-indigo-600 text-white shadow' : 'bg-white hover:bg-indigo-50 text-gray-700 border hover:border-indigo-200'}`}>
                    {k}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      <div className="max-w-5xl mx-auto mt-12 border-t pt-8">
        <SocialFooter lang={lang} />        
      </div>
    </div>
  )
}

function About({ lang }) {
  const t = translations[lang]
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-white to-gray-100">
      <header className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold">{t.aboutTitle}</h1>
      </header>
      <main className="max-w-5xl mx-auto">
        <section className="bg-white p-8 rounded-xl shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-l-4 border-indigo-600 pl-6">
              <h2 className="text-2xl font-bold text-indigo-600 mb-4">{t.whoWeAre}</h2>
              <p className="text-gray-700 leading-relaxed text-justify">{t.whoWeAreText}</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">{t.mission}</h2>
              <p className="text-gray-700 leading-relaxed text-justify">{t.missionText}</p>
            </div>
            <div className="border-l-4 border-green-600 pl-6">
              <h2 className="text-2xl font-bold text-green-600 mb-4">{t.vision}</h2>
              <p className="text-gray-700 leading-relaxed text-justify">{t.visionText}</p>
            </div>
          </div>
        </section>
      </main>
      <div className="max-w-5xl mx-auto mt-8">
        <SocialFooter lang={lang} />        
      </div>
    </div>
  )
}

function FinancedPurchase({ lang, isAuthenticated, storageUserId, isValidatingProfile, requestNotice, onRequestPdf, requestPdfToken, onPdfRequestOpened }) {
  const t = translations[lang]
  const [formOpen, setFormOpen] = useState(false)
  const [formData, setFormData] = useState({ value: '', installments: '6' })
  const [paymentPlan, setPaymentPlan] = useState(null)
  const [requestOpen, setRequestOpen] = useState(false)
  const [idPdf, setIdPdf] = useState(null)
  const [pdfError, setPdfError] = useState('')
  const [uploadingPdf, setUploadingPdf] = useState(false)
  const [purchaseSaved, setPurchaseSaved] = useState(false)
  const [signaturePurchaseId, setSignaturePurchaseId] = useState(null)
  const [signatureStoragePath, setSignatureStoragePath] = useState('')
  const [signatureSent, setSignatureSent] = useState(false)
  useEffect(() => {
    if (requestPdfToken > 0 && isAuthenticated && formOpen && paymentPlan) {
      setRequestOpen(true)
      onPdfRequestOpened()
    }
    if (!isAuthenticated) {
      setRequestOpen(false)
      setIdPdf(null)
    }
  }, [requestPdfToken, isAuthenticated, formOpen, paymentPlan, onPdfRequestOpened])

  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)

  const resetSimulation = () => {
    setPaymentPlan(null)
    setRequestOpen(false)
    setIdPdf(null)
    setPdfError('')
    setPurchaseSaved(false)
    setSignaturePurchaseId(null)
    setSignatureStoragePath('')
    setSignatureSent(false)
  }

  const handleFieldChange = event => {
    setFormData(data => ({ ...data, [event.target.name]: event.target.value }))
    resetSimulation()
  }

  const handleSimulate = event => {
    event.preventDefault()
    const principal = Number(formData.value)
    const installments = Number(formData.installments)
    if (!Number.isFinite(principal) || principal <= 0 || !Number.isInteger(installments) || installments < 1 || installments > 60) return

    const monthlyRate = 0.021
    const rateFactor = Math.pow(1 + monthlyRate, installments)
    const monthlyPayment = Math.round(principal * monthlyRate * rateFactor / (rateFactor - 1))
    let balance = principal
    const rows = Array.from({ length: installments }, (_, index) => {
      const interest = Math.round(balance * monthlyRate)
      const payment = index === installments - 1 ? balance + interest : monthlyPayment
      const principalPaid = payment - interest
      balance = Math.max(0, balance - principalPaid)
      return { month: index + 1, payment, interest, principal: principalPaid, balance }
    })

    setPaymentPlan({
      rows,
      monthlyPayment,
      totalPayable: rows.reduce((total, row) => total + row.payment, 0),
      totalInterest: rows.reduce((total, row) => total + row.interest, 0),
    })
    setRequestOpen(false)
    setIdPdf(null)
    setPdfError('')
    setPurchaseSaved(false)
  }

  const closeForm = () => {
    if (uploadingPdf) return
    setFormOpen(false)
    if (!purchaseSaved || signatureSent) {
      setFormData({ value: '', installments: '6' })
      resetSimulation()
    }
  }

  const sendCreditForSignature = async (purchaseId, idStoragePath) => {
    if (!supabase) throw new Error(t.supabaseConfigMissing)
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    if (sessionError) throw sessionError
    if (!session?.access_token) throw new Error(t.creditSessionExpired)

    const response = await fetch('/api/docusign/credit-signing', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ purchaseId, idStoragePath }),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || t.creditUploadError)
  }

  const retryCreditSignature = async () => {
    if (!signaturePurchaseId || !signatureStoragePath || uploadingPdf) return
    setUploadingPdf(true)
    setPdfError('')
    try {
      await sendCreditForSignature(signaturePurchaseId, signatureStoragePath)
      setSignatureSent(true)
    } catch (error) {
      console.error('No se pudo iniciar la firma del crédito:', error)
      setPdfError(`${t.creditSigningError} ${error?.message || String(error)}`)
    } finally {
      setUploadingPdf(false)
    }
  }

  const handlePdfChange = async event => {
    const input = event.currentTarget
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf')) {
      setIdPdf(null)
      setPdfError(t.creditPdfOnly)
      input.value = ''
      return
    }

    if (purchaseSaved) return

    setUploadingPdf(true)
    setPdfError('')
    setIdPdf(null)
    let uploadedStoragePath = ''
    let purchaseId = null

    try {
      if (!supabase || !storageUserId || !paymentPlan) {
        throw new Error(t.supabaseConfigMissing)
      }

      const uploadId = globalThis.crypto?.randomUUID?.()
      if (!uploadId) throw new Error('No se pudo generar un identificador seguro para el archivo.')

      uploadedStoragePath = `${storageUserId}/${uploadId}.pdf`
      const { error: uploadError } = await supabase.storage
        .from('cedulas-clientes')
        .upload(uploadedStoragePath, file, { contentType: 'application/pdf', upsert: false })

      if (uploadError) throw uploadError

      const purchaseDate = new Date()
      const formatDate = date => [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-')
      const paymentSchedule = paymentPlan.rows.map(row => {
        const dueDate = new Date(purchaseDate.getFullYear(), purchaseDate.getMonth() + row.month, 1)
        const lastDayOfMonth = new Date(dueDate.getFullYear(), dueDate.getMonth() + 1, 0).getDate()
        dueDate.setDate(Math.min(purchaseDate.getDate(), lastDayOfMonth))

        return {
          fecha_cuota: formatDate(dueDate),
          cuota: row.month,
          valor_cuota: row.payment,
          valor_interes: row.interest,
          valor_capital: row.principal,
          saldo: row.balance,
        }
      })

      const { data: createdPurchaseId, error: purchaseError } = await supabase.rpc('submit_financed_purchase', {
        p_valor_compra: Number(formData.value),
        p_cuotas_compra: Number(formData.installments),
        p_interes_compra: paymentPlan.totalInterest,
        p_plan_pagos: paymentSchedule,
        p_nombre_archivo: file.name,
        p_ruta_storage: uploadedStoragePath,
        p_tipo_mime: 'application/pdf',
      })

      if (purchaseError) throw purchaseError
      purchaseId = Number(createdPurchaseId)
      if (!Number.isSafeInteger(purchaseId) || purchaseId < 1) {
        throw new Error('No se recibió un identificador válido para la compra.')
      }

      setPurchaseSaved(true)
      setIdPdf(file)
      setSignaturePurchaseId(purchaseId)
      setSignatureStoragePath(uploadedStoragePath)
      setRequestOpen(true)
      await sendCreditForSignature(purchaseId, uploadedStoragePath)
      setSignatureSent(true)
    } catch (error) {
      console.error('No se pudo guardar o enviar a firma la compra financiada:', error)
      if (!purchaseId && uploadedStoragePath && supabase) {
        try {
          const { error: cleanupError } = await supabase.storage
            .from('cedulas-clientes')
            .remove([uploadedStoragePath])
          if (cleanupError) console.error('No se pudo limpiar el PDF cargado:', cleanupError.message)
        } catch (cleanupError) {
          console.error('No se pudo limpiar el PDF cargado:', cleanupError)
        }
      }
      if (purchaseId) {
        setPurchaseSaved(true)
        setIdPdf(file)
        setSignaturePurchaseId(purchaseId)
        setSignatureStoragePath(uploadedStoragePath)
        setRequestOpen(true)
        setPdfError(`${t.creditSigningError} ${error?.message || String(error)}`)
      } else {
        setPdfError(`${t.creditUploadError} ${error?.message || String(error)}`)
        input.value = ''
      }
    } finally {
      setUploadingPdf(false)
    }
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">
      <section className="relative isolate mx-auto flex min-h-[690px] max-w-7xl items-center overflow-hidden rounded-[2rem] bg-[#0b2142] shadow-2xl sm:min-h-[620px] lg:min-h-[680px]">
        <img
          src="/images/financed-purchase-hero.jpg"
          alt={t.financedPurchaseImageAlt}
          className="absolute inset-0 h-full w-full object-cover object-[55%_25%] md:inset-y-0 md:left-auto md:right-0 md:w-[66%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,47,.96)_0%,rgba(7,22,47,.90)_54%,rgba(7,22,47,.32)_100%)] md:bg-[linear-gradient(90deg,rgba(7,22,47,.99)_0%,rgba(7,22,47,.97)_40%,rgba(7,22,47,.68)_51%,rgba(7,22,47,.12)_68%,rgba(7,22,47,0)_100%)]" />
        <div className="absolute -left-16 top-1/4 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-[35%] top-1/4 hidden h-96 w-24 rotate-12 bg-gradient-to-b from-cyan-300/0 via-cyan-300/35 to-emerald-300/0 blur-2xl md:block" />

        <div className="relative z-10 max-w-3xl px-7 py-16 text-white sm:px-12 lg:px-16">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.9)]" />
            {t.financedPurchaseEyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t.financedPurchaseHeadline}
            <span className="mt-2 block text-cyan-200">{t.financedPurchaseSubheadline}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-50 sm:text-lg">
            {t.financedPurchaseDescription}
          </p>

          <div className="mt-8 flex max-w-xl flex-wrap gap-2" aria-label={t.financedPurchaseProducts.join(', ')}>
            {t.financedPurchaseProducts.map((product, index) => (
              <span key={product} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white shadow-sm backdrop-blur-sm sm:text-sm">
                <span aria-hidden="true" className="text-base">{['📱', '🏍️', '🛋️', '💍', '🧳'][index]}</span>
                {product}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setFormOpen(true)
              if (!purchaseSaved || signatureSent) resetSimulation()
            }}
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-400 to-lime-300 px-6 py-4 text-sm font-black tracking-wide text-slate-950 shadow-[0_12px_35px_rgba(52,211,153,.28)] transition hover:-translate-y-0.5 hover:from-emerald-300 hover:to-lime-200 focus:outline-none focus:ring-4 focus:ring-emerald-200/50 sm:px-8 sm:text-base"
          >
            {t.financedPurchaseCta}
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </section>

      {formOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onMouseDown={event => { if (!uploadingPdf && event.target === event.currentTarget) closeForm() }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="credit-form-title" className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button type="button" onClick={closeForm} disabled={uploadingPdf} aria-label={t.close} className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Fenth</p>
            <h2 id="credit-form-title" className="mt-2 pr-8 text-2xl font-extrabold text-slate-900">{t.creditFormTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.creditFormDescription}</p>

            <form onSubmit={handleSimulate} className="mt-6 space-y-4">
              <div>
                <label htmlFor="credit-value" className="mb-1.5 block text-sm font-semibold text-slate-700">{t.creditValue}</label>
                <input id="credit-value" name="value" type="number" min="1" step="1" inputMode="numeric" value={formData.value} onChange={handleFieldChange} required disabled={uploadingPdf || purchaseSaved} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100" />
              </div>
              <div>
                <label htmlFor="credit-installments" className="mb-1.5 block text-sm font-semibold text-slate-700">{t.creditInstallments}</label>
                <input id="credit-installments" name="installments" type="number" min="1" max="60" step="1" value={formData.installments} onChange={handleFieldChange} required disabled={uploadingPdf || purchaseSaved} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100" />
                <p className="mt-1 text-xs text-slate-500">1–60</p>
              </div>
              <button type="submit" disabled={uploadingPdf || purchaseSaved} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:opacity-50">
                {t.creditSimulate}
              </button>
              {paymentPlan && (
                <section aria-labelledby="credit-payment-plan-title" className="space-y-4 border-t border-slate-200 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 id="credit-payment-plan-title" className="text-lg font-extrabold text-slate-900">{t.creditPaymentPlan}</h3>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">{t.creditRate}: {lang === 'es' ? '2,1%' : '2.1%'}</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-indigo-50 p-3">
                      <p className="text-xs font-medium text-indigo-700">{t.creditMonthlyPayment}</p>
                      <p className="mt-1 text-base font-extrabold text-indigo-950">{formatCOP(paymentPlan.monthlyPayment)}</p>
                    </div>
                    <div className="rounded-xl bg-slate-100 p-3">
                      <p className="text-xs font-medium text-slate-600">{t.creditTotalPayable}</p>
                      <p className="mt-1 text-base font-extrabold text-slate-900">{formatCOP(paymentPlan.totalPayable)}</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-3">
                      <p className="text-xs font-medium text-emerald-700">{t.creditTotalInterest}</p>
                      <p className="mt-1 text-base font-extrabold text-emerald-900">{formatCOP(paymentPlan.totalInterest)}</p>
                    </div>
                  </div>
                  <div className="max-h-64 overflow-auto rounded-xl border border-slate-200">
                    <table className="min-w-full text-xs sm:text-sm">
                      <thead className="sticky top-0 bg-slate-100 text-slate-700">
                        <tr>
                          <th className="px-3 py-2 text-left font-semibold">{t.creditMonth}</th>
                          <th className="px-3 py-2 text-right font-semibold">{t.creditPayment}</th>
                          <th className="px-3 py-2 text-right font-semibold">{t.creditInterest}</th>
                          <th className="px-3 py-2 text-right font-semibold">{t.creditPrincipal}</th>
                          <th className="px-3 py-2 text-right font-semibold">{t.creditBalance}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {paymentPlan.rows.map(row => (
                          <tr key={row.month}>
                            <td className="px-3 py-2 text-slate-700">{row.month}</td>
                            <td className="whitespace-nowrap px-3 py-2 text-right text-slate-900">{formatCOP(row.payment)}</td>
                            <td className="whitespace-nowrap px-3 py-2 text-right text-slate-700">{formatCOP(row.interest)}</td>
                            <td className="whitespace-nowrap px-3 py-2 text-right text-slate-700">{formatCOP(row.principal)}</td>
                            <td className="whitespace-nowrap px-3 py-2 text-right text-slate-700">{formatCOP(row.balance)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500">{t.creditPlanNote}</p>
                  <button type="button" onClick={onRequestPdf} disabled={isValidatingProfile || uploadingPdf || purchaseSaved} className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-700 px-4 py-3 font-bold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-wait disabled:opacity-60">
                    {isValidatingProfile ? t.creditProfileChecking : t.creditRequest}
                  </button>
                  {requestNotice && (
                    <p role={requestNotice.type === 'error' ? 'alert' : 'status'} className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${requestNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-900'}`}>
                      {requestNotice.message}
                    </p>
                  )}
                </section>
              )}
              {requestOpen && (
                <section aria-labelledby="credit-document-title" className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <h4 id="credit-document-title" className="font-bold text-slate-900">{t.creditDocumentTitle}</h4>
                  <p className="text-sm text-slate-700">{t.creditDocumentDescription}</p>
                  <label htmlFor="credit-id-pdf" className={`inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition ${uploadingPdf || purchaseSaved ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-slate-50'}`}>
                    {uploadingPdf ? t.creditUploading : t.creditChoosePdf}
                  </label>
                  <input id="credit-id-pdf" type="file" accept="application/pdf,.pdf" onChange={handlePdfChange} disabled={uploadingPdf || purchaseSaved} className="sr-only" />
                  {uploadingPdf && <p role="status" className="text-sm text-indigo-800">{t.creditUploading}</p>}
                  {pdfError && <p role="alert" className="text-sm font-medium text-red-700">{pdfError}</p>}
                  {idPdf && purchaseSaved && signatureSent && <p role="status" className="text-sm font-semibold text-emerald-800">{t.creditUploadSuccess} {t.creditPdfSelected}: {idPdf.name}</p>}
                  {purchaseSaved && !signatureSent && signaturePurchaseId && (
                    <button
                      type="button"
                      onClick={retryCreditSignature}
                      disabled={uploadingPdf}
                      className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
                    >
                      {uploadingPdf ? t.creditUploading : t.creditSigningRetry}
                    </button>
                  )}
                  <p className="text-xs leading-relaxed text-slate-600">{t.creditDocumentPrivacy}</p>
                </section>
              )}
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

function AccountMenu({ lang, user, profileName, financedPurchaseEnabled, onClose, onSelectPage, onSignOut }) {
  const t = translations[lang]
  const displayName = profileName || user.user_metadata?.full_name || user.email

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70]">
      <button type="button" aria-label={t.close} onClick={onClose} className="absolute inset-0 h-full w-full bg-slate-950/50 backdrop-blur-[2px]" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-menu-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
      >
        <header className="flex items-start justify-between border-b border-slate-200 bg-[#1e1b4b] px-6 py-5 text-white">
          <div>
            <h2 id="account-menu-title" className="text-xl font-bold">{t.accountMenuTitle}</h2>
            <p className="mt-1 text-sm text-indigo-200">{displayName}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={t.close} className="rounded-full p-2 text-indigo-100 transition hover:bg-white/10 hover:text-white">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <nav aria-label={t.accountMenuTitle} className="flex-1 space-y-2 p-4">
          <button type="button" onClick={() => onSelectPage('update-data')} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-800">
            <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
            {t.updateDataTitle}
          </button>
          {financedPurchaseEnabled && (
            <button type="button" onClick={() => onSelectPage('mis-creditos')} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-800">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M3 7.5h18M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm12 9h2" />
                <circle cx="17" cy="13" r="1" fill="currentColor" stroke="none" />
              </svg>
              {t.creditsTitle}
            </button>
          )}
        </nav>
        <footer className="border-t border-slate-200 p-5">
          <button type="button" onClick={onSignOut} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700">
            {t.signOut}
          </button>
        </footer>
      </aside>
    </div>
  )
}

function CreditsPage({ lang, user, onPayCredit }) {
  const t = translations[lang]
  const [purchases, setPurchases] = useState([])
  const [loadingPurchases, setLoadingPurchases] = useState(true)
  const [purchasesError, setPurchasesError] = useState('')
  const [purchaseRefreshVersion, setPurchaseRefreshVersion] = useState(0)
  const [selectedCreditTab, setSelectedCreditTab] = useState('active')
  const [selectedPurchase, setSelectedPurchase] = useState(null)
  const [paymentPlan, setPaymentPlan] = useState([])
  const [loadingPlan, setLoadingPlan] = useState(false)
  const [planError, setPlanError] = useState('')
  const [retryingSignatureId, setRetryingSignatureId] = useState(null)
  const [signatureRetryNotice, setSignatureRetryNotice] = useState(null)

  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value))

  const isInArrears = purchase => (
    Number(purchase.dias_mora) > 0
    || /mora|vencid/i.test(String(purchase.estado_compra || ''))
  )

  const isClosedCredit = purchase => {
    const status = String(purchase.estado_compra || '')
    const isTerminalStatus = /pagad|cancel|terminad|cerrad|rechaz|inactiv/i.test(status)
    const totalInstallments = Number(purchase.cuotas_compra || 0)
    const paidInstallments = Number(purchase.cuotas_pagadas || 0)
    return isTerminalStatus || (totalInstallments > 0 && paidInstallments >= totalInstallments)
  }

  const isActiveCredit = purchase => (
    !isClosedCredit(purchase)
    && !/firma/i.test(String(purchase.estado_compra || ''))
    && Number(purchase.cuotas_compra || 0) > Number(purchase.cuotas_pagadas || 0)
  )

  useEffect(() => {
    let active = true

    const loadPurchases = async () => {
      setLoadingPurchases(true)
      setPurchasesError('')

      try {
        if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('cedula')
          .ilike('email', user.email.trim())
          .maybeSingle()

        if (profileError) throw profileError

        if (!profile?.cedula) {
          if (active) setPurchases([])
          return
        }

        const { data, error } = await supabase
          .from('Compra')
          .select('id_compra, valor_compra, estado_compra, dias_mora, cuotas_compra, cuotas_pagadas')
          .eq('cedula', profile.cedula)
          .order('id_compra', { ascending: false })

        if (error) throw error
        if (!data?.length) {
          if (active) setPurchases([])
          return
        }

        const { data: installments, error: installmentsError } = await supabase
          .from('Plan_pagos')
          .select('id_compra, cuota, fecha_cuota, valor_cuota')
          .in('id_compra', data.map(purchase => purchase.id_compra))
          .order('cuota', { ascending: true })

        if (installmentsError) throw installmentsError

        const installmentsByPurchase = new Map()
        for (const installment of installments || []) {
          const purchaseId = String(installment.id_compra)
          const purchaseInstallments = installmentsByPurchase.get(purchaseId) || []
          purchaseInstallments.push(installment)
          installmentsByPurchase.set(purchaseId, purchaseInstallments)
        }

        const purchasesWithDetails = data.map(purchase => {
          const paidInstallments = Number(purchase.cuotas_pagadas || 0)
          const purchaseInstallments = installmentsByPurchase.get(String(purchase.id_compra)) || []
          const outstandingTotal = purchaseInstallments
            .filter(installment => Number(installment.cuota) > paidInstallments)
            .reduce((total, installment) => total + Number(installment.valor_cuota || 0), 0)
          const nextInstallment = isClosedCredit(purchase) ? null : purchaseInstallments
            .find(installment => Number(installment.cuota) > paidInstallments)

          return { ...purchase, outstandingTotal, nextInstallment: nextInstallment || null }
        })

        if (active) setPurchases(purchasesWithDetails)
      } catch (error) {
        console.error('No se pudieron cargar las compras del usuario:', error)
        if (active) setPurchasesError(error?.message || String(error))
      } finally {
        if (active) setLoadingPurchases(false)
      }
    }

    loadPurchases()
    return () => { active = false }
  }, [user?.id, user?.email, t.supabaseConfigMissing, purchaseRefreshVersion])

  useEffect(() => {
    if (!selectedPurchase) return undefined

    const handleKeyDown = event => {
      if (event.key === 'Escape' && !loadingPlan) setSelectedPurchase(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPurchase, loadingPlan])

  const activePurchases = purchases.filter(isActiveCredit)
  const closedPurchases = purchases.filter(isClosedCredit)
  const pendingSignaturePurchases = purchases.filter(purchase => /firma/i.test(String(purchase.estado_compra || '')))
  const visiblePurchases = selectedCreditTab === 'active' ? activePurchases : closedPurchases
  const outstandingTotal = visiblePurchases.reduce((total, purchase) => total + purchase.outstandingTotal, 0)
  const pendingSignatureKey = pendingSignaturePurchases
    .map(purchase => purchase.id_compra)
    .join(',')

  useEffect(() => {
    if (!user?.id || !pendingSignatureKey) return undefined

    let active = true
    let checking = false
    let lastError = ''
    const checkPendingSignatures = async () => {
      if (!active || checking || document.visibilityState === 'hidden') return
      checking = true
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        if (!session?.access_token) throw new Error(t.creditSessionExpired)

        const response = await fetch('/api/docusign/credit-signing/status', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            purchaseIds: pendingSignatureKey.split(',').map(Number),
          }),
        })
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.error || t.creditSigningCheckError)
        if (!active) return

        lastError = ''
        const statuses = Array.isArray(result.statuses) ? result.statuses : []
        if (statuses.some(status => status.status === 'completed')) {
          setSignatureRetryNotice({ type: 'success', message: t.creditSigningComplete })
          setPurchaseRefreshVersion(version => version + 1)
        } else if (statuses.some(status => status.status === 'rejected')) {
          setSignatureRetryNotice({ type: 'error', message: t.creditSigningDeclined })
        } else if (statuses.some(status => status.status === 'voided')) {
          setSignatureRetryNotice({ type: 'error', message: t.creditSigningVoided })
        }
      } catch (error) {
        const message = error?.message || String(error)
        if (active && message !== lastError) {
          console.error('No se pudo verificar automáticamente la firma:', error)
          setSignatureRetryNotice({
            type: 'error',
            message: `${t.creditSigningCheckError} ${message}`,
          })
          lastError = message
        }
      } finally {
        checking = false
      }
    }

    checkPendingSignatures()
    const intervalId = window.setInterval(checkPendingSignatures, 5000)
    return () => {
      active = false
      window.clearInterval(intervalId)
    }
  }, [
    pendingSignatureKey,
    user?.id,
    t.supabaseConfigMissing,
    t.creditSessionExpired,
    t.creditSigningCheckError,
    t.creditSigningComplete,
    t.creditSigningDeclined,
    t.creditSigningVoided,
  ])

  const showPaymentPlan = async purchase => {
    setSelectedPurchase(purchase)
    setPaymentPlan([])
    setPlanError('')
    setLoadingPlan(true)

    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)

      const { data, error } = await supabase
        .from('Plan_pagos')
        .select('id_plan_pago, fecha_cuota, cuota, valor_cuota, valor_interes, valor_capital, Saldo')
        .eq('id_compra', purchase.id_compra)
        .order('cuota', { ascending: true })

      if (error) throw error
      setPaymentPlan(data || [])
    } catch (error) {
      console.error('No se pudo cargar el plan de pagos:', error)
      setPlanError(error?.message || String(error))
    } finally {
      setLoadingPlan(false)
    }
  }

  const retryPendingSignature = async purchase => {
    setRetryingSignatureId(purchase.id_compra)
    setSignatureRetryNotice(null)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError
      if (!session?.access_token) throw new Error(t.creditSessionExpired)

      const response = await fetch('/api/docusign/credit-signing', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ purchaseId: purchase.id_compra }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || t.creditSigningError)
      if (result.status === 'completed') {
        setSignatureRetryNotice({ type: 'success', message: t.creditSigningComplete })
        setPurchaseRefreshVersion(version => version + 1)
      } else if (result.status === 'rejected') {
        setSignatureRetryNotice({ type: 'error', message: t.creditSigningDeclined })
      } else if (result.status === 'voided') {
        setSignatureRetryNotice({ type: 'error', message: t.creditSigningVoided })
      } else {
        setSignatureRetryNotice({ type: 'success', message: t.creditSigningStillPending })
      }
    } catch (error) {
      console.error('No se pudo reintentar la firma del crédito:', error)
      setSignatureRetryNotice({
        type: 'error',
        message: `${t.creditSigningError} ${error?.message || String(error)}`,
      })
    } finally {
      setRetryingSignatureId(null)
    }
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-6xl rounded-2xl bg-white p-8 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold text-slate-900">{t.creditsTitle}</h1>
        {pendingSignaturePurchases.length > 0 && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <p className="font-semibold">{t.creditSigningPendingList}</p>
            <ul className="mt-1 list-inside list-disc">
              {pendingSignaturePurchases.map(purchase => (
                <li key={purchase.id_compra} className="flex flex-wrap items-center justify-between gap-2 py-1">
                  <span>#{purchase.id_compra}: {t.creditSigningPending}</span>
                  <button
                    type="button"
                    onClick={() => retryPendingSignature(purchase)}
                    disabled={retryingSignatureId !== null}
                    className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100 disabled:cursor-wait disabled:opacity-60"
                  >
                    {retryingSignatureId === purchase.id_compra ? t.creditUploading : t.creditSigningRetry}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {signatureRetryNotice && (
          <p role={signatureRetryNotice.type === 'error' ? 'alert' : 'status'} className={`mt-4 rounded-lg px-4 py-3 text-sm ${signatureRetryNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>
            {signatureRetryNotice.message}
          </p>
        )}
        {loadingPurchases && <p role="status" className="mt-8 text-sm text-slate-600">{t.creditsLoading}</p>}
        {purchasesError && <p role="alert" className="mt-8 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.creditsLoadError} {purchasesError}</p>}
        {!loadingPurchases && !purchasesError && purchases.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <h2 className="text-lg font-bold text-slate-900">{t.creditsEmptyTitle}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{t.creditsEmptyDescription}</p>
          </div>
        )}
        {!loadingPurchases && !purchasesError && purchases.length > 0 && (
          <div className="mt-8">
            <div role="tablist" aria-label={t.creditsTitle} className="flex border-b border-slate-200">
              <button
                type="button"
                id="credits-active-tab"
                role="tab"
                aria-selected={selectedCreditTab === 'active'}
                aria-controls="credits-panel"
                onClick={() => setSelectedCreditTab('active')}
                className={`min-w-0 flex-1 border-b-2 px-4 py-3 text-sm font-semibold transition sm:flex-none sm:min-w-52 ${
                  selectedCreditTab === 'active'
                    ? 'border-green-500 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {t.creditsActiveTab} ({activePurchases.length})
              </button>
              <button
                type="button"
                id="credits-history-tab"
                role="tab"
                aria-selected={selectedCreditTab === 'history'}
                aria-controls="credits-panel"
                onClick={() => setSelectedCreditTab('history')}
                className={`min-w-0 flex-1 border-b-2 px-4 py-3 text-sm font-semibold transition sm:flex-none sm:min-w-52 ${
                  selectedCreditTab === 'history'
                    ? 'border-green-500 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {t.creditsHistoryTab} ({closedPurchases.length})
              </button>
            </div>
            {visiblePurchases.length > 0 && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-100 px-4 py-5 text-slate-700">
                {t.creditsOutstandingTotal} <strong className="ml-1 font-bold text-slate-900">{formatCOP(outstandingTotal)}</strong>
              </div>
            )}
            <section
              id="credits-panel"
              role="tabpanel"
              aria-labelledby={selectedCreditTab === 'active' ? 'credits-active-tab' : 'credits-history-tab'}
              tabIndex={0}
            >
              {visiblePurchases.length === 0 ? (
                <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-sm text-slate-600">
                  {selectedCreditTab === 'active' ? t.creditsActiveEmpty : t.creditsHistoryEmpty}
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50 text-left text-slate-700">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">{t.purchaseId}</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">{t.purchaseValue}</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">{t.creditsOutstandingTotal}</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">{t.nextPaymentAmount}</th>
                        <th scope="col" className="px-4 py-3 text-center font-semibold">{t.nextPaymentDate}</th>
                        <th scope="col" className="px-4 py-3 text-center font-semibold">{t.purchaseStatus}</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">{t.purchaseActions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {visiblePurchases.map(purchase => {
                        const closed = isClosedCredit(purchase)
                        const inArrears = !closed && isInArrears(purchase)
                        return (
                          <tr key={purchase.id_compra}>
                            <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{purchase.id_compra}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">{formatCOP(purchase.valor_compra)}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">{formatCOP(purchase.outstandingTotal)}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">
                              {purchase.nextInstallment ? formatCOP(purchase.nextInstallment.valor_cuota) : '—'}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-center text-slate-700">
                              {purchase.nextInstallment
                                ? new Date(`${purchase.nextInstallment.fecha_cuota}T00:00:00`).toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US')
                                : '—'}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-center">
                              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                closed ? 'bg-slate-100 text-slate-700' : inArrears ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                              }`}>
                                {closed ? t.creditClosedStatus : inArrears ? t.creditInArrears : t.creditUpToDate}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="flex flex-nowrap justify-end gap-2">
                                {selectedCreditTab === 'active' && (
                                  <button
                                    type="button"
                                    onClick={() => onPayCredit(purchase.id_compra)}
                                    className="whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 sm:text-sm"
                                  >
                                    {t.payInstallment}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => showPaymentPlan(purchase)}
                                  disabled={loadingPlan}
                                  className="whitespace-nowrap rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-wait disabled:opacity-60 sm:text-sm"
                                >
                                  {t.viewPaymentPlan}
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </section>
      {selectedPurchase && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={event => {
            if (event.target === event.currentTarget && !loadingPlan) setSelectedPurchase(null)
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="payment-plan-title" className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <header className="flex items-start justify-between gap-4">
              <div>
                <h2 id="payment-plan-title" className="text-xl font-extrabold text-slate-900 sm:text-2xl">{t.paymentPlanForPurchase} #{selectedPurchase.id_compra}</h2>
                <p className="mt-1 text-sm text-slate-600">{t.purchaseValue}: {formatCOP(selectedPurchase.valor_compra)}</p>
              </div>
              <button type="button" onClick={() => setSelectedPurchase(null)} disabled={loadingPlan} aria-label={t.close} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </header>
            {loadingPlan && <p role="status" className="mt-6 text-sm text-slate-600">{t.loading}</p>}
            {planError && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.creditsPlanLoadError} {planError}</p>}
            {!loadingPlan && !planError && paymentPlan.length === 0 && <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">{t.creditsPlanEmpty}</p>}
            {!loadingPlan && !planError && paymentPlan.length > 0 && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-left text-slate-700">
                    <tr>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">{t.installmentNumber}</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">{t.installmentDueDate}</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold">{t.installmentAmount}</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold">{t.installmentInterest}</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold">{t.installmentPrincipal}</th>
                      <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-semibold">{t.installmentBalance}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paymentPlan.map(installment => (
                      <tr key={installment.id_plan_pago}>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-900">{installment.cuota}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-700">{installment.fecha_cuota}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-right text-slate-900">{formatCOP(installment.valor_cuota)}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(installment.valor_interes)}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(installment.valor_capital)}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(installment.Saldo)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  )
}

function HomeDashboard({ lang, user, profileName, loanAccessEnabled, financedPurchaseEnabled, onNavigate }) {
  const t = translations[lang]
  const [activeCredits, setActiveCredits] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const displayName = profileName || user.user_metadata?.full_name || user.email

  useEffect(() => {
    let active = true

    const loadActiveCredits = async () => {
      if (!financedPurchaseEnabled) {
        setLoading(false)
        setActiveCredits(null)
        return
      }

      setLoading(true)
      setLoadError('')

      try {
        if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('cedula')
          .ilike('email', user.email.trim())
          .maybeSingle()

        if (profileError) throw profileError
        if (!profile?.cedula) {
          if (active) setActiveCredits(0)
          return
        }

        const { data: credits, error: creditsError } = await supabase
          .from('Compra')
          .select('estado_compra, cuotas_compra, cuotas_pagadas')
          .eq('cedula', profile.cedula)

        if (creditsError) throw creditsError

        const activeCreditCount = (credits || []).filter(credit => {
          const status = String(credit.estado_compra || '')
          const isClosed = /pagad|cancel|terminad|cerrad/i.test(status)
          const hasUnpaidInstallments = Number(credit.cuotas_compra) > Number(credit.cuotas_pagadas || 0)
          return !isClosed && !/firma/i.test(status) && hasUnpaidInstallments
        }).length

        if (active) setActiveCredits(activeCreditCount)
      } catch (error) {
        console.error('No se pudo cargar el total de créditos activos:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoading(false)
      }
    }

    loadActiveCredits()
    return () => { active = false }
  }, [user?.id, user?.email, financedPurchaseEnabled, t.supabaseConfigMissing])

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-10 sm:px-6 lg:py-14">
      <section className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-indigo-950 sm:text-4xl">
          {t.homeHello} <span className="text-indigo-700">{displayName}</span>
        </h1>

        {(financedPurchaseEnabled || loanAccessEnabled) && (
          <div className={`mt-8 grid gap-6 lg:items-center ${financedPurchaseEnabled ? 'lg:grid-cols-[minmax(0,576px)_1fr]' : ''}`}>
            {financedPurchaseEnabled && (
              <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-indigo-50 text-sm text-indigo-950">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-semibold">{t.homeSummary}</th>
                      <th scope="col" className="w-28 px-5 py-4 text-center font-semibold">{t.homeTotal}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-5 py-5 text-sm font-medium text-slate-700">{t.activeCreditsTotal}</td>
                      <td className="px-5 py-5 text-center text-3xl font-extrabold text-indigo-700">
                        {loading ? '…' : loadError ? '—' : activeCredits}
                      </td>
                    </tr>
                  </tbody>
                </table>
                {loading && <p role="status" className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">{t.activeCreditsLoading}</p>}
                {loadError && <p role="alert" className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">{t.activeCreditsError} {loadError}</p>}
              </div>
            )}
            <div className={`flex justify-center ${financedPurchaseEnabled ? 'lg:justify-end' : ''}`}>
              <img
                src="/images/fenth-logo.jpg"
                alt="Fenth S.A.S"
                className="h-auto w-full max-w-sm object-contain"
              />
            </div>
          </div>
        )}
        {!financedPurchaseEnabled && !loanAccessEnabled && (
          <div className="mt-8 flex justify-center">
            <img
              src="/images/fenth-logo.jpg"
              alt="Fenth S.A.S"
              className="h-auto w-full max-w-sm object-contain"
            />
          </div>
        )}

        {(financedPurchaseEnabled || loanAccessEnabled) && <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t.homeActionQuestion}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {financedPurchaseEnabled && <button
              type="button"
              onClick={() => onNavigate('pagar-cuota')}
              className="group flex min-h-36 items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-200">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 2v20m5-15H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
              <span className="text-lg font-bold text-slate-900">{t.payInstallment}</span>
            </button>}
            {loanAccessEnabled && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('pagar-prestamo')}
                  className="group flex min-h-36 items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-200">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 2v20m5-15H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </span>
                  <span className="text-lg font-bold text-slate-900">{t.payLoan}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('mis-prestamos')}
                  className="group flex min-h-36 items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 transition group-hover:bg-indigo-200">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 5h16v14H4zM8 9h8m-8 4h5m-5 3h7" />
                    </svg>
                  </span>
                  <span className="text-lg font-bold text-slate-900">{t.myLoans}</span>
                </button>
              </>
            )}
            {financedPurchaseEnabled && <button
              type="button"
              onClick={() => onNavigate('mis-creditos')}
              className="group flex min-h-36 items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 transition group-hover:bg-indigo-200">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 1v5h5M9 14h6m-6 4h6" />
                </svg>
              </span>
              <span className="text-lg font-bold text-slate-900">{t.viewCredits}</span>
            </button>}
            {financedPurchaseEnabled && <button
              type="button"
              onClick={() => onNavigate('certificados')}
              className="group flex min-h-36 items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 transition group-hover:bg-amber-200">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 1v5h5m-9 5 2 2 4-4" />
                </svg>
              </span>
              <span className="text-lg font-bold text-slate-900">{t.viewCertificates}</span>
            </button>}
          </div>
        </section>}
      </section>
    </main>
  )
}

function AdminDashboard({ lang, user, profileName, docusignNotice }) {
  const t = translations[lang]
  const [selectedReport, setSelectedReport] = useState('active_credits')
  const [reports, setReports] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reloadReports, setReloadReports] = useState(0)
  const [confirmingCreditId, setConfirmingCreditId] = useState(null)
  const [paymentResult, setPaymentResult] = useState(null)
  const [docusignConnected, setDocusignConnected] = useState(false)
  const [docusignLoading, setDocusignLoading] = useState(false)
  const [docusignError, setDocusignError] = useState('')
  const [loanAdminData, setLoanAdminData] = useState(null)
  const [loanAdminLoading, setLoanAdminLoading] = useState(true)
  const [loanAdminError, setLoanAdminError] = useState('')
  const [loanAdminRefresh, setLoanAdminRefresh] = useState(0)
  const [loanAccessSavingEmail, setLoanAccessSavingEmail] = useState(null)
  const [loanAccessNotice, setLoanAccessNotice] = useState(null)
  const [whatsAppNotifications, setWhatsAppNotifications] = useState([])
  const [whatsAppLoading, setWhatsAppLoading] = useState(true)
  const [whatsAppError, setWhatsAppError] = useState('')
  const [whatsAppRefresh, setWhatsAppRefresh] = useState(0)
  const [whatsAppRunLoading, setWhatsAppRunLoading] = useState(false)
  const [whatsAppRunNotice, setWhatsAppRunNotice] = useState(null)
  const [financedPurchaseCustomers, setFinancedPurchaseCustomers] = useState([])
  const [financedPurchaseLoading, setFinancedPurchaseLoading] = useState(true)
  const [financedPurchaseError, setFinancedPurchaseError] = useState('')
  const [financedPurchaseRefresh, setFinancedPurchaseRefresh] = useState(0)
  const [financedPurchaseSavingEmail, setFinancedPurchaseSavingEmail] = useState(null)
  const [financedPurchaseNotice, setFinancedPurchaseNotice] = useState(null)
  const displayName = profileName || user.user_metadata?.full_name || user.email

  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0))
  const formatOptionalCOP = value => value === null || value === undefined ? '—' : formatCOP(value)
  const formatInstallmentDate = value => {
    if (!value) return '—'
    const date = new Date(`${String(value).slice(0, 10)}T00:00:00`)
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US')
  }
  const formatDateTime = value => value
    ? new Date(value).toLocaleString(lang === 'es' ? 'es-CO' : 'en-US')
    : '—'

  useEffect(() => {
    let active = true

    const loadReports = async () => {
      setLoading(true)
      setLoadError('')
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data, error } = await supabase.rpc('get_admin_credit_dashboard')
        if (error) throw error
        if (!data || typeof data !== 'object') throw new Error(t.adminReportsError)
        if (active) setReports(data)
      } catch (error) {
        console.error('No se pudieron cargar los informes administrativos:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoading(false)
      }
    }

    loadReports()
    return () => { active = false }
  }, [user?.id, reloadReports, t.supabaseConfigMissing, t.adminReportsError])

  useEffect(() => {
    let active = true

    const loadDocusignStatus = async () => {
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        if (!session?.access_token) throw new Error(t.creditSessionExpired)

        const response = await fetch('/api/docusign/status', {
          headers: { Authorization: `Bearer ${session.access_token}` },
        })
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.error || t.docusignConnectionError)
        if (active) {
          setDocusignConnected(Boolean(result.connected))
          setDocusignError('')
        }
      } catch (error) {
        if (active) {
          setDocusignConnected(false)
          setDocusignError(error?.message || String(error))
        }
      }
    }

    loadDocusignStatus()
    return () => { active = false }
  }, [user?.id, docusignNotice, t.supabaseConfigMissing, t.creditSessionExpired, t.docusignConnectionError])

  useEffect(() => {
    let active = true
    const loadLoanAdminData = async () => {
      setLoanAdminLoading(true)
      setLoanAdminError('')
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data, error } = await supabase.rpc('get_admin_loan_dashboard')
        if (error) throw error
        if (!data || typeof data !== 'object') throw new Error(t.adminReportsError)
        if (active) setLoanAdminData(data)
      } catch (error) {
        console.error('No se pudo cargar el panel administrativo de préstamos:', error)
        if (active) setLoanAdminError(error?.message || String(error))
      } finally {
        if (active) setLoanAdminLoading(false)
      }
    }

    loadLoanAdminData()
    return () => { active = false }
  }, [user?.id, loanAdminRefresh, t.supabaseConfigMissing, t.adminReportsError])

  useEffect(() => {
    let active = true
    const loadWhatsAppNotifications = async () => {
      setWhatsAppLoading(true)
      setWhatsAppError('')
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data, error } = await supabase.rpc('get_admin_whatsapp_notifications')
        if (error) throw error
        if (!Array.isArray(data)) throw new Error(t.adminReportsError)
        if (active) setWhatsAppNotifications(data)
      } catch (error) {
        console.error('No se pudieron cargar las notificaciones de WhatsApp:', error)
        if (active) setWhatsAppError(error?.message || String(error))
      } finally {
        if (active) setWhatsAppLoading(false)
      }
    }

    loadWhatsAppNotifications()
    return () => { active = false }
  }, [user?.id, whatsAppRefresh, t.supabaseConfigMissing, t.adminReportsError])

  useEffect(() => {
    let active = true
    const loadFinancedPurchaseCustomers = async () => {
      setFinancedPurchaseLoading(true)
      setFinancedPurchaseError('')
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data, error } = await supabase.rpc('get_admin_financed_purchase_access')
        if (error) throw error
        if (!Array.isArray(data)) throw new Error(t.adminReportsError)
        if (active) setFinancedPurchaseCustomers(data)
      } catch (error) {
        console.error('No se pudo cargar el acceso administrativo a compra financiada:', error)
        if (active) setFinancedPurchaseError(error?.message || String(error))
      } finally {
        if (active) setFinancedPurchaseLoading(false)
      }
    }

    loadFinancedPurchaseCustomers()
    return () => { active = false }
  }, [user?.id, financedPurchaseRefresh, t.supabaseConfigMissing, t.adminReportsError])

  const connectDocusign = async () => {
    setDocusignLoading(true)
    setDocusignError('')
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError
      if (!session?.access_token) throw new Error(t.creditSessionExpired)

      const response = await fetch('/api/docusign/authorize-url', {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.authorizationUrl) {
        throw new Error(result.error || t.docusignConnectionError)
      }
      window.location.assign(result.authorizationUrl)
    } catch (error) {
      console.error('No se pudo iniciar la autorización de DocuSign:', error)
      setDocusignError(error?.message || String(error))
      setDocusignLoading(false)
    }
  }

  const confirmInstallmentPayment = async credit => {
    if (!credit.next_installment_id || confirmingCreditId !== null) return

    const installment = String(credit.next_installment_number)
    const purchase = String(credit.id_compra)
    const prompt = t.adminConfirmPaymentPrompt
      .replace('{installment}', installment)
      .replace('{purchase}', purchase)
    if (!window.confirm(prompt)) return

    setConfirmingCreditId(credit.id_compra)
    setPaymentResult(null)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { error } = await supabase.rpc('confirm_installment_payment', {
        p_id_plan_pago: credit.next_installment_id,
      })
      if (error) throw error

      setPaymentResult({
        type: 'success',
        message: t.adminPaymentConfirmed
          .replace('{installment}', installment)
          .replace('{purchase}', purchase),
      })
      setReloadReports(version => version + 1)
    } catch (error) {
      console.error('No se pudo confirmar el pago de la cuota:', error)
      setPaymentResult({ type: 'error', message: `${t.adminPaymentError} ${error?.message || String(error)}` })
    } finally {
      setConfirmingCreditId(null)
    }
  }

  const toggleLoanAccess = async customer => {
    const enabled = !customer.loan_access_enabled
    setLoanAccessSavingEmail(customer.email)
    setLoanAccessNotice(null)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { error } = await supabase.rpc('set_customer_loan_access', {
        p_email: customer.email,
        p_enabled: enabled,
      })
      if (error) throw error
      setLoanAccessNotice({ type: 'success', message: t.adminLoanAccessUpdated })
      setLoanAdminRefresh(version => version + 1)
    } catch (error) {
      console.error('No se pudo cambiar el acceso a préstamos del cliente:', error)
      setLoanAccessNotice({
        type: 'error',
        message: `${t.adminLoanAccessError} ${error?.message || String(error)}`,
      })
    } finally {
      setLoanAccessSavingEmail(null)
    }
  }

  const runWhatsAppReminders = async () => {
    setWhatsAppRunLoading(true)
    setWhatsAppRunNotice(null)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError
      if (!session?.access_token) throw new Error(t.creditSessionExpired)

      const response = await fetch('/api/whatsapp/reminders/run', {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || t.adminWhatsAppRunError)
      setWhatsAppRunNotice({
        type: 'success',
        message: t.adminWhatsAppRunSuccess
          .replace('{sent}', String(result.sent || 0))
          .replace('{failed}', String(result.failed || 0)),
      })
      setWhatsAppRefresh(version => version + 1)
    } catch (error) {
      console.error('No se pudieron ejecutar los recordatorios de WhatsApp:', error)
      setWhatsAppRunNotice({
        type: 'error',
        message: `${t.adminWhatsAppRunError} ${error?.message || String(error)}`,
      })
    } finally {
      setWhatsAppRunLoading(false)
    }
  }

  const toggleFinancedPurchaseAccess = async customer => {
    const enabled = !customer.financed_purchase_enabled
    setFinancedPurchaseSavingEmail(customer.email)
    setFinancedPurchaseNotice(null)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { error } = await supabase.rpc('set_customer_financed_purchase_access', {
        p_email: customer.email,
        p_enabled: enabled,
      })
      if (error) throw error
      setFinancedPurchaseNotice({ type: 'success', message: t.adminFinancedPurchaseAccessUpdated })
      setFinancedPurchaseRefresh(version => version + 1)
    } catch (error) {
      console.error('No se pudo cambiar el acceso a compra financiada del cliente:', error)
      setFinancedPurchaseNotice({
        type: 'error',
        message: `${t.adminFinancedPurchaseAccessError} ${error?.message || String(error)}`,
      })
    } finally {
      setFinancedPurchaseSavingEmail(null)
    }
  }

  const reportOptions = [
    { id: 'active_credits', label: t.adminActiveCreditsButton },
    { id: 'closed_credits', label: t.adminClosedCreditsButton },
    { id: 'overdue_credits', label: t.adminOverdueButton },
    { id: 'monthly_interest', label: t.adminInterestButton },
    { id: 'loan_monthly_interest', label: t.adminLoanInterestButton },
    { id: 'whatsapp_notifications', label: t.adminWhatsAppNotificationsButton },
  ]
  const reportColumns = {
    active_credits: [
      { key: 'customer_name', label: t.fullName },
      { key: 'id_compra', label: t.purchaseId },
      { key: 'remaining_principal', label: t.adminRemainingBalance, format: formatCOP },
      { key: 'pending_installments', label: t.adminPendingInstallments },
      { key: 'next_installment_date', label: t.adminNextInstallmentDate, format: formatInstallmentDate },
      { key: 'next_installment_amount', label: t.nextPaymentAmount, format: formatOptionalCOP },
    ],
    closed_credits: [
      { key: 'customer_name', label: t.fullName },
      { key: 'id_compra', label: t.purchaseId },
      { key: 'principal', label: t.purchaseValue, format: formatCOP },
      { key: 'interest_total', label: t.adminInterestTotal, format: formatCOP },
      { key: 'total_with_interest', label: t.adminTotalWithInterest, format: formatCOP },
    ],
    overdue_credits: [
      { key: 'customer_name', label: t.fullName },
      { key: 'overdue_balance', label: t.adminOverdueBalance, format: formatCOP },
      { key: 'days_overdue', label: t.adminDaysOverdue },
    ],
    monthly_interest: [
      { key: 'month', label: t.adminMonth },
      { key: 'interest_total', label: t.adminInterestTotal, format: formatCOP },
    ],
    loan_monthly_interest: [
      { key: 'month', label: t.adminMonth },
      { key: 'interest_total', label: t.adminInterestTotal, format: formatCOP },
    ],
    whatsapp_notifications: [
      { key: 'customer_name', label: t.fullName },
      { key: 'id_compra', label: t.purchaseId },
      { key: 'installment_number', label: t.adminWhatsAppInstallment },
      { key: 'installment_amount', label: t.nextPaymentAmount, format: formatCOP },
      { key: 'due_date', label: t.adminWhatsAppDueDate, format: formatInstallmentDate },
      {
        key: 'status',
        label: t.loanStatus,
        format: value => value === 'sent'
          ? t.adminWhatsAppSent
          : value === 'failed'
            ? t.adminWhatsAppFailed
            : t.adminWhatsAppProcessing,
      },
      { key: 'sent_at', label: t.adminWhatsAppSentAt, format: formatDateTime },
      { key: 'whatsapp_message_id', label: t.adminWhatsAppMessageId },
      { key: 'error_message', label: t.adminWhatsAppError },
    ],
  }
  const selectedRows = selectedReport === 'loan_monthly_interest'
    ? loanAdminData?.monthly_interest || []
    : selectedReport === 'whatsapp_notifications'
      ? whatsAppNotifications
      : reports?.[selectedReport] || []
  const selectedColumns = reportColumns[selectedReport]
  const selectedReportLoading = selectedReport === 'loan_monthly_interest'
    ? loanAdminLoading
    : selectedReport === 'whatsapp_notifications'
      ? whatsAppLoading
      : loading
  const selectedReportError = selectedReport === 'loan_monthly_interest'
    ? loanAdminError
    : selectedReport === 'whatsapp_notifications'
      ? whatsAppError
      : loadError

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-10 sm:px-6 lg:py-14">
      <section className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-indigo-950 sm:text-4xl">
          {t.homeHello} <span className="text-indigo-700">{displayName}</span>
        </h1>

        <section className="mt-6 flex flex-wrap flex-col gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-900">{t.docusignTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.docusignDescription}</p>
            <p role="status" className={`mt-2 text-sm font-semibold ${docusignConnected ? 'text-emerald-700' : 'text-amber-800'}`}>
              {docusignConnected ? t.docusignConnected : t.docusignDisconnected}
            </p>
          </div>
          <button
            type="button"
            onClick={connectDocusign}
            disabled={docusignLoading}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
          >
            {docusignLoading ? t.docusignConnecting : t.docusignConnect}
          </button>
          {docusignError && <p role="alert" className="basis-full rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{t.docusignConnectionError} {docusignError}</p>}
          {docusignNotice && (
            <p role={docusignNotice.type === 'error' ? 'alert' : 'status'} className={`basis-full rounded-lg px-3 py-2 text-sm ${docusignNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>
              {docusignNotice.message}
            </p>
          )}
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: t.adminActiveCredits, value: reports?.active_count },
              { label: t.adminClosedCredits, value: reports?.closed_count },
            ].map(card => (
              <div key={card.label} className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-600">{card.label}</p>
                <p className="mt-2 text-4xl font-extrabold text-indigo-700">
                  {loading ? '…' : loadError ? '—' : Number(card.value || 0)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src="/images/fenth-logo.jpg"
              alt="Fenth S.A.S"
              className="h-auto w-full max-w-sm object-contain"
            />
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{t.adminLoanAccessTitle}</h2>
              <p className="mt-1 text-sm text-slate-600">{t.adminLoanAccessDescription}</p>
            </div>
            <div className="rounded-xl bg-indigo-50 px-5 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-800">{t.adminLoanInterestTotal}</p>
              <p className="mt-1 text-2xl font-extrabold text-indigo-950">
                {loanAdminLoading ? '…' : formatCOP(loanAdminData?.interest_total || 0)}
              </p>
            </div>
          </div>
          {loanAccessNotice && (
            <p
              role={loanAccessNotice.type === 'error' ? 'alert' : 'status'}
              className={`mt-4 rounded-lg p-3 text-sm ${
                loanAccessNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {loanAccessNotice.message}
            </p>
          )}
          {loanAdminLoading && <p role="status" className="mt-4 text-sm text-slate-600">{t.adminLoanUsersLoading}</p>}
          {loanAdminError && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.adminReportsError} {loanAdminError}</p>}
          {!loanAdminLoading && !loanAdminError && loanAdminData?.customers?.length === 0 && (
            <p className="mt-4 text-sm text-slate-500">{t.adminNoData}</p>
          )}
          {!loanAdminLoading && !loanAdminError && loanAdminData?.customers?.length > 0 && (
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.fullName}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.emailLabel}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.idNumberLabel}</th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold">{t.loanStatus}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{t.purchaseActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loanAdminData.customers.map(customer => (
                    <tr key={customer.email}>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{customer.full_name || '—'}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{customer.email}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{customer.cedula}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-center">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          customer.loan_access_enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {customer.loan_access_enabled ? t.adminLoanAccessEnabled : t.adminLoanAccessDisabled}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleLoanAccess(customer)}
                          disabled={loanAccessSavingEmail !== null}
                          className={`rounded-lg px-3 py-2 text-xs font-semibold text-white transition disabled:cursor-wait disabled:opacity-60 ${
                            customer.loan_access_enabled ? 'bg-red-700 hover:bg-red-800' : 'bg-indigo-700 hover:bg-indigo-800'
                          }`}
                        >
                          {loanAccessSavingEmail === customer.email
                            ? t.adminPaymentSaving
                            : customer.loan_access_enabled
                              ? t.adminDisableLoanAccess
                              : t.adminEnableLoanAccess}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{t.adminFinancedPurchaseAccessTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.adminFinancedPurchaseAccessDescription}</p>
          </div>
          {financedPurchaseNotice && (
            <p
              role={financedPurchaseNotice.type === 'error' ? 'alert' : 'status'}
              className={`mt-4 rounded-lg p-3 text-sm ${
                financedPurchaseNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {financedPurchaseNotice.message}
            </p>
          )}
          {financedPurchaseLoading && <p role="status" className="mt-4 text-sm text-slate-600">{t.adminLoanUsersLoading}</p>}
          {financedPurchaseError && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.adminReportsError} {financedPurchaseError}</p>}
          {!financedPurchaseLoading && !financedPurchaseError && financedPurchaseCustomers.length === 0 && (
            <p className="mt-4 text-sm text-slate-500">{t.adminNoData}</p>
          )}
          {!financedPurchaseLoading && !financedPurchaseError && financedPurchaseCustomers.length > 0 && (
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.fullName}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.emailLabel}</th>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.idNumberLabel}</th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold">{t.loanStatus}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{t.purchaseActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {financedPurchaseCustomers.map(customer => (
                    <tr key={customer.email}>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{customer.full_name || '—'}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{customer.email}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">{customer.cedula}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-center">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          customer.financed_purchase_enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {customer.financed_purchase_enabled ? t.adminLoanAccessEnabled : t.adminLoanAccessDisabled}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleFinancedPurchaseAccess(customer)}
                          disabled={financedPurchaseSavingEmail !== null}
                          className={`rounded-lg px-3 py-2 text-xs font-semibold text-white transition disabled:cursor-wait disabled:opacity-60 ${
                            customer.financed_purchase_enabled ? 'bg-red-700 hover:bg-red-800' : 'bg-indigo-700 hover:bg-indigo-800'
                          }`}
                        >
                          {financedPurchaseSavingEmail === customer.email
                            ? t.adminPaymentSaving
                            : customer.financed_purchase_enabled
                              ? t.adminDisableLoanAccess
                              : t.adminEnableLoanAccess}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t.homeActionQuestion}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
            {reportOptions.map(option => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedReport(option.id)}
                aria-pressed={selectedReport === option.id}
                className={`min-h-16 rounded-xl border px-4 py-3 text-left text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-4 focus:ring-indigo-100 ${
                  selectedReport === option.id
                    ? 'border-indigo-700 bg-indigo-700 text-white'
                    : 'border-indigo-100 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="font-bold text-slate-900">
                  {reportOptions.find(option => option.id === selectedReport)?.label}
                </h3>
                {selectedReport === 'monthly_interest' && (
                  <p className="mt-1 text-sm text-slate-500">{t.adminScheduledInterestNote}</p>
                )}
                {selectedReport === 'loan_monthly_interest' && (
                  <p className="mt-1 text-sm text-slate-500">{t.adminLoanInterestNote}</p>
                )}
                {selectedReport === 'whatsapp_notifications' && (
                  <p className="mt-1 text-sm text-slate-500">{t.adminWhatsAppNotificationsDescription}</p>
                )}
              </div>
              {selectedReport === 'whatsapp_notifications' && (
                <button
                  type="button"
                  onClick={runWhatsAppReminders}
                  disabled={whatsAppRunLoading}
                  className="rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
                >
                  {whatsAppRunLoading ? t.adminPaymentSaving : t.adminWhatsAppRunButton}
                </button>
              )}
            </div>
            {whatsAppRunNotice && selectedReport === 'whatsapp_notifications' && (
              <p
                role={whatsAppRunNotice.type === 'error' ? 'alert' : 'status'}
                className={`mx-4 mt-4 rounded-lg p-3 text-sm ${
                  whatsAppRunNotice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'
                }`}
              >
                {whatsAppRunNotice.message}
              </p>
            )}
            {paymentResult && (
              <p
                role={paymentResult.type === 'error' ? 'alert' : 'status'}
                className={`mx-4 mt-4 rounded-lg p-3 text-sm ${
                  paymentResult.type === 'error'
                    ? 'bg-red-50 text-red-700'
                    : 'bg-green-50 text-green-800'
                }`}
              >
                {paymentResult.message}
              </p>
            )}
            {selectedReportLoading && <p role="status" className="px-5 py-4 text-sm text-slate-600">{t.adminReportsLoading}</p>}
            {selectedReportError && <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.adminReportsError} {selectedReportError}</p>}
            {!selectedReportLoading && !selectedReportError && selectedRows.length === 0 && (
              <p className="px-5 py-8 text-center text-sm text-slate-500">{t.adminNoData}</p>
            )}
            {!selectedReportLoading && !selectedReportError && selectedRows.length > 0 && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-50 text-left text-slate-700">
                    <tr>
                      {selectedColumns.map(column => (
                        <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{column.label}</th>
                      ))}
                      {selectedReport === 'active_credits' && (
                        <th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-semibold">{t.purchaseActions}</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedRows.map((row, rowIndex) => (
                      <tr key={`${row.id_compra || row.month || row.customer_name}-${rowIndex}`}>
                        {selectedColumns.map((column, columnIndex) => (
                          <td key={column.key} className={`whitespace-nowrap px-4 py-3 text-slate-700 ${columnIndex > 0 ? 'text-right' : ''}`}>
                            {column.format ? column.format(row[column.key]) : row[column.key] ?? '—'}
                          </td>
                        ))}
                        {selectedReport === 'active_credits' && (
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => confirmInstallmentPayment(row)}
                              disabled={confirmingCreditId !== null || !row.next_installment_id}
                              className="rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {confirmingCreditId === row.id_compra
                                ? t.adminPaymentSaving
                                : row.next_installment_id
                                  ? `${t.adminConfirmPaymentButton} #${row.next_installment_number}`
                                  : t.adminNoPendingInstallment}
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </section>
      </section>
    </main>
  )
}

function LoanSignInPrompt({ lang, onSignIn }) {
  const t = translations[lang]
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
        <p className="text-slate-700">{t.loanSignIn}</p>
        <button type="button" onClick={onSignIn} className="mt-5 rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800">
          {t.signIn}
        </button>
      </section>
    </main>
  )
}

function LoanApplicationPage({ lang, user, onNavigate, onSignIn }) {
  const t = translations[lang]
  const [amount, setAmount] = useState('')
  const [simulation, setSimulation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [requesting, setRequesting] = useState(false)
  const [requestedLoan, setRequestedLoan] = useState(null)
  const [error, setError] = useState('')
  const [requestError, setRequestError] = useState('')
  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)

  const simulateLoan = async event => {
    event.preventDefault()
    setError('')
    setRequestError('')
    setSimulation(null)
    setRequestedLoan(null)
    const principal = Number(amount)
    if (!Number.isSafeInteger(principal) || principal <= 0) {
      setError(t.loanAmountInvalid)
      return
    }

    setLoading(true)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { data, error: simulationError } = await supabase.rpc('simulate_loan', {
        p_valor_prestamo: principal,
      })
      if (simulationError) throw simulationError
      if (!data || !data.Id_prestamo) throw new Error(t.loanSimulationError)
      setSimulation(data)
    } catch (requestError) {
      console.error('No se pudo simular el préstamo:', requestError)
      setError(`${t.loanSimulationError} ${requestError?.message || String(requestError)}`)
    } finally {
      setLoading(false)
    }
  }

  const requestLoan = async () => {
    if (!simulation || requesting || requestedLoan) return
    setRequesting(true)
    setRequestError('')
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { data, error: requestFailure } = await supabase.rpc('request_loan', {
        p_id_prestamo: simulation.Id_prestamo,
      })
      if (requestFailure) throw requestFailure
      if (!data || !data.Id_prestamo) throw new Error(t.loanRequestError)
      setRequestedLoan(data)
    } catch (requestFailure) {
      console.error('No se pudo registrar la solicitud del préstamo:', requestFailure)
      setRequestError(`${t.loanRequestError} ${requestFailure?.message || String(requestFailure)}`)
    } finally {
      setRequesting(false)
    }
  }

  if (!user) return <LoanSignInPrompt lang={lang} onSignIn={onSignIn} />

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm sm:p-9">
        <h1 className="text-3xl font-extrabold text-slate-900">{t.loanSimulationTitle}</h1>
        <p className="mt-2 text-sm text-slate-600">{t.loanSimulationDescription}</p>
        <form onSubmit={simulateLoan} className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-sm">
            <label htmlFor="loan-value" className="mb-1.5 block text-sm font-semibold text-slate-800">{t.loanValue}</label>
            <input
              id="loan-value"
              type="number"
              min="1"
              step="1"
              required
              value={amount}
              disabled={loading || requesting}
              onChange={event => {
                setAmount(event.target.value)
                setSimulation(null)
                setRequestedLoan(null)
                setError('')
                setRequestError('')
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <button type="submit" disabled={loading || requesting} className="rounded-lg bg-indigo-700 px-5 py-2.5 font-bold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60">
            {loading ? t.loanSimulating : t.loanSimulate}
          </button>
        </form>
        {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {simulation && (
          <section aria-labelledby="loan-simulation-result" className="mt-8">
            <h2 id="loan-simulation-result" className="text-xl font-bold text-slate-900">
              {requestedLoan ? t.loanRequestSuccess : t.loanSimulationReady}
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">{t.loanId}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{t.loanValue}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{t.loanInterestValue}</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">{t.loanTotalValue}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {simulation.Id_prestamo}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">{formatCOP(simulation.Valor_prestamo)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">{formatCOP(simulation.Valor_interes)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900">{formatCOP(simulation.Valor_total)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {requestError && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{requestError}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              {!requestedLoan && (
                <button
                  type="button"
                  onClick={requestLoan}
                  disabled={requesting}
                  className="rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
                >
                  {requesting ? t.loanRequesting : t.loanRequestButton}
                </button>
              )}
              {requestedLoan && (
                <>
                  <button type="button" onClick={() => onNavigate('pagar-prestamo')} className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">{t.payLoan}</button>
                  <button type="button" onClick={() => onNavigate('mis-prestamos')} className="rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-50">{t.myLoans}</button>
                </>
              )}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}

function LoanPaymentPage({ lang, user, profileName, onNavigate, onSignIn }) {
  const t = translations[lang]
  const [loans, setLoans] = useState([])
  const [amounts, setAmounts] = useState({})
  const [loading, setLoading] = useState(true)
  const [savingLoanId, setSavingLoanId] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [notice, setNotice] = useState(null)
  const [refreshVersion, setRefreshVersion] = useState(0)
  const displayName = profileName || user?.user_metadata?.full_name || user?.email
  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)

  useEffect(() => {
    let active = true
    const loadLoans = async () => {
      setLoading(true)
      setLoadError('')
      try {
        if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('cedula')
          .ilike('email', user.email.trim())
          .maybeSingle()
        if (profileError) throw profileError
        if (!profile?.cedula) {
          if (active) setLoans([])
          return
        }

        const { data, error } = await supabase
          .from('Prestamos')
          .select('*')
          .eq('Cedula_cliente', profile.cedula)
          .eq('Estado', 'Activo')
          .gt('total_capital', 0)
          .order('Id_prestamo', { ascending: false })
        if (error) throw error
        if (active) setLoans(data || [])
      } catch (requestError) {
        console.error('No se pudieron cargar los préstamos para pagar:', requestError)
        if (active) setLoadError(requestError?.message || String(requestError))
      } finally {
        if (active) setLoading(false)
      }
    }
    loadLoans()
    return () => { active = false }
  }, [user?.id, user?.email, refreshVersion, t.supabaseConfigMissing])

  const submitPayment = async (event, loan) => {
    event.preventDefault()
    setNotice(null)
    const amount = Number(amounts[loan.Id_prestamo] ?? loan.Valor_interes)
    const interest = Number(loan.Valor_interes)
    const maxPayment = interest + Number(loan.total_capital)
    if (!Number.isSafeInteger(amount) || amount < interest || amount > maxPayment) {
      setNotice({ type: 'error', message: t.loanPaymentRangeInvalid })
      return
    }

    setSavingLoanId(loan.Id_prestamo)
    try {
      if (!supabase) throw new Error(t.supabaseConfigMissing)
      const { error } = await supabase.rpc('record_loan_payment', {
        p_id_prestamo: loan.Id_prestamo,
        p_valor_pago: amount,
      })
      if (error) throw error
      setNotice({ type: 'success', message: t.loanPaymentSuccess })
      setRefreshVersion(version => version + 1)
      setAmounts(current => ({ ...current, [loan.Id_prestamo]: '' }))
    } catch (requestError) {
      console.error('No se pudo registrar el pago del préstamo:', requestError)
      setNotice({ type: 'error', message: requestError?.message || String(requestError) })
    } finally {
      setSavingLoanId(null)
    }
  }

  if (!user) return <LoanSignInPrompt lang={lang} onSignIn={onSignIn} />

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">
      <section className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xl text-slate-700">{t.homeHello} <span className="font-bold text-slate-950">{displayName}</span></p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">{t.loanPaymentTitle}</h1>
            <p className="mt-2 text-sm text-slate-600">{t.loanPaymentDescription}</p>
          </div>
          <button type="button" onClick={() => onNavigate('home')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">{t.paymentPageBack}</button>
        </header>
        <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{t.loanPaymentDisclaimer}</p>
        {loading && <p role="status" className="mt-6 text-sm text-slate-600">{t.paymentLoading}</p>}
        {loadError && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{t.loanLoadError} {loadError}</p>}
        {notice && <p role={notice.type === 'error' ? 'alert' : 'status'} className={`mt-5 rounded-lg p-4 text-sm ${notice.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>{notice.message}</p>}
        {!loading && !loadError && loans.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-slate-600">{t.loanPaymentNoLoans}</div>
        )}
        {!loading && !loadError && loans.length > 0 && (
          <div className="mt-6 space-y-4">
            {loans.map(loan => {
              const loanId = loan.Id_prestamo
              const interest = Number(loan.Valor_interes)
              const maxPayment = interest + Number(loan.total_capital)
              return (
                <article key={loanId} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="grid gap-3 text-sm sm:grid-cols-3">
                    <p className="font-semibold text-slate-900">{t.loanId}: #{loanId}</p>
                    <p className="text-slate-700">{t.loanCapital}: <strong>{formatCOP(loan.total_capital)}</strong></p>
                    <p className="text-slate-700">{t.loanCurrentInterest}: <strong>{formatCOP(interest)}</strong></p>
                  </div>
                  <form onSubmit={event => submitPayment(event, loan)} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="w-full sm:max-w-xs">
                      <label htmlFor={`loan-payment-${loanId}`} className="mb-1 block text-sm font-semibold text-slate-800">{t.loanPaymentAmount}</label>
                      <input
                        id={`loan-payment-${loanId}`}
                        type="number"
                        min={interest}
                        max={maxPayment}
                        step="1"
                        required
                        value={amounts[loanId] ?? String(interest)}
                        onChange={event => setAmounts(current => ({ ...current, [loanId]: event.target.value }))}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                      />
                      <p className="mt-1 text-xs text-slate-500">
                        {t.loanPrincipalContribution}: {formatCOP(Math.max(0, Number(amounts[loanId] ?? interest) - interest))}
                      </p>
                    </div>
                    <button type="button" onClick={() => setAmounts(current => ({ ...current, [loanId]: String(interest) }))} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">{t.loanCurrentInterest}</button>
                    <button type="button" onClick={() => setAmounts(current => ({ ...current, [loanId]: String(maxPayment) }))} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">{t.paymentTotal}</button>
                    <button type="submit" disabled={savingLoanId !== null} className="rounded-lg bg-emerald-700 px-5 py-2.5 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
                      {savingLoanId === loanId ? t.loanPaymentSaving : t.loanPaymentSubmit}
                    </button>
                  </form>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

function MyLoansPage({ lang, user, onNavigate, onSignIn }) {
  const t = translations[lang]
  const [loans, setLoans] = useState([])
  const [selectedLoanId, setSelectedLoanId] = useState('')
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingPayments, setLoadingPayments] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [paymentsError, setPaymentsError] = useState('')
  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
  const formatDate = value => {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US')
  }

  useEffect(() => {
    let active = true
    const loadLoans = async () => {
      setLoading(true)
      setLoadError('')
      try {
        if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('cedula')
          .ilike('email', user.email.trim())
          .maybeSingle()
        if (profileError) throw profileError
        if (!profile?.cedula) {
          if (active) setLoans([])
          return
        }
        const { data, error } = await supabase
          .from('Prestamos')
          .select('*')
          .eq('Cedula_cliente', profile.cedula)
          .neq('Estado', 'Simulado')
          .order('Id_prestamo', { ascending: false })
        if (error) throw error
        if (active) setLoans(data || [])
      } catch (requestError) {
        console.error('No se pudieron cargar los préstamos del usuario:', requestError)
        if (active) setLoadError(requestError?.message || String(requestError))
      } finally {
        if (active) setLoading(false)
      }
    }
    loadLoans()
    return () => { active = false }
  }, [user?.id, user?.email, t.supabaseConfigMissing])

  useEffect(() => {
    if (!loans.length) {
      setSelectedLoanId('')
      return
    }
    if (!loans.some(loan => String(loan.Id_prestamo) === selectedLoanId)) {
      setSelectedLoanId(String(loans[0].Id_prestamo))
    }
  }, [loans, selectedLoanId])

  useEffect(() => {
    if (!selectedLoanId) {
      setPayments([])
      setPaymentsError('')
      return undefined
    }
    let active = true
    const loadPayments = async () => {
      setLoadingPayments(true)
      setPaymentsError('')
      try {
        if (!supabase) throw new Error(t.supabaseConfigMissing)
        const { data, error } = await supabase
          .from('Prestamo_pagos')
          .select('*')
          .eq('Id_prestamo', selectedLoanId)
          .order('numero_pago', { ascending: true })
        if (error) throw error
        if (active) setPayments(data || [])
      } catch (requestError) {
        console.error('No se pudo cargar el historial del préstamo:', requestError)
        if (active) setPaymentsError(requestError?.message || String(requestError))
      } finally {
        if (active) setLoadingPayments(false)
      }
    }
    loadPayments()
    return () => { active = false }
  }, [selectedLoanId, t.supabaseConfigMissing])

  if (!user) return <LoanSignInPrompt lang={lang} onSignIn={onSignIn} />

  const selectedLoan = loans.find(loan => String(loan.Id_prestamo) === selectedLoanId)
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-7xl rounded-2xl bg-white p-6 shadow-sm sm:p-9">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-slate-900">{t.myLoans}</h1>
          <button type="button" onClick={() => onNavigate('home')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">{t.paymentPageBack}</button>
        </header>
        {loading && <p role="status" className="mt-6 text-sm text-slate-600">{t.paymentLoading}</p>}
        {loadError && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{t.loanLoadError} {loadError}</p>}
        {!loading && !loadError && loans.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <p className="text-slate-600">{t.loanNoLoans}</p>
            <button type="button" onClick={() => onNavigate('prestamos')} className="mt-4 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800">{t.loanSimulate}</button>
          </div>
        )}
        {!loading && !loadError && loans.length > 0 && (
          <>
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-slate-700">
                  <tr>
                    <th scope="col" className="px-3 py-3 font-semibold">{t.loanId}</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanValue}</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanInterestRate}</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanCapital}</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanInterestValue}</th>
                    <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanPaidInterestTotal}</th>
                    <th scope="col" className="px-3 py-3 text-center font-semibold">{t.loanPaymentCount}</th>
                    <th scope="col" className="px-3 py-3 text-center font-semibold">{t.loanStatus}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loans.map(loan => (
                    <tr
                      key={loan.Id_prestamo}
                      onClick={() => setSelectedLoanId(String(loan.Id_prestamo))}
                      className={`cursor-pointer ${String(loan.Id_prestamo) === selectedLoanId ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
                    >
                      <td className="whitespace-nowrap px-3 py-3 font-semibold text-indigo-800">
                        <button type="button" onClick={() => setSelectedLoanId(String(loan.Id_prestamo))} className="underline decoration-indigo-300 underline-offset-2">{loan.Id_prestamo}</button>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(loan.Valor_prestamo)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{Number(loan.Interes) * 100}%</td>
                      <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(loan.total_capital)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(loan.Valor_interes)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(loan.total_intereses)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-center text-slate-700">{loan.numero_pagos}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-center">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${loan.Estado === 'Pagado' ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-800'}`}>
                          {loan.Estado === 'Pagado' ? t.loanPaid : t.loanActive}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {selectedLoan && (
              <section aria-labelledby="loan-history-title" className="mt-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 id="loan-history-title" className="text-xl font-bold text-slate-900">{t.loanHistoryTitle} · #{selectedLoan.Id_prestamo}</h2>
                    <p className="mt-1 text-sm text-slate-600">{t.loanCapital}: {formatCOP(selectedLoan.total_capital)} · {t.loanPaymentCount}: {selectedLoan.numero_pagos}</p>
                  </div>
                  <button type="button" onClick={() => onNavigate('pagar-prestamo')} disabled={selectedLoan.Estado !== 'Activo'} className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">{t.payLoan}</button>
                </div>
                {loadingPayments && <p role="status" className="mt-4 text-sm text-slate-600">{t.paymentLoading}</p>}
                {paymentsError && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.loanLoadError} {paymentsError}</p>}
                {!loadingPayments && !paymentsError && payments.length === 0 && <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">{t.loanNoPayments}</p>}
                {!loadingPayments && !paymentsError && payments.length > 0 && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200 text-sm">
                      <thead className="bg-slate-50 text-left text-slate-700">
                        <tr>
                          <th scope="col" className="px-3 py-3 font-semibold">{t.loanPaymentNumber}</th>
                          <th scope="col" className="px-3 py-3 font-semibold">{t.loanPaymentDate}</th>
                          <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanPaymentAmount}</th>
                          <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanPaymentPaidInterest}</th>
                          <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanPrincipalPaid}</th>
                          <th scope="col" className="px-3 py-3 text-right font-semibold">{t.loanBalanceAfterPayment}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {payments.map(payment => (
                          <tr key={payment.Id_pago}>
                            <td className="whitespace-nowrap px-3 py-3 text-slate-900">{payment.numero_pago}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-slate-700">{formatDate(payment.fecha_pago)}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-right text-slate-900">{formatCOP(payment.valor_pago)}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(payment.valor_interes)}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(payment.abono_capital)}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-right text-slate-700">{formatCOP(payment.saldo_capital)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </section>
    </main>
  )
}

function InstallmentPaymentPage({ lang, user, profileName, initialPurchaseId, onNavigate }) {
  const t = translations[lang]
  const [credits, setCredits] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [selectedCreditIds, setSelectedCreditIds] = useState(new Set())
  const [selectedInstallmentIds, setSelectedInstallmentIds] = useState(new Set())
  const [expandedCreditIds, setExpandedCreditIds] = useState(new Set())
  const [paymentType, setPaymentType] = useState('minimum')
  const [notice, setNotice] = useState('')
  const displayName = profileName || user.user_metadata?.full_name || user.email

  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)

  const formatDate = value => {
    if (!value) return '—'
    const date = new Date(`${value}T00:00:00`)
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US')
  }

  const isInArrears = credit => (
    Number(credit.dias_mora) > 0
    || /mora|vencid/i.test(String(credit.estado_compra || ''))
  )

  useEffect(() => {
    let active = true

    const loadCreditsAndInstallments = async () => {
      setLoading(true)
      setLoadError('')

      try {
        if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('cedula')
          .ilike('email', user.email.trim())
          .maybeSingle()

        if (profileError) throw profileError
        if (!profile?.cedula) {
          if (active) setCredits([])
          return
        }

        const { data: purchases, error: purchasesError } = await supabase
          .from('Compra')
          .select('id_compra, estado_compra, dias_mora, cuotas_compra, cuotas_pagadas')
          .eq('cedula', profile.cedula)
          .order('id_compra', { ascending: false })

        if (purchasesError) throw purchasesError

        const activePurchases = (purchases || []).filter(purchase => {
          const status = String(purchase.estado_compra || '')
          const isClosed = /pagad|cancel|terminad|cerrad|rechaz|inactiv/i.test(status)
          return !isClosed && !/firma/i.test(status)
            && Number(purchase.cuotas_compra) > Number(purchase.cuotas_pagadas || 0)
        })

        if (!activePurchases.length) {
          if (active) setCredits([])
          return
        }

        const { data: installments, error: installmentsError } = await supabase
          .from('Plan_pagos')
          .select('id_plan_pago, id_compra, fecha_cuota, cuota, valor_cuota, valor_interes, valor_capital, Saldo')
          .in('id_compra', activePurchases.map(purchase => purchase.id_compra))
          .order('cuota', { ascending: true })

        if (installmentsError) throw installmentsError

        const today = new Date()
        const todayString = [
          today.getFullYear(),
          String(today.getMonth() + 1).padStart(2, '0'),
          String(today.getDate()).padStart(2, '0'),
        ].join('-')
        const installmentsByPurchase = new Map()
        for (const installment of installments || []) {
          const purchaseId = String(installment.id_compra)
          const schedule = installmentsByPurchase.get(purchaseId) || []
          schedule.push(installment)
          installmentsByPurchase.set(purchaseId, schedule)
        }

        const creditsWithPendingInstallments = activePurchases.map(purchase => {
          const paidInstallments = Number(purchase.cuotas_pagadas || 0)
          const pendingInstallments = (installmentsByPurchase.get(String(purchase.id_compra)) || [])
            .filter(installment => Number(installment.cuota) > paidInstallments)
          const overdueInstallments = pendingInstallments.filter(installment => installment.fecha_cuota <= todayString)
          const minimumInstallments = overdueInstallments.length > 0
            ? overdueInstallments
            : pendingInstallments.slice(0, 1)

          return {
            ...purchase,
            pendingInstallments,
            minimumInstallments,
            minimumAmount: minimumInstallments.reduce((total, installment) => total + Number(installment.valor_cuota || 0), 0),
            outstandingAmount: pendingInstallments.reduce((total, installment) => total + Number(installment.valor_cuota || 0), 0),
          }
        })

        if (active) setCredits(creditsWithPendingInstallments)
      } catch (error) {
        console.error('No se pudieron cargar las cuotas para pagar:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoading(false)
      }
    }

    loadCreditsAndInstallments()
    return () => { active = false }
  }, [user?.id, user?.email, t.supabaseConfigMissing])

  useEffect(() => {
    if (initialPurchaseId === null || initialPurchaseId === undefined || credits.length === 0) return
    const credit = credits.find(item => String(item.id_compra) === String(initialPurchaseId))
    if (!credit) return

    setSelectedCreditIds(new Set([credit.id_compra]))
    setSelectedInstallmentIds(new Set(credit.minimumInstallments.map(installment => installment.id_plan_pago)))
    setExpandedCreditIds(new Set([credit.id_compra]))
    setPaymentType('minimum')
  }, [credits, initialPurchaseId])

  const selectedCredits = credits.filter(credit => selectedCreditIds.has(credit.id_compra))
  const minimumTotal = selectedCredits.reduce((total, credit) => total + credit.minimumAmount, 0)
  const fullPaymentTotal = selectedCredits.reduce((total, credit) => total + credit.outstandingAmount, 0)
  const selectedInstallmentTotal = selectedCredits.reduce((total, credit) => (
    total + credit.pendingInstallments
      .filter(installment => selectedInstallmentIds.has(installment.id_plan_pago))
      .reduce((installmentTotal, installment) => installmentTotal + Number(installment.valor_cuota || 0), 0)
  ), 0)
  const paymentAmount = paymentType === 'minimum'
    ? minimumTotal
    : paymentType === 'total'
      ? fullPaymentTotal
      : selectedInstallmentTotal
  const allCreditsSelected = credits.length > 0 && selectedCreditIds.size === credits.length
  const arrearsCount = credits.filter(isInArrears).length
  const upToDateCount = credits.length - arrearsCount

  const toggleCredit = creditId => {
    setNotice('')
    const credit = credits.find(item => item.id_compra === creditId)
    if (!credit) return

    const isSelected = selectedCreditIds.has(creditId)
    setSelectedInstallmentIds(current => {
      const next = new Set(current)
      const installmentIds = credit.pendingInstallments.map(installment => installment.id_plan_pago)
      if (isSelected) {
        installmentIds.forEach(installmentId => next.delete(installmentId))
      } else {
        credit.minimumInstallments.forEach(installment => next.add(installment.id_plan_pago))
      }
      return next
    })
    setSelectedCreditIds(current => {
      const next = new Set(current)
      if (isSelected) next.delete(creditId)
      else next.add(creditId)
      return next
    })
    setPaymentType('selected')
  }

  const toggleAllCredits = () => {
    setNotice('')
    if (allCreditsSelected) {
      setSelectedCreditIds(new Set())
      setSelectedInstallmentIds(new Set())
      setPaymentType('minimum')
      return
    }

    setSelectedCreditIds(new Set(credits.map(credit => credit.id_compra)))
    setSelectedInstallmentIds(new Set(credits.flatMap(credit => (
      credit.minimumInstallments.map(installment => installment.id_plan_pago)
    ))))
    setPaymentType('minimum')
  }

  const toggleInstallment = (credit, installmentId) => {
    setNotice('')
    const isSelected = selectedInstallmentIds.has(installmentId)
    setSelectedInstallmentIds(current => {
      const next = new Set(current)
      if (isSelected) next.delete(installmentId)
      else next.add(installmentId)
      return next
    })
    setSelectedCreditIds(current => {
      const next = new Set(current)
      const hasAnySelected = credit.pendingInstallments.some(installment => (
        installment.id_plan_pago === installmentId
          ? !isSelected
          : selectedInstallmentIds.has(installment.id_plan_pago)
      ))
      if (hasAnySelected) next.add(credit.id_compra)
      else next.delete(credit.id_compra)
      return next
    })
    setPaymentType('selected')
  }

  const setInstallmentCount = (credit, value) => {
    const parsedCount = Number(value)
    if (!Number.isFinite(parsedCount)) return
    const count = Math.max(0, Math.min(credit.pendingInstallments.length, Math.trunc(parsedCount)))
    const installmentIds = credit.pendingInstallments
      .slice(0, count)
      .map(installment => installment.id_plan_pago)

    setSelectedInstallmentIds(current => {
      const next = new Set(current)
      credit.pendingInstallments.forEach(installment => next.delete(installment.id_plan_pago))
      installmentIds.forEach(installmentId => next.add(installmentId))
      return next
    })
    setSelectedCreditIds(current => {
      const next = new Set(current)
      if (count > 0) next.add(credit.id_compra)
      else next.delete(credit.id_compra)
      return next
    })
    setPaymentType('selected')
    setNotice('')
  }

  const selectPaymentType = type => {
    setPaymentType(type)
    setNotice('')
    if (type !== 'minimum' && type !== 'total') return

    setSelectedInstallmentIds(new Set(selectedCredits.flatMap(credit => {
      const installments = type === 'minimum'
        ? credit.minimumInstallments
        : credit.pendingInstallments
      return installments.map(installment => installment.id_plan_pago)
    })))
  }

  const toggleExpanded = creditId => {
    setExpandedCreditIds(current => {
      const next = new Set(current)
      if (next.has(creditId)) next.delete(creditId)
      else next.add(creditId)
      return next
    })
  }

  const selectedInstallmentCount = credit => {
    return credit.pendingInstallments.filter(installment => (
      selectedInstallmentIds.has(installment.id_plan_pago)
    )).length
  }

  const handleContinue = () => {
    setNotice('')
    if (selectedCredits.length === 0) {
      setNotice(t.paymentSelectionRequired)
      return
    }
    if (paymentAmount <= 0) {
      setNotice(t.paymentAmountInvalid)
      return
    }
    setNotice(t.paymentGatewayUnavailable)
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xl text-slate-700">{t.homeHello} <span className="font-bold text-slate-950">{displayName}</span></p>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{t.paymentPageTitle}</h1>
          </div>
          <button type="button" onClick={() => onNavigate('home')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            {t.paymentPageBack}
          </button>
        </div>

        {loading && <p role="status" className="mt-8 text-sm text-slate-600">{t.paymentLoading}</p>}
        {loadError && <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">{t.paymentLoadError} {loadError}</p>}
        {!loading && !loadError && credits.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-slate-600">
            {t.paymentNoCredits}
          </div>
        )}

        {!loading && !loadError && credits.length > 0 && (
          <>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <label className="inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-800">
                <input
                  type="checkbox"
                  checked={allCreditsSelected}
                  onChange={toggleAllCredits}
                  className="h-5 w-5 rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
                />
                {t.paymentSelectAll} ({credits.length})
              </label>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700">
                <span>{t.paymentCreditStatus}</span>
                <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-red-600" />{t.creditInArrears}: {arrearsCount}</span>
                <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-blue-800" />{t.creditUpToDate}: {upToDateCount}</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {credits.map(credit => {
                const isSelected = selectedCreditIds.has(credit.id_compra)
                const isExpanded = expandedCreditIds.has(credit.id_compra)

                return (
                  <article key={credit.id_compra} className={`overflow-hidden rounded-xl border transition ${isSelected ? 'border-indigo-300 bg-indigo-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
                    <div className="grid gap-4 p-4 lg:grid-cols-[auto_minmax(10rem,1.4fr)_minmax(9rem,1fr)_minmax(8rem,.8fr)_minmax(9rem,1fr)_auto] lg:items-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleCredit(credit.id_compra)}
                        aria-label={`${t.paymentSelectCredit} ${credit.id_compra}`}
                        className="h-5 w-5 rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
                      />
                      <span className="font-semibold text-slate-900">{t.purchaseId} #{credit.id_compra}</span>
                      <span className="text-sm text-slate-700">
                        {t.paymentMinimumValue} <strong className="text-slate-950">{formatCOP(credit.minimumAmount)}</strong>
                      </span>
                      <span className="inline-flex items-center gap-2 text-sm text-slate-700">
                        <span className={`h-3 w-3 rounded-full ${isInArrears(credit) ? 'bg-red-600' : 'bg-blue-800'}`} />
                        {isInArrears(credit) ? t.creditInArrears : t.creditUpToDate}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
                        <label htmlFor={`payment-count-${credit.id_compra}`}>{t.paymentSelectedInstallments}</label>
                        <input
                          id={`payment-count-${credit.id_compra}`}
                          type="number"
                          min="0"
                          max={credit.pendingInstallments.length}
                          step="1"
                          value={selectedInstallmentCount(credit)}
                          onChange={event => setInstallmentCount(credit, event.target.value)}
                          aria-label={`${t.paymentInstallmentCount} ${credit.id_compra}`}
                          disabled={credit.pendingInstallments.length === 0}
                          className="w-16 rounded-md border border-slate-300 px-2 py-1 text-center font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                        />
                        <span className="text-xs text-slate-500">/ {credit.pendingInstallments.length}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleExpanded(credit.id_compra)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100"
                      >
                        {t.paymentViewInstallments}
                        <svg className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="border-t border-slate-200 bg-white px-4 py-3">
                        {credit.pendingInstallments.length === 0 ? (
                          <p className="text-sm text-slate-500">{t.creditsPlanEmpty}</p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                              <thead className="text-left text-xs uppercase text-slate-500">
                                <tr>
                                  <th className="px-3 py-2 font-semibold">{t.installmentNumber}</th>
                                  <th className="px-3 py-2 font-semibold">{t.installmentDueDate}</th>
                                  <th className="px-3 py-2 text-right font-semibold">{t.installmentAmount}</th>
                                  <th className="px-3 py-2 text-right font-semibold">{t.installmentBalance}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {credit.pendingInstallments.map(installment => (
                                  <tr key={installment.id_plan_pago}>
                                    <td className="whitespace-nowrap px-3 py-2 text-slate-800">
                                      <label className="inline-flex cursor-pointer items-center gap-2">
                                        <input
                                          type="checkbox"
                                          checked={selectedInstallmentIds.has(installment.id_plan_pago)}
                                          onChange={() => toggleInstallment(credit, installment.id_plan_pago)}
                                          aria-label={`${t.paymentSelectInstallment} ${installment.cuota}`}
                                          className="h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
                                        />
                                        <span>{installment.cuota}</span>
                                      </label>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-2 text-slate-700">{formatDate(installment.fecha_cuota)}</td>
                                    <td className="whitespace-nowrap px-3 py-2 text-right text-slate-800">{formatCOP(installment.valor_cuota)}</td>
                                    <td className="whitespace-nowrap px-3 py-2 text-right text-slate-700">{formatCOP(installment.Saldo)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <section className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-900">{t.paymentChooseAmount}</h2>
                <p className="text-sm text-slate-600">{t.homeTotal}: <strong className="text-lg text-slate-950">{formatCOP(paymentAmount)}</strong></p>
              </div>
              <fieldset className="mt-4 space-y-2">
                <legend className="sr-only">{t.paymentChooseAmount}</legend>
                {[
                  { value: 'selected', label: t.paymentSelectedAmount, amount: selectedInstallmentTotal },
                  { value: 'minimum', label: t.paymentMinimum, amount: minimumTotal },
                  { value: 'total', label: t.paymentTotal, amount: fullPaymentTotal },
                ].map(option => (
                  <label key={option.value} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 transition ${paymentType === option.value ? 'border-indigo-300 bg-indigo-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
                    <span className="inline-flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment-type"
                        value={option.value}
                        checked={paymentType === option.value}
                        onChange={() => selectPaymentType(option.value)}
                        className="h-4 w-4 border-slate-300 text-indigo-700 focus:ring-indigo-500"
                      />
                      <span className="text-sm font-medium text-slate-800">{option.label}</span>
                    </span>
                    <strong className="text-sm text-slate-900">{formatCOP(option.amount)}</strong>
                  </label>
                ))}
              </fieldset>

              <div className="mt-6 flex flex-col items-end gap-3">
                {notice && <p role="status" className="w-full rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">{notice}</p>}
                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={loading || loadError || selectedCredits.length === 0 || paymentAmount <= 0}
                  className="rounded-full bg-green-500 px-7 py-3 font-bold text-slate-950 shadow-sm transition hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t.paymentContinue}
                </button>
              </div>
            </section>
          </>
        )}
      </section>
    </main>
  )
}

function CertificatesPage({ lang, user, profileName, onNavigate }) {
  const t = translations[lang]
  const [certificate, setCertificate] = useState(null)
  const [certificateNotice, setCertificateNotice] = useState('')
  const [certificateIdentity, setCertificateIdentity] = useState(null)
  const [closedCredits, setClosedCredits] = useState([])
  const [selectedClosedCreditId, setSelectedClosedCreditId] = useState('')
  const [checkingCredits, setCheckingCredits] = useState(false)
  const [certificateError, setCertificateError] = useState('')
  const certificates = [
    { id: 'general', label: t.certificateGeneral },
    { id: 'credit', label: t.certificateCredit },
    { id: 'debt', label: t.certificateDebt },
  ]

  const issuedDate = certificate
    ? new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(certificate.issuedAt)
    : ''
  const certificateTitle = certificate?.type === 'credit'
    ? t.certificateCredit
    : certificate?.type === 'debt'
      ? t.certificateDebt
      : t.certificatePreviewTitle
  const certificateStatement = certificate?.type === 'credit'
    ? t.certificateCreditStatement
    : certificate?.type === 'debt'
      ? t.certificateDebtStatement
      : t.certificateStatement

  const formatCOP = value => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0))

  const formatPurchaseDate = value => {
    if (!value) return '—'
    const date = new Date(`${value}T00:00:00`)
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US')
  }

  const certificateDetails = certificate ? [
    { label: t.certificateHolder, value: certificate.name },
    { label: t.certificateIdentification, value: certificate.identification },
    ...(certificate.type === 'credit' ? [
      { label: t.certificatePurchaseId, value: `#${certificate.credit.id}` },
      { label: t.certificatePurchaseDate, value: formatPurchaseDate(certificate.credit.purchaseDate) },
      { label: t.certificateCreditAmount, value: formatCOP(certificate.credit.principal) },
      { label: t.certificateCreditInterest, value: formatCOP(certificate.credit.interest) },
      { label: t.certificateCreditTotal, value: formatCOP(certificate.credit.principal + certificate.credit.interest) },
    ] : []),
    ...(certificate.type === 'debt' ? [
      { label: t.certificateTotalDebt, value: formatCOP(certificate.credits.reduce((total, credit) => total + credit.remainingBalance, 0)) },
    ] : []),
    { label: t.certificateIssueDate, value: issuedDate },
  ] : []

  const loadCertificateIdentity = async () => {
    if (!supabase || !user?.email) throw new Error(t.supabaseConfigMissing)

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('cedula, full_name')
      .ilike('email', user.email.trim())
      .maybeSingle()

    if (error) throw error
    const identification = String(profile?.cedula ?? '').trim()
    const name = String(profile?.full_name || profileName || user.user_metadata?.full_name || '').trim()
    if (!identification || !name) throw new Error(t.certificateProfileIncomplete)

    return { cedula: profile.cedula, identification, name }
  }

  const handleCertificateRequest = async selected => {
    setCertificateError('')
    setCertificate(null)
    setCertificateNotice('')
    setClosedCredits([])
    setSelectedClosedCreditId('')
    setCertificateIdentity(null)

    setCheckingCredits(true)
    try {
      const identity = await loadCertificateIdentity()

      const { data: credits, error: creditsError } = await supabase
        .from('Compra')
        .select('id_compra, fecha_compra, valor_compra, interes_compra, estado_compra, cuotas_compra, cuotas_pagadas')
        .eq('cedula', identity.cedula)
        .order('id_compra', { ascending: false })

      if (creditsError) throw creditsError

      if (selected.id === 'credit') {
        const fullyPaidCredits = (credits || []).filter(credit => (
          /pagad/i.test(String(credit.estado_compra || ''))
          && Number(credit.cuotas_compra) > 0
          && Number(credit.cuotas_pagadas || 0) >= Number(credit.cuotas_compra)
        ))
        setCertificateIdentity(identity)
        setClosedCredits(fullyPaidCredits)
        if (fullyPaidCredits.length === 0) setCertificateNotice('no-closed-credits')
        return
      }

      const activeCredits = (credits || []).filter(credit => {
        const status = String(credit.estado_compra || '')
        const isClosed = /pagad|cancel|terminad|cerrad|rechaz|inactiv/i.test(status)
        if (isClosed || /firma/i.test(status)) return false

        const totalInstallments = Number(credit.cuotas_compra)
        const paidInstallments = Number(credit.cuotas_pagadas || 0)
        if (
          !Number.isInteger(totalInstallments)
          || totalInstallments < 1
          || !Number.isInteger(paidInstallments)
          || paidInstallments < 0
          || paidInstallments > totalInstallments
        ) {
          throw new Error(t.certificateDebtBalanceError)
        }

        return totalInstallments > paidInstallments
      })

      if (selected.id === 'debt') {
        if (activeCredits.length === 0) {
          setCertificateNotice('no-active-credits')
          return
        }

        const { data: installments, error: installmentsError } = await supabase
          .from('Plan_pagos')
          .select('id_compra, cuota, valor_cuota')
          .in('id_compra', activeCredits.map(credit => credit.id_compra))
          .order('cuota', { ascending: true })

        if (installmentsError) throw installmentsError

        const debtCredits = activeCredits.map(credit => {
          const paidInstallments = Number(credit.cuotas_pagadas || 0)
          const expectedPendingCount = Math.max(Number(credit.cuotas_compra) - paidInstallments, 0)
          const pendingInstallments = (installments || []).filter(installment => (
            String(installment.id_compra) === String(credit.id_compra)
            && Number(installment.cuota) > paidInstallments
          ))
          const hasInvalidInstallment = pendingInstallments.some((installment, index) => (
            Number(installment.cuota) !== paidInstallments + index + 1
            || !Number.isFinite(Number(installment.valor_cuota))
            || Number(installment.valor_cuota) <= 0
          ))
          if (pendingInstallments.length !== expectedPendingCount || hasInvalidInstallment) {
            throw new Error(t.certificateDebtBalanceError)
          }

          return {
            id: credit.id_compra,
            remainingBalance: pendingInstallments.reduce((total, installment) => (
              total + Number(installment.valor_cuota)
            ), 0),
            pendingInstallments: pendingInstallments.length,
          }
        })

        setCertificate({
          type: 'debt',
          name: identity.name,
          identification: identity.identification,
          issuedAt: new Date(),
          credits: debtCredits,
        })
        return
      }

      if (activeCredits.length > 0) {
        setCertificateNotice('active-credits')
        return
      }

      setCertificate({
        type: 'general',
        name: identity.name,
        identification: identity.identification,
        issuedAt: new Date(),
      })
    } catch (error) {
      console.error('No se pudo validar el certificado de paz y salvo:', error)
      setCertificateError(`${t.certificateValidationError} ${error?.message || String(error)}`)
    } finally {
      setCheckingCredits(false)
    }
  }

  const generateCreditCertificate = () => {
    const credit = closedCredits.find(item => String(item.id_compra) === selectedClosedCreditId)
    if (!credit || !certificateIdentity) return

    setCertificate({
      type: 'credit',
      name: certificateIdentity.name,
      identification: certificateIdentity.identification,
      issuedAt: new Date(),
      credit: {
        id: credit.id_compra,
        purchaseDate: credit.fecha_compra,
        principal: Number(credit.valor_compra || 0),
        interest: Number(credit.interes_compra || 0),
      },
    })
  }

  const downloadCertificate = async () => {
    if (!certificate) return

    try {
      const { jsPDF } = await import('jspdf')
      const logoResponse = await fetch('/images/fenth-logo.jpg')
      if (!logoResponse.ok) throw new Error(t.certificateLogoError)
      const logoBlob = await logoResponse.blob()
      const logoDataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
          if (typeof reader.result !== 'string') {
            reject(new Error(t.certificateLogoError))
            return
          }
          resolve(reader.result)
        }
        reader.onerror = () => reject(reader.error || new Error(t.certificateLogoError))
        reader.readAsDataURL(logoBlob)
      })
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const drawPageFrame = () => {
        pdf.setDrawColor(79, 70, 229)
        pdf.setLineWidth(1)
        pdf.roundedRect(16, 16, pageWidth - 32, pageHeight - 32, 4, 4)
        pdf.addImage(logoDataUrl, 'JPEG', 22, 18, 54, 36)
      }

      drawPageFrame()
      pdf.setTextColor(30, 27, 75)
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(15)
      pdf.text(certificateTitle.toUpperCase(), pageWidth / 2, 67, {
        align: 'center',
        maxWidth: pageWidth - 50,
      })
      pdf.setDrawColor(199, 210, 254)
      pdf.line(35, 78, pageWidth - 35, 78)

      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(12)
      pdf.setTextColor(51, 65, 85)
      let detailY = 98
      for (const detail of certificateDetails) {
        const lines = pdf.splitTextToSize(`${detail.label}: ${detail.value}`, pageWidth - 60)
        pdf.text(lines, 30, detailY)
        detailY += lines.length * 6 + 3
      }

      let statementY = detailY + 8
      if (certificate.type === 'debt') {
        const drawDebtTableHeader = y => {
          pdf.setFont('helvetica', 'bold')
          pdf.setFontSize(9)
          pdf.text(t.purchaseId, 30, y)
          pdf.text(t.certificateOutstandingBalance, 135, y, { align: 'right' })
          pdf.text(t.certificatePendingInstallments, 180, y, { align: 'right' })
          pdf.setDrawColor(199, 210, 254)
          pdf.line(30, y + 2, 180, y + 2)
          pdf.setFont('helvetica', 'normal')
          pdf.setFontSize(10)
          return y + 10
        }

        let tableY = drawDebtTableHeader(statementY)
        for (const credit of certificate.credits) {
          if (tableY > pageHeight - 48) {
            pdf.addPage()
            drawPageFrame()
            tableY = drawDebtTableHeader(35)
          }
          pdf.text(`#${credit.id}`, 30, tableY)
          pdf.text(formatCOP(credit.remainingBalance), 135, tableY, { align: 'right' })
          pdf.text(String(credit.pendingInstallments), 180, tableY, { align: 'right' })
          tableY += 8
        }
        statementY = tableY + 10
      }

      if (statementY > pageHeight - 70) {
        pdf.addPage()
        drawPageFrame()
        statementY = 42
      }
      pdf.setFontSize(12)
      const statement = pdf.splitTextToSize(certificateStatement, pageWidth - 60)
      pdf.text(statement, pageWidth / 2, statementY, { align: 'center' })
      const statementHeight = statement.length * 6
      const issuedText = pdf.splitTextToSize(t.certificateIssuedAtRequest, pageWidth - 60)
      let issuedY = statementY + statementHeight + 10
      if (issuedY + issuedText.length * 6 > pageHeight - 45) {
        pdf.addPage()
        drawPageFrame()
        issuedY = 45
      }
      pdf.text(issuedText, pageWidth / 2, issuedY, { align: 'center' })

      let signatureY = issuedY + issuedText.length * 6 + 20
      if (signatureY > pageHeight - 35) {
        pdf.addPage()
        drawPageFrame()
        signatureY = 50
      }
      pdf.setDrawColor(148, 163, 184)
      pdf.line(58, signatureY, pageWidth - 58, signatureY)
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(11)
      pdf.text('Fenth S.A.S', pageWidth / 2, signatureY + 8, { align: 'center' })
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      pdf.setTextColor(100, 116, 139)
      pdf.text(t.certificateElectronicNote, pageWidth / 2, signatureY + 18, { align: 'center' })

      const safeIdentification = certificate.identification.replace(/[^0-9A-Za-z-]/g, '')
      const certificateSuffix = certificate.type === 'credit'
        ? `-credito-${certificate.credit.id}`
        : certificate.type === 'debt'
          ? '-deuda'
          : ''
      pdf.save(`certificado-paz-y-salvo${certificateSuffix}-${safeIdentification}.pdf`)
    } catch (error) {
      console.error('No se pudo generar el PDF del certificado:', error)
      setCertificateError(`${t.certificateDownloadError} ${error?.message || String(error)}`)
    }
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-white px-4 py-8 sm:px-6 lg:py-12">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t.certificatesTitle}</h1>
          <button type="button" onClick={() => onNavigate('home')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            {t.certificatesBack}
          </button>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {certificates.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => { void handleCertificateRequest(item) }}
              disabled={checkingCredits}
              className="flex min-h-14 items-center justify-between gap-4 rounded-xl bg-slate-100 px-5 py-4 text-left font-semibold text-slate-900 transition hover:bg-indigo-100 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-wait disabled:opacity-60"
            >
              <span>{checkingCredits && item.id === 'general' ? t.certificateChecking : item.label}</span>
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 18 6-6-6-6" />
              </svg>
            </button>
          ))}
        </div>

        {checkingCredits && <p role="status" className="mt-5 text-sm text-slate-600">{t.certificateChecking}</p>}
        {certificateError && (
          <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {certificateError}
          </p>
        )}
        {closedCredits.length > 0 && !certificate && (
          <section className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">{t.certificateSelectCredit}</h2>
            <div className="mt-4 space-y-3">
              {closedCredits.map(credit => (
                <label
                  key={credit.id_compra}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition ${
                    selectedClosedCreditId === String(credit.id_compra)
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="closed-credit"
                    value={credit.id_compra}
                    checked={selectedClosedCreditId === String(credit.id_compra)}
                    onChange={() => setSelectedClosedCreditId(String(credit.id_compra))}
                    className="mt-1 h-4 w-4 border-slate-300 text-indigo-700 focus:ring-indigo-500"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-slate-900">
                      {t.certificatePurchaseId} #{credit.id_compra}
                    </span>
                    <span className="mt-1 block text-sm text-slate-600">
                      {t.certificatePurchaseDate}: {formatPurchaseDate(credit.fecha_compra)}
                    </span>
                    <span className="mt-1 block text-sm text-slate-600">
                      {t.certificateCreditTotal}: {formatCOP(Number(credit.valor_compra || 0) + Number(credit.interes_compra || 0))}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={generateCreditCertificate}
              disabled={!selectedClosedCreditId}
              className="mt-5 rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t.certificateGenerate}
            </button>
          </section>
        )}

        {certificate && (
          <section className="mx-auto mt-8 max-w-3xl rounded-xl border border-indigo-200 bg-white p-6 shadow-lg sm:p-10">
            <img src="/images/fenth-logo.jpg" alt="Fenth S.A.S" className="h-24 w-36 object-contain object-left" />
            <h2 className="mt-3 text-center text-xl font-extrabold uppercase text-indigo-950 sm:text-2xl">{certificateTitle}</h2>
            <dl className="mt-8 grid gap-4 border-y border-indigo-100 py-5 sm:grid-cols-2">
              {certificateDetails.map(detail => (
                <div key={detail.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{detail.label}</dt>
                  <dd className="mt-1 break-words font-semibold text-slate-900">{detail.value}</dd>
                </div>
              ))}
            </dl>
            {certificate.type === 'debt' && (
              <div className="mt-7 overflow-x-auto rounded-lg border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-50 text-left text-slate-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">{t.purchaseId}</th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">{t.certificateOutstandingBalance}</th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">{t.certificatePendingInstallments}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {certificate.credits.map(credit => (
                      <tr key={credit.id}>
                        <td className="px-4 py-3 font-medium text-slate-900">#{credit.id}</td>
                        <td className="px-4 py-3 text-right text-slate-700">{formatCOP(credit.remainingBalance)}</td>
                        <td className="px-4 py-3 text-right text-slate-700">{credit.pendingInstallments}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 font-bold text-slate-900">
                    <tr>
                      <td colSpan="2" className="px-4 py-3">{t.certificateTotalDebt}</td>
                      <td className="px-4 py-3 text-right">
                        {formatCOP(certificate.credits.reduce((total, credit) => total + credit.remainingBalance, 0))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
            <p className="mt-7 text-center leading-7 text-slate-700">{certificateStatement}</p>
            <p className="mt-4 text-center leading-7 text-slate-700">{t.certificateIssuedAtRequest}</p>
            <div className="mt-12 border-t border-slate-300 pt-4 text-center">
              <p className="font-semibold text-slate-900">Fenth S.A.S</p>
              <p className="mt-1 text-xs text-slate-500">{t.certificateElectronicNote}</p>
            </div>
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => { void downloadCertificate() }}
                className="rounded-lg bg-indigo-700 px-6 py-3 font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-200"
              >
                {t.certificateDownload}
              </button>
            </div>
          </section>
        )}
      </section>

      {certificateNotice && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setCertificateNotice('')
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="clearance-unavailable-title"
            aria-describedby="clearance-unavailable-description"
            className="w-full max-w-xl rounded-xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white" aria-hidden="true">i</span>
              <h2 id="clearance-unavailable-title" className="text-lg font-bold text-slate-900">
                {certificateNotice === 'no-closed-credits'
                  ? t.certificateNoClosedTitle
                  : certificateNotice === 'no-active-credits'
                    ? t.certificateNoActiveTitle
                    : t.certificateUnavailableTitle}
              </h2>
            </div>
            <p id="clearance-unavailable-description" className="mt-7 text-sm leading-6 text-slate-700">
              {certificateNotice === 'no-closed-credits'
                ? t.certificateNoClosedMessage
                : certificateNotice === 'no-active-credits'
                  ? t.certificateNoActiveMessage
                  : t.certificateUnavailableMessage}
            </p>
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                autoFocus
                onClick={() => setCertificateNotice('')}
                className="rounded-full bg-green-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-200"
              >
                {t.certificateClose}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

function ColombiaLocationFields({
  lang,
  department,
  city,
  onDepartmentChange,
  onCityChange,
  disabled = false,
  idPrefix,
}) {
  const t = translations[lang]
  const [departments, setDepartments] = useState([])
  const [cities, setCities] = useState([])
  const [loadingDepartments, setLoadingDepartments] = useState(true)
  const [loadingCities, setLoadingCities] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    const loadDepartments = async () => {
      if (!supabase) {
        setLoadError(t.supabaseConfigMissing)
        setLoadingDepartments(false)
        return
      }

      try {
        const { data, error } = await supabase
          .from('Departamentos')
          .select('ID, nombre_departamento')
          .order('nombre_departamento')
        if (error) throw error
        if (active) setDepartments(data || [])
      } catch (error) {
        console.error('No se pudieron cargar los departamentos:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoadingDepartments(false)
      }
    }

    loadDepartments()
    return () => { active = false }
  }, [t.supabaseConfigMissing])

  useEffect(() => {
    let active = true
    setCities([])
    setLoadError('')

    if (!department || loadingDepartments) {
      setLoadingCities(false)
      return () => { active = false }
    }

    const selectedDepartment = departments.find(
      item => item.nombre_departamento === department,
    )
    if (!selectedDepartment) {
      setLoadError(t.departmentUnavailable)
      setLoadingCities(false)
      return () => { active = false }
    }

    const loadCities = async () => {
      if (!supabase) {
        setLoadError(t.supabaseConfigMissing)
        setLoadingCities(false)
        return
      }

      setLoadingCities(true)
      try {
        const { data, error } = await supabase
          .from('Ciudad')
          .select('ID_ciudad, nombre_ciudad, id_departamento')
          .eq('id_departamento', selectedDepartment.ID)
          .order('nombre_ciudad')
        if (error) throw error
        if (active) setCities(data || [])
      } catch (error) {
        console.error('No se pudieron cargar las ciudades:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoadingCities(false)
      }
    }

    loadCities()
    return () => { active = false }
  }, [
    department,
    departments,
    loadingDepartments,
    t.departmentUnavailable,
    t.supabaseConfigMissing,
  ])

  return (
    <>
      <div>
        <label htmlFor={`${idPrefix}-department`} className="mb-1.5 block text-sm font-semibold text-slate-700">{t.departmentLabel}</label>
        <select
          id={`${idPrefix}-department`}
          value={department}
          onChange={event => {
            onDepartmentChange(event.target.value)
            onCityChange('')
          }}
          required
          disabled={disabled || loadingDepartments}
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
        >
          <option value="">{t.selectDepartment}</option>
          {departments.map(item => (
            <option key={item.ID} value={item.nombre_departamento}>{item.nombre_departamento}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-city`} className="mb-1.5 block text-sm font-semibold text-slate-700">{t.cityLabel}</label>
        <select
          id={`${idPrefix}-city`}
          value={city}
          onChange={event => onCityChange(event.target.value)}
          required
          disabled={disabled || !department || loadingDepartments || loadingCities}
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
        >
          <option value="">{department ? t.selectCity : t.selectDepartment}</option>
          {cities.map(item => (
            <option key={item.ID_ciudad} value={item.nombre_ciudad}>{item.nombre_ciudad}</option>
          ))}
        </select>
      </div>
      {loadingDepartments && <p role="status" className="text-sm text-slate-500">{t.locationsLoading}</p>}
      {loadingCities && <p role="status" className="text-sm text-slate-500">{t.locationsLoading}</p>}
      {loadError && <p role="alert" className="text-sm text-red-700">{t.locationsLoadError} {loadError}</p>}
    </>
  )
}

function UpdateProfilePage({ lang, user, profileName, profileCedula, onProfileCedulaChange }) {
  const t = translations[lang]
  const [formData, setFormData] = useState({
    telefono: String(user.user_metadata?.phone || ''),
    direccion: String(user.user_metadata?.address || ''),
    tipo_documento: String(user.user_metadata?.identification_type || ''),
    cedula: String(profileCedula || user.user_metadata?.identification_number || ''),
    departamento: String(user.user_metadata?.department || ''),
    ciudad: String(user.user_metadata?.city || ''),
    whatsapp_reminders_enabled: user.user_metadata?.whatsapp_reminders_enabled === true,
  })
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [saveError, setSaveError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let active = true
    setFormData({
      telefono: String(user.user_metadata?.phone || ''),
      direccion: String(user.user_metadata?.address || ''),
      tipo_documento: String(user.user_metadata?.identification_type || ''),
      cedula: String(profileCedula || user.user_metadata?.identification_number || ''),
      departamento: String(user.user_metadata?.department || ''),
      ciudad: String(user.user_metadata?.city || ''),
      whatsapp_reminders_enabled: user.user_metadata?.whatsapp_reminders_enabled === true,
    })
    setLoadError('')

    if (!supabase || !profileCedula) return () => { active = false }

    const loadClient = async () => {
      setLoadingProfile(true)
      try {
        const { data, error } = await supabase
          .from('Cliente')
          .select('telefono, direccion, tipo_documento, cedula, departamento, ciudad, whatsapp_reminders_enabled')
          .eq('cedula', profileCedula)
          .maybeSingle()

        if (error) throw error
        if (active && data) {
          setFormData({
            telefono: String(data.telefono ?? ''),
            direccion: String(data.direccion ?? ''),
            tipo_documento: String(data.tipo_documento ?? ''),
            cedula: String(data.cedula ?? ''),
            departamento: String(data.departamento ?? ''),
            ciudad: String(data.ciudad ?? ''),
            whatsapp_reminders_enabled: data.whatsapp_reminders_enabled === true,
          })
        }
      } catch (error) {
        console.error('No se pudieron cargar los datos de cliente:', error)
        if (active) setLoadError(error?.message || String(error))
      } finally {
        if (active) setLoadingProfile(false)
      }
    }

    loadClient()
    return () => { active = false }
  }, [user, profileCedula])

  const handleFieldChange = event => {
    const { name, value } = event.target
    setFormData(current => ({ ...current, [name]: value }))
    setSaved(false)
    setSaveError('')
  }

  const handleLocationChange = (name, value) => {
    setFormData(current => ({ ...current, [name]: value }))
    setSaved(false)
    setSaveError('')
  }

  const handleWhatsAppConsentChange = event => {
    setFormData(current => ({ ...current, whatsapp_reminders_enabled: event.target.checked }))
    setSaved(false)
    setSaveError('')
  }

  const handleSubmit = async event => {
    event.preventDefault()
    setSaving(true)
    setSaved(false)
    setSaveError('')

    if (!supabase) {
      setSaveError(t.supabaseConfigMissing)
      setSaving(false)
      return
    }

    const clientData = {
      telefono: formData.telefono.trim(),
      direccion: formData.direccion.trim(),
      tipo_documento: formData.tipo_documento.trim(),
      cedula: formData.cedula.trim(),
      departamento: formData.departamento.trim(),
      ciudad: formData.ciudad.trim(),
      whatsapp_reminders_enabled: formData.whatsapp_reminders_enabled,
    }

    try {
      const { error } = await supabase.rpc('save_cliente_profile', {
        p_telefono: clientData.telefono,
        p_direccion: clientData.direccion,
        p_tipo_documento: clientData.tipo_documento,
        p_cedula: clientData.cedula,
        p_full_name: profileName || user.user_metadata?.full_name || '',
        p_departamento: clientData.departamento,
        p_ciudad: clientData.ciudad,
        p_whatsapp_reminders_enabled: clientData.whatsapp_reminders_enabled,
      })

      if (error) throw error

      onProfileCedulaChange(clientData.cedula)
      setFormData(clientData)
      setSaved(true)
    } catch (error) {
      console.error('No se pudieron guardar los datos del perfil:', error)
      setSaveError(error?.message || String(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold text-slate-900">{t.updateDataTitle}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{t.updateDataDescription}</p>
        <dl className="mt-8 grid gap-5 sm:grid-cols-2">
          {[
            { label: t.fullName, value: profileName || user.user_metadata?.full_name },
            { label: t.emailLabel, value: user.email },
          ].map(field => (
            <div key={field.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <dt className="text-sm font-semibold text-slate-600">{field.label}</dt>
              <dd className="mt-1 break-words font-medium text-slate-900">{field.value || t.profileDataUnavailable}</dd>
            </div>
          ))}
        </dl>
        {loadingProfile && <p role="status" className="mt-6 text-sm text-slate-500">{t.profileLoading}</p>}
        {loadError && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.profileLoadError} {loadError}</p>}
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { name: 'telefono', label: t.profilePhoneLabel, type: 'tel', autoComplete: 'tel' },
              { name: 'direccion', label: t.addressLabel, type: 'text', autoComplete: 'street-address' },
              { name: 'tipo_documento', label: t.idTypeLabel, type: 'text', autoComplete: 'off' },
              { name: 'cedula', label: t.idNumberLabel, type: 'text', autoComplete: 'off' },
            ].map(field => (
              <div key={field.name}>
                <label htmlFor={`profile-${field.name}`} className="mb-1.5 block text-sm font-semibold text-slate-700">{field.label}</label>
                <input
                  id={`profile-${field.name}`}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  value={formData[field.name]}
                  onChange={handleFieldChange}
                  required
                  disabled={loadingProfile || saving}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                />
              </div>
            ))}
            <ColombiaLocationFields
              lang={lang}
              department={formData.departamento}
              city={formData.ciudad}
              onDepartmentChange={value => handleLocationChange('departamento', value)}
              onCityChange={value => handleLocationChange('ciudad', value)}
              disabled={loadingProfile || saving}
              idPrefix="profile-location"
            />
          </div>
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={formData.whatsapp_reminders_enabled}
              onChange={handleWhatsAppConsentChange}
              disabled={loadingProfile || saving}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
            />
            <span>{t.whatsappReminderConsent}</span>
          </label>
          <div className="flex flex-col items-start gap-3">
            <button type="submit" disabled={saving || loadingProfile} className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? t.profileSaving : t.profileSave}
            </button>
            {saved && <p role="status" aria-live="polite" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">{t.profileSaveSuccess}</p>}
            {saveError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{t.profileSaveError} {saveError}</p>}
          </div>
        </form>
      </section>
    </main>
  )
}

function Contact({ lang }) {
  const t = translations[lang]
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      // Usamos el endpoint que te dio Formspree
      const response = await fetch('https://formspree.io/f/xnjepqoj', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        // Limpiamos el formulario y mostramos mensaje de éxito
        setFormData({ name: '', email: '', subject: '', message: '' })
        setMessage(t.successMessage)
      } else {
        const data = await response.json()
        setMessage(data.error || t.errorMessage)
      }
    } catch (error) {
      console.error('Error enviando a Formspree:', error)
      setMessage(t.errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-white to-gray-100">
      <header className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold">{t.contactTitle}</h1>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-6">{t.contactForm}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">{t.nameLabel}</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">{t.emailLabel}</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">{t.subjectLabel}</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="mt-1 w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">{t.messageLabel}</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" className="mt-1 w-full p-3 border rounded-lg" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
              {loading ? t.loading : t.sendBtn}
            </button>
            {message && <div className={`p-4 rounded-lg text-center ${message.includes('correctamente') || message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{message}</div>}
          </form>
        </section>

        <section className="space-y-6">
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">{t.businessHours}</h2>
            <p className="text-gray-700">{t.weekdaysHours}</p>
            <p className="text-gray-700">{t.weekendHours}</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">{t.communicate}</h2>
            <div className="space-y-4">
              <a href="https://wa.me/573234590362" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 hover:bg-green-100 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                  <path d="M12.04 2A10 10 0 0 0 2.16 13.2L2 22l8.9-2.34a10 10 0 1 0 1.14-17.66Zm0 18.2a8.2 8.2 0 0 1-4.18-1.16l-.3-.18-5.27 1.39 1.4-5.13-.2-.28a8.2 8.2 0 1 1 8.55 5.36Zm4.57-6.17c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8 1-.15.17-.3.19-.56.06-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.11-.11.25-.28.37-.42.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48a.92.92 0 0 0-.68.32 2.86 2.86 0 0 0-.9 2.16c0 1.27.92 2.5 1.05 2.67.13.17 1.81 2.77 4.39 3.88.61.26 1.09.42 1.46.54.61.19 1.17.16 1.61.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.22-.16-.48-.29Z" />
                </svg>
                <div className="flex flex-col">
                  <span className="text-xs text-green-700 font-semibold">WhatsApp</span>
                  <span className="font-bold">{t.phone}</span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className="max-w-5xl mx-auto mt-8">
        <SocialFooter lang={lang} />
      </div>
    </div>
  )
}

function AuthModal({ lang, user, profileName, profileComplete, profileRequired, initialMode, onClose, onSignOut, onAuthenticated }) {
  const t = translations[lang]
  const [mode, setMode] = useState(initialMode)
  const [fullName, setFullName] = useState('')
  const [signupPhone, setSignupPhone] = useState('')
  const [signupWhatsAppReminders, setSignupWhatsAppReminders] = useState(false)
  const [signupIdentificationNumber, setSignupIdentificationNumber] = useState('')
  const [signupDocumentType, setSignupDocumentType] = useState('')
  const [signupAddress, setSignupAddress] = useState('')
  const [signupDepartment, setSignupDepartment] = useState('')
  const [signupCity, setSignupCity] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  const saveSignupCustomerProfile = async accountUser => {
    const metadata = accountUser?.user_metadata || {}
    if (metadata.registration_profile_pending !== true) return

    const identificationNumber = String(metadata.identification_number || '').trim()
    const phoneText = String(metadata.phone || '').trim()
    const phone = phoneText.replace(/\D/g, '')
    const address = String(metadata.address || '').trim()
    const documentType = String(metadata.identification_type || '').trim()
    const name = String(metadata.full_name || '').trim()
    const department = String(metadata.department || '').trim()
    const city = String(metadata.city || '').trim()

    if (
      !/^\d{6,19}$/.test(identificationNumber)
      || !/^[+\d\s().-]+$/.test(phoneText)
      || !/^\d{7,19}$/.test(phone)
      || !address
      || !documentType
      || !name
      || !department
      || !city
    ) {
      throw new Error(t.registrationProfileInvalid)
    }

    const { error } = await supabase.rpc('save_cliente_profile', {
      p_telefono: phone,
      p_direccion: address,
      p_tipo_documento: documentType,
      p_cedula: identificationNumber,
      p_full_name: name,
      p_departamento: department,
      p_ciudad: city,
      p_whatsapp_reminders_enabled: metadata.whatsapp_reminders_enabled === true,
    })
    if (error) {
      throw new Error(`${t.registrationProfileSaveError} ${error.message}`)
    }

    const { error: metadataError } = await supabase.auth.updateUser({
      data: { registration_profile_pending: false },
    })
    if (metadataError) {
      throw new Error(`${t.registrationProfileFinalizeError} ${metadataError.message}`)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setNotice('')
    if (!supabase) {
      setNotice(t.supabaseConfigMissing)
      return
    }

    setBusy(true)
    try {
      if (mode === 'signup') {
        const normalizedPhone = signupPhone.trim().replace(/\D/g, '')
        if (
          !/^\d{6,19}$/.test(signupIdentificationNumber.trim())
          || !/^[+\d\s().-]+$/.test(signupPhone.trim())
          || !/^\d{7,19}$/.test(normalizedPhone)
          || !signupDepartment.trim()
          || !signupCity.trim()
        ) {
          throw new Error(t.registrationProfileInvalid)
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              phone: signupPhone.trim(),
              whatsapp_reminders_enabled: signupWhatsAppReminders,
              identification_number: signupIdentificationNumber.trim(),
              identification_type: signupDocumentType.trim(),
              address: signupAddress.trim(),
              department: signupDepartment.trim(),
              city: signupCity.trim(),
              registration_profile_pending: true,
            },
          },
        })
        if (error) throw error
        let authenticatedUser = data.session?.user || null
        if (!authenticatedUser) {
          const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          })
          if (signInError) {
            console.warn('La cuenta se creó, pero el inicio automático no fue posible:', signInError.message)
            setNotice(t.registrationNeedsConfirmation)
          } else {
            authenticatedUser = signInData.user
          }
        }
        if (authenticatedUser) await saveSignupCustomerProfile(authenticatedUser)
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
        if (!data.user) throw new Error(t.errorMessage)
        await saveSignupCustomerProfile(data.user)
      }
    } catch (error) {
      setNotice(error.message || t.errorMessage)
    } finally {
      setBusy(false)
    }
  }

  const handleProfileSubmit = async event => {
    event.preventDefault()
    setNotice('')
    if (!supabase) {
      setNotice(t.supabaseConfigMissing)
      return
    }

    setBusy(true)
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: { full_name: fullName.trim() },
      })
      if (error) throw error
      onAuthenticated(data.user)
    } catch (error) {
      setNotice(error.message || t.errorMessage)
    } finally {
      setBusy(false)
    }
  }

  const displayName = profileName || user?.full_name || user?.email

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section role="dialog" aria-modal="true" aria-labelledby="auth-title" className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Cerrar" className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800">✕</button>
        {user && profileRequired && !profileComplete ? (
          <>
            <h2 id="auth-title" className="mb-2 pr-8 text-2xl font-bold text-gray-900">{t.creditProfileTitle}</h2>
            <p className="mb-6 text-sm leading-relaxed text-gray-600">{t.creditProfileDescription}</p>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label htmlFor="auth-profile-full-name" className="mb-1 block text-sm font-medium text-gray-700">{t.fullName}</label>
                <input id="auth-profile-full-name" type="text" autoComplete="name" value={fullName} onChange={event => setFullName(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>
              <button type="submit" disabled={busy} className="w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50">{busy ? t.loading : t.creditProfileCreate}</button>
            </form>
            {notice && <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{notice}</p>}
          </>
        ) : user ? (
          <div className="pt-2 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20 21a8 8 0 0 0-16 0m8-10a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" /></svg>
            </div>
            <h2 id="auth-title" className="text-2xl font-bold text-black">{t.welcome}, {displayName}</h2>
            <p className="mt-2 text-sm text-gray-600">{user.email}</p>
            {notice && <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-sm text-amber-900">{notice}</p>}
            <button type="button" onClick={onSignOut} className="mt-6 w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white transition hover:bg-indigo-800">{t.signOut}</button>
          </div>
        ) : (
          <>
            <h2 id="auth-title" className="mb-1 text-2xl font-bold text-gray-900">{profileRequired && mode === 'signup' ? t.creditProfileTitle : mode === 'signup' ? t.signUp : t.signIn}</h2>
            <p className="mb-6 text-sm text-gray-500">{profileRequired && mode === 'signup' ? t.creditProfileDescription : 'Fenth AXM'}</p>
            {!supabase && <p role="alert" className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{t.supabaseConfigMissing}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && <div>
                <label htmlFor="auth-full-name" className="mb-1 block text-sm font-medium text-gray-700">{t.fullName}</label>
                <input id="auth-full-name" type="text" autoComplete="name" value={fullName} onChange={event => setFullName(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>}
              {mode === 'signup' && <div>
                <label htmlFor="auth-signup-phone" className="mb-1 block text-sm font-medium text-gray-700">{t.mobilePhone}</label>
                <input id="auth-signup-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+57 300 123 4567" value={signupPhone} onChange={event => setSignupPhone(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>}
              {mode === 'signup' && (
                <label className="flex items-start gap-3 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={signupWhatsAppReminders}
                    onChange={event => setSignupWhatsAppReminders(event.target.checked)}
                    disabled={busy}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-700 focus:ring-indigo-500"
                  />
                  <span>{t.whatsappReminderConsent}</span>
                </label>
              )}
              {mode === 'signup' && <div>
                <label htmlFor="auth-signup-identification-number" className="mb-1 block text-sm font-medium text-gray-700">{t.idNumberLabel}</label>
                <input id="auth-signup-identification-number" type="text" inputMode="numeric" pattern="[0-9]{6,19}" autoComplete="off" value={signupIdentificationNumber} onChange={event => setSignupIdentificationNumber(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>}
              {mode === 'signup' && <div>
                <label htmlFor="auth-signup-document-type" className="mb-1 block text-sm font-medium text-gray-700">{t.idTypeLabel}</label>
                <input id="auth-signup-document-type" type="text" autoComplete="off" value={signupDocumentType} onChange={event => setSignupDocumentType(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>}
              {mode === 'signup' && <div>
                <label htmlFor="auth-signup-address" className="mb-1 block text-sm font-medium text-gray-700">{t.addressLabel}</label>
                <input id="auth-signup-address" type="text" autoComplete="street-address" value={signupAddress} onChange={event => setSignupAddress(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>}
              {mode === 'signup' && (
                <ColombiaLocationFields
                  lang={lang}
                  department={signupDepartment}
                  city={signupCity}
                  onDepartmentChange={value => {
                    setSignupDepartment(value)
                    setSignupCity('')
                  }}
                  onCityChange={setSignupCity}
                  disabled={busy}
                  idPrefix="signup-location"
                />
              )}
              <div>
                <label htmlFor="auth-email" className="mb-1 block text-sm font-medium text-gray-700">{t.emailLabel}</label>
                <input id="auth-email" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </div>
              <div>
                <label htmlFor="auth-password" className="mb-1 block text-sm font-medium text-gray-700">{t.password}</label>
                <div className="relative">
                  <input id="auth-password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="6" value={password} onChange={event => setPassword(event.target.value)} required className="w-full rounded-lg border border-gray-300 px-3 py-2.5 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                  <button type="button" onClick={() => setShowPassword(visible => !visible)} aria-label={showPassword ? t.hidePassword : t.showPassword} title={showPassword ? t.hidePassword : t.showPassword} className="absolute inset-y-0 right-0 inline-flex items-center px-3 text-gray-500 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                    {showPassword ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.7 10.7 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.1-2.3 3.1M6.2 6.2C3.9 7.7 2.8 9.7 2.5 12c.5 1.3 1.6 3.1 3.5 4.6A10 10 0 0 0 12 19c1.2 0 2.3-.2 3.3-.6" /></svg>
                    ) : (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="3" strokeWidth="1.8" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={busy || !supabase} className="w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50">{busy ? t.loading : profileRequired && mode === 'signup' ? t.creditProfileCreate : mode === 'signup' ? t.signUp : t.signIn}</button>
            </form>
            {notice && <p role="status" className="mt-4 rounded-lg bg-indigo-50 p-3 text-sm text-indigo-900">{notice}</p>}
            <button type="button" onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setNotice('') }} className="mt-5 w-full text-sm font-medium text-indigo-700 hover:text-indigo-900">
              {mode === 'signup' ? t.hasAccount : t.noAccount}
            </button>
          </>
        )}
      </section>
    </div>
  )
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [paymentPurchaseId, setPaymentPurchaseId] = useState(null)
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false)
  const [lang, setLang] = useState('es')
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [roleLoadError, setRoleLoadError] = useState('')
  const [profileName, setProfileName] = useState('')
  const [profileCedula, setProfileCedula] = useState('')
  const [loanAccessEnabled, setLoanAccessEnabled] = useState(false)
  const [financedPurchaseEnabled, setFinancedPurchaseEnabled] = useState(false)
  const [profileUserId, setProfileUserId] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [creditsDrawerOpen, setCreditsDrawerOpen] = useState(false)
  const [authInitialMode, setAuthInitialMode] = useState('login')
  const [creditRequestPendingLogin, setCreditRequestPendingLogin] = useState(false)
  const [creditPdfRequestToken, setCreditPdfRequestToken] = useState(0)
  const [creditProfileChecking, setCreditProfileChecking] = useState(false)
  const [creditRequestNotice, setCreditRequestNotice] = useState(null)
  const [docusignNotice, setDocusignNotice] = useState(null)
  const t = translations[lang]
  const profileComplete = Boolean(user && (
    user.user_metadata?.full_name?.trim()
    || (profileUserId === user.id && profileName.trim())
  ))

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    let authEventObserved = false
    let authCheckVersion = 0
    const syncSession = async session => {
      if (!active) return
      const checkVersion = ++authCheckVersion
      if (!session) {
        setUser(null)
        setUserRole(null)
        setLoanAccessEnabled(false)
        setFinancedPurchaseEnabled(false)
        setRoleLoadError('')
        return
      }
      if (!active || checkVersion !== authCheckVersion) return
      setUserRole(null)
      setRoleLoadError('')
      setUser(session.user)
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventObserved = true
      window.setTimeout(() => { void syncSession(session) }, 0)
    })
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) throw error
      if (active && !authEventObserved) void syncSession(session)
    }).catch(error => {
      console.error('No se pudo recuperar la sesión de Supabase:', error)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user?.id) return

    const callbackUrl = new URL(window.location.href)
    const code = callbackUrl.searchParams.get('code')
    const state = callbackUrl.searchParams.get('state')
    const oauthError = callbackUrl.searchParams.get('error')
    if (!code && !oauthError) return

    window.history.replaceState({}, '', `${callbackUrl.pathname}${callbackUrl.hash}`)
    if (oauthError) {
      setDocusignNotice({
        type: 'error',
        message: `${t.docusignConnectionError} ${callbackUrl.searchParams.get('error_description') || oauthError}`,
      })
      return
    }

    let active = true
    const finishAuthorization = async () => {
      try {
        if (!supabase || !state) throw new Error(t.docusignConnectionError)
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        if (!session?.access_token) throw new Error(t.creditSessionExpired)

        const response = await fetch('/api/docusign/oauth/callback', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code, state }),
        })
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.error || t.docusignConnectionError)
        if (active) setDocusignNotice({ type: 'success', message: t.docusignConnectionSuccess })
      } catch (error) {
        console.error('No se pudo completar la autorización de DocuSign:', error)
        if (active) {
          setDocusignNotice({
            type: 'error',
            message: `${t.docusignConnectionError} ${error?.message || String(error)}`,
          })
        }
      }
    }

    finishAuthorization()
    return () => { active = false }
  }, [user?.id, t.creditSessionExpired, t.docusignConnectionError, t.docusignConnectionSuccess])

  useEffect(() => {
    let active = true
    setProfileName(user?.user_metadata?.full_name || '')
    setProfileCedula('')
    setLoanAccessEnabled(false)
    setFinancedPurchaseEnabled(false)
    setProfileUserId(user?.user_metadata?.full_name?.trim() ? user.id : null)
    setUserRole(user ? null : 'user')
    setRoleLoadError('')

    if (!supabase || !user?.id) return () => { active = false }

    const loadProfileName = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, cedula, role, loan_access_enabled, financed_purchase_enabled')
        .ilike('email', user.email.trim())
        .maybeSingle()

      if (error) {
        console.error('No se pudo consultar el perfil y rol del usuario:', error)
        if (active) {
          setUserRole('user')
          setRoleLoadError(error.message)
        }
        return
      }
      if (!data) {
        if (active) {
          setUserRole('user')
          setRoleLoadError(t.roleProfileMissing)
        }
        return
      }

      const role = String(data.role || '').trim().toLowerCase()
      if (!role) {
        if (active) {
          setUserRole('user')
          setRoleLoadError(t.roleValueMissing)
        }
        return
      }
      if (active) setUserRole(role)
      if (active) setProfileCedula(String(data?.cedula ?? ''))
      if (active) setLoanAccessEnabled(Boolean(data?.loan_access_enabled))
      if (active) setFinancedPurchaseEnabled(Boolean(data?.financed_purchase_enabled))
      const fullName = data?.full_name?.trim()
      if (active && fullName) {
        setProfileName(fullName)
        setProfileUserId(user.id)
        if (user.user_metadata?.full_name !== fullName) {
          const { error: metadataError } = await supabase.auth.updateUser({ data: { full_name: fullName } })
          if (metadataError) console.warn('No se pudo sincronizar el nombre del perfil:', metadataError.message)
        }
      }
    }

    loadProfileName()

    return () => { active = false }
  }, [user, t.roleProfileMissing, t.roleValueMissing])

  const handleSignOut = async () => {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (!error) {
      setAuthModalOpen(false)
      setCreditsDrawerOpen(false)
      setCurrentPage('home')
    }
  }

  const validateCreditProfile = async authenticatedUser => {
    if (!supabase || !authenticatedUser?.email) {
      setCreditRequestNotice({ type: 'error', message: t.supabaseConfigMissing })
      return
    }

    setCreditProfileChecking(true)
    setCreditRequestNotice(null)
    try {
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('cedula')
        .ilike('email', authenticatedUser.email.trim())
        .maybeSingle()

      if (profileError) throw profileError
      if (!profile?.cedula) {
        setCreditRequestNotice({ type: 'incomplete', message: t.creditProfileIncomplete })
        return
      }

      const { data: client, error: clientError } = await supabase
        .from('Cliente')
        .select('tipo_documento, cedula, direccion, telefono, departamento, ciudad')
        .eq('cedula', profile.cedula)
        .maybeSingle()

      if (clientError) throw clientError

      const requiredFields = ['tipo_documento', 'cedula', 'direccion', 'telefono', 'departamento', 'ciudad']
      const hasCompleteData = client && requiredFields.every(field => (
        client[field] !== null && client[field] !== undefined && String(client[field]).trim() !== ''
      ))

      if (!hasCompleteData) {
        setCreditRequestNotice({ type: 'incomplete', message: t.creditProfileIncomplete })
        return
      }

      setProfileCedula(String(profile.cedula))
      setCreditPdfRequestToken(token => token + 1)
    } catch (error) {
      console.error('No se pudieron validar los datos para la solicitud:', error)
      setCreditRequestNotice({
        type: 'error',
        message: `${t.creditProfileValidationError} ${error?.message || String(error)}`,
      })
    } finally {
      setCreditProfileChecking(false)
    }
  }

  const handleRequestPdf = () => {
    setCreditRequestNotice(null)
    if (!user) {
      setCreditRequestPendingLogin(true)
      setAuthInitialMode('login')
      setAuthModalOpen(true)
      return
    }

    validateCreditProfile(user)
  }

  const handleAuthenticated = authenticatedUser => {
    if (authenticatedUser) setUser(authenticatedUser)
    setAuthModalOpen(false)
    if (creditRequestPendingLogin) {
      setCreditRequestPendingLogin(false)
      if (authenticatedUser) validateCreditProfile(authenticatedUser)
    }
  }

  const handleAuthModalClose = () => {
    setAuthModalOpen(false)
    setCreditRequestPendingLogin(false)
  }

  const selectPage = (page) => {
    setCurrentPage(page)
    if (page !== 'pagar-cuota') setPaymentPurchaseId(null)
    setServicesMenuOpen(false)
  }

  const handlePayCredit = purchaseId => {
    setPaymentPurchaseId(purchaseId)
    selectPage('pagar-cuota')
  }

  const requestSignIn = () => {
    setAuthInitialMode('login')
    setAuthModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased text-gray-900 selection:bg-indigo-500 selection:text-white">
      <nav className="bg-[#1e1b4b] text-gray-100 shadow sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex space-x-2">
            <button onClick={() => selectPage('home')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${currentPage === 'home' ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:text-white hover:bg-indigo-950/40'}`}>
              {t.navHome}
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setServicesMenuOpen(open => !open)}
                aria-haspopup="menu"
                aria-expanded={servicesMenuOpen}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${['divisas', 'prestamos', 'compra-financiada'].includes(currentPage) ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:text-white hover:bg-indigo-950/40'}`}
              >
                {t.navServices}
              </button>
              {servicesMenuOpen && (
                <div role="menu" className="absolute left-0 top-full z-50 mt-2 min-w-48 rounded-md bg-white py-1 text-gray-800 shadow-lg ring-1 ring-black/10">
                  <button role="menuitem" onClick={() => selectPage('divisas')} className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                    {t.serviceCurrencies}
                  </button>
                  {user && loanAccessEnabled && (
                    <button role="menuitem" onClick={() => selectPage('prestamos')} className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                      {t.serviceLoans}
                    </button>
                  )}
                  {user && financedPurchaseEnabled && (
                    <button role="menuitem" onClick={() => selectPage('compra-financiada')} className="block w-full px-4 py-2 text-left text-sm hover:bg-indigo-50">
                      {t.serviceFinancedPurchase}
                    </button>
                  )}
                </div>
              )}
            </div>
            <button onClick={() => selectPage('about')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${currentPage === 'about' ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:text-white hover:bg-indigo-950/40'}`}>
              {t.navAbout}
            </button>
            <button onClick={() => selectPage('contact')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${currentPage === 'contact' ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:text-white hover:bg-indigo-950/40'}`}>
              {t.navContact}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(l => (l === 'es' ? 'en' : 'es'))} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded shadow transition">
              {t.langToggle}
            </button>
            {user ? (
              <button
                type="button"
                onClick={() => setCreditsDrawerOpen(true)}
                aria-label={t.creditsTitle}
                title={t.creditsTitle}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-indigo-300 text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            ) : (
              <button type="button" onClick={() => {
                if (!creditRequestPendingLogin) setAuthInitialMode('login')
                setAuthModalOpen(true)
              }} aria-label={t.account} title={t.account} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-indigo-300 text-white transition hover:bg-indigo-700">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20 21a8 8 0 0 0-16 0m8-10a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" /></svg>
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="flex-grow">
        {currentPage === 'home' && (user ? (
          userRole === null ? (
            <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-6 text-center">
              <p role="status" className="text-sm font-medium text-slate-600">{t.roleLoading}</p>
            </main>
          ) : ['admin', 'administrador'].includes(userRole) ? (
            <AdminDashboard lang={lang} user={user} profileName={profileName} docusignNotice={docusignNotice} />
          ) : (
            <HomeDashboard
              lang={lang}
              user={user}
              profileName={profileName}
              loanAccessEnabled={loanAccessEnabled}
              financedPurchaseEnabled={financedPurchaseEnabled}
              onNavigate={selectPage}
            />
          )
        ) : (
          <Home lang={lang} user={null} profileName="" />
        ))}
        {roleLoadError && user && (
          <p role="alert" className="mx-auto max-w-7xl rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">{t.roleLoadError} {roleLoadError}</p>
        )}
        {currentPage === 'divisas' && <Home lang={lang} user={user} profileName={profileName} />}
        {['prestamos', 'pagar-prestamo', 'mis-prestamos'].includes(currentPage) && user && !loanAccessEnabled && (
          <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-12">
            <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="text-slate-700">{t.loanAccessDenied}</p>
            </section>
          </main>
        )}
        {currentPage === 'prestamos' && loanAccessEnabled && (
          <LoanApplicationPage
            lang={lang}
            user={user}
            onNavigate={selectPage}
            onSignIn={requestSignIn}
          />
        )}
        {['compra-financiada', 'mis-creditos', 'pagar-cuota', 'certificados'].includes(currentPage) && !financedPurchaseEnabled && (
          <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-12">
            <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="text-slate-700">{t.financedPurchaseAccessDenied}</p>
            </section>
          </main>
        )}
        {currentPage === 'compra-financiada' && user && financedPurchaseEnabled && (
          <FinancedPurchase
            lang={lang}
            isAuthenticated={Boolean(user)}
            storageUserId={user?.id}
            isValidatingProfile={creditProfileChecking}
            requestNotice={creditRequestNotice}
            onRequestPdf={handleRequestPdf}
            requestPdfToken={creditPdfRequestToken}
            onPdfRequestOpened={() => setCreditPdfRequestToken(0)}
          />
        )}
        {currentPage === 'mis-creditos' && user && financedPurchaseEnabled && <CreditsPage lang={lang} user={user} onPayCredit={handlePayCredit} />}
        {currentPage === 'pagar-cuota' && user && financedPurchaseEnabled && (
          <InstallmentPaymentPage
            lang={lang}
            user={user}
            profileName={profileName}
            initialPurchaseId={paymentPurchaseId}
            onNavigate={selectPage}
          />
        )}
        {currentPage === 'pagar-prestamo' && loanAccessEnabled && (
          <LoanPaymentPage
            lang={lang}
            user={user}
            profileName={profileName}
            onNavigate={selectPage}
            onSignIn={requestSignIn}
          />
        )}
        {currentPage === 'mis-prestamos' && loanAccessEnabled && (
          <MyLoansPage
            lang={lang}
            user={user}
            onNavigate={selectPage}
            onSignIn={requestSignIn}
          />
        )}
        {currentPage === 'certificados' && user && financedPurchaseEnabled && (
          <CertificatesPage lang={lang} user={user} profileName={profileName} onNavigate={selectPage} />
        )}
        {currentPage === 'update-data' && user && <UpdateProfilePage lang={lang} user={user} profileName={profileName} profileCedula={profileCedula} onProfileCedulaChange={setProfileCedula} />}
        {currentPage === 'about' && <About lang={lang} />}
        {currentPage === 'contact' && <Contact lang={lang} />}
      </div>
      {authModalOpen && (
        <AuthModal
          lang={lang}
          user={user}
          profileName={profileName}
          financedPurchaseEnabled={financedPurchaseEnabled}
          profileComplete={profileComplete}
          profileRequired={false}
          initialMode={authInitialMode}
          onClose={handleAuthModalClose}
          onSignOut={handleSignOut}
          onAuthenticated={handleAuthenticated}
        />
      )}
      {creditsDrawerOpen && user && (
        <AccountMenu
          lang={lang}
          user={user}
          profileName={profileName}
          onClose={() => setCreditsDrawerOpen(false)}
          onSelectPage={page => {
            selectPage(page)
            setCreditsDrawerOpen(false)
          }}
          onSignOut={handleSignOut}
        />
      )}
    </div>
  )
}
