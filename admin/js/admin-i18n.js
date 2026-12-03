// Apache River — Idioma del panel (ES / EN)
// Las claves son los textos en español; si el idioma es inglés se busca la traducción aquí.
// Para agregar un texto nuevo: escríbelo en español en el código y añade su traducción en EN.
(function () {
  const EN = {
    // Página / estructura
    "Administración | Apache River Apartments": "Administration | Apache River Apartments",
    "Administración": "Administration",
    "Menú principal": "Main menu",
    "Ver sitio web ↗": "View website ↗",
    "Cerrar sesión": "Log out",
    "Abrir menú": "Open menu",
    "Idioma": "Language",
    "Cargando…": "Loading…",
    "Foto original": "Original photo",

    // Menú
    "General": "General",
    "Propiedad": "Property",
    "Personas": "People",
    "Mantenimiento": "Maintenance",
    "Sitio web": "Website",
    "Resumen": "Overview",
    "Departamentos": "Apartments",
    "Galería": "Gallery",
    "Depósitos y promociones": "Deposits & promotions",
    "Inquilinos": "Tenants",
    "Solicitudes": "Requests",
    "Visitas": "Tours",
    "Categorías": "Categories",
    "Ubicaciones": "Locations",
    "Contenido del sitio": "Site content",
    "Respaldo": "Backup",

    // Catálogos
    "Disponible": "Available",
    "Reservado": "Reserved",
    "Rentado": "Rented",
    "En mantenimiento": "Under maintenance",
    "Nueva": "New",
    "Contactada": "Contacted",
    "Cerrada": "Closed",
    "Pendiente": "Pending",
    "Confirmada": "Confirmed",
    "Realizada": "Completed",
    "Cancelada": "Cancelled",
    "Interior": "Interior",
    "Exterior": "Exterior",
    "Áreas comunes": "Common areas",
    "Mañana": "Morning",
    "Tarde": "Afternoon",
    "Activa": "Active",
    "Inactiva": "Inactive",
    "Sin plano": "No plan",
    "Edificio 1": "Building 1",
    "Edificio 2": "Building 2",
    "En proceso": "In progress",
    "Resuelta": "Resolved",
    "Categoría": "Category",
    "Ubicación": "Location",

    // Palabras sueltas de secciones
    "departamento": "apartment",
    "foto": "photo",
    "promoción": "promotion",
    "inquilino": "tenant",
    "solicitud": "request",
    "visita": "tour",
    "categoría": "category",
    "ubicación": "location",

    // Títulos
    "Solicitudes de mantenimiento": "Maintenance requests",
    "Categorías de mantenimiento": "Maintenance categories",
    "Ubicaciones de mantenimiento": "Maintenance locations",
    "Solicitudes de información": "Information requests",
    "Programación de visitas": "Tour scheduling",

    // Notas
    "Estas opciones aparecen en la lista <b>Categoría</b> del formulario de <b>Solicitud de mantenimiento</b> del sitio. Puedes agregar, editar o quitar. Si quitas una, deja de aparecer en el formulario; las solicitudes ya recibidas no cambian. El número de <b>orden</b> define cómo se acomodan (1 aparece primero).":
      "These options appear in the <b>Category</b> list of the site's <b>Maintenance request</b> form. You can add, edit or remove them. If you remove one, it no longer appears in the form; requests already received are not changed. The <b>order</b> number defines how they are arranged (1 appears first).",
    "Estas opciones aparecen en la lista <b>Ubicación</b> del formulario de <b>Solicitud de mantenimiento</b> del sitio. Puedes agregar, editar o quitar. Si quitas una, deja de aparecer en el formulario; las solicitudes ya recibidas no cambian. El número de <b>orden</b> define cómo se acomodan (1 aparece primero).":
      "These options appear in the <b>Location</b> list of the site's <b>Maintenance request</b> form. You can add, edit or remove them. If you remove one, it no longer appears in the form; requests already received are not changed. The <b>order</b> number defines how they are arranged (1 appears first).",

    // Campos comunes
    "Nombre": "Name",
    "Teléfono": "Phone",
    "Correo": "Email",
    "Descripción": "Description",
    "Estado": "Status",
    "Notas": "Notes",
    "Notas internas": "Internal notes",
    "Fecha": "Date",
    "Hora": "Time",
    "Mensaje": "Message",
    "Tema": "Topic",
    "Persona": "Person",
    "Recibida": "Received",
    "Unidad": "Unit",
    "Renta": "Rent",
    "Depósito": "Deposit",
    "Todas": "All",
    "Nombre (EN)": "Name (EN)",
    "Nombre (ES)": "Name (ES)",
    "Orden": "Order",
    "Orden (1, 2, 3…)": "Order (1, 2, 3…)",
    "Descripción (EN)": "Description (EN)",
    "Descripción (ES)": "Description (ES)",
    "Título (EN)": "Title (EN)",
    "Título (ES)": "Title (ES)",
    "Párrafo (EN)": "Paragraph (EN)",
    "Párrafo (ES)": "Paragraph (ES)",
    "Texto pequeño superior (EN)": "Small top text (EN)",
    "Texto pequeño superior (ES)": "Small top text (ES)",

    // Mantenimiento
    "Quién solicita": "Requested by",
    "Unidad / departamento": "Unit / apartment",
    "Problema": "Issue",
    "Acceso a la propiedad": "Property access",
    "¿Permiso para entrar sin avisar?": "Permission to enter without notice?",
    "Sí, pueden entrar": "Yes, they may enter",
    "No, hay que coordinar": "No, needs coordination",
    "Cuándo se puede entrar / indicaciones": "When entry is allowed / instructions",
    "Fotos enviadas": "Submitted photos",
    "Fotos del problema": "Photos of the issue",
    "Seguimiento": "Follow-up",
    "Residente": "Resident",
    "Acceso": "Access",
    "Pueden entrar": "May enter",
    "Coordinar": "Coordinate",
    "Fotos": "Photos",

    // Departamentos
    "Identificación": "Identification",
    "ID único (ej. A4)": "Unique ID (e.g. A4)",
    "Plano (grupo en Residencias)": "Floor plan (group in Residences)",
    "Edificio": "Building",
    "Nombre (EN) — opcional, ej. One-bedroom": "Name (EN) — optional, e.g. One-bedroom",
    "Nombre (ES) — opcional, ej. Una habitación": "Name (ES) — optional, e.g. Una habitación",
    "Características": "Features",
    "Habitaciones": "Bedrooms",
    "Baños": "Bathrooms",
    "Pies²": "Sq ft",
    "Disponible desde (vacío = ahora o «Próximamente»)": "Available from (empty = now or “Coming soon”)",
    "Disponible desde": "Available from",
    "Ahora": "Now",
    "Sin fecha": "No date",
    "Características EN (una por línea)": "Features EN (one per line)",
    "Características ES (una por línea)": "Features ES (one per line)",
    "Renta mensual (USD)": "Monthly rent (USD)",
    "Depósito (USD)": "Deposit (USD)",
    "Plazo del contrato (EN)": "Lease term (EN)",
    "Plazo del contrato (ES)": "Lease term (ES)",
    "Fotografías": "Photographs",
    "La primera foto es la portada": "The first photo is the cover",
    "Plano": "Plan",
    "Hab. / Baños": "Bed / Bath",

    // Galería
    "Fotografía": "Photograph",
    "Pie de foto (EN)": "Caption (EN)",
    "Pie de foto (ES)": "Caption (ES)",
    "Pie de foto": "Caption",
    "Todas las categorías": "All categories",

    // Promociones
    "Promoción (EN)": "Promotion (EN)",
    "Promoción (ES)": "Promotion (ES)",
    "Promoción": "Promotion",
    "Unidad (ID; vacío = todas)": "Unit (ID; empty = all)",
    "Depósito requerido (USD)": "Required deposit (USD)",
    "Vigente hasta": "Valid until",
    "Condiciones": "Terms",
    "Vigencia": "Validity",

    // Inquilinos
    "Contacto": "Contact",
    "Nombre completo": "Full name",
    "Unidad (ID)": "Unit (ID)",
    "Contacto de emergencia": "Emergency contact",
    "Contrato": "Lease",
    "Inicio": "Start",
    "Fin": "End",
    "Fin de contrato": "Lease end",

    // Visitas
    "✓ Enviado": "✓ Sent",
    "⚠ Falló": "⚠ Failed",

    // Listados
    "Buscar…": "Search…",
    "Todos los estados": "All statuses",
    "Editar": "Edit",
    "Eliminar": "Delete",
    "Cancelar": "Cancel",
    "Guardar": "Save",
    "Ningún resultado.": "No results.",
    "Aún no hay registros.": "No records yet.",
    "¿Eliminar este registro? No se puede deshacer.": "Delete this record? This cannot be undone.",
    "Eliminado": "Deleted",
    "Estado actualizado": "Status updated",
    "Guardado": "Saved",
    "El ID es obligatorio": "ID is required",
    "Ya existe un departamento con ese ID": "An apartment with that ID already exists",
    "Cargando fotos…": "Loading photos…",
    "Esta solicitud no trae fotos.": "This request has no photos.",
    "No se pudieron cargar las fotos.": "Could not load photos.",
    "…o pega la URL de una imagen": "…or paste an image URL",
    "Agregar URL": "Add URL",
    "Quitar": "Remove",
    "Mover al inicio": "Move to start",
    "Usar la foto original": "Use the original photo",
    "Foto personalizada.": "Custom photo.",
    "Se usa la foto original del sitio.": "The site's original photo is used.",
    "Subiendo…": "Uploading…",
    "No se pudo subir la foto.": "Could not upload the photo.",

    // Resumen
    "Disponibles": "Available",
    "Reservados": "Reserved",
    "Rentados": "Rented",
    "Solicitudes nuevas": "New requests",
    "Visitas por confirmar": "Tours to confirm",
    "Mantenimiento por atender": "Maintenance to address",
    "Próximas visitas": "Upcoming tours",
    "Sin visitas pendientes.": "No pending tours.",
    "Últimas solicitudes": "Latest requests",
    "Sin solicitudes.": "No requests.",
    "Aún no has descargado ningún respaldo.": "You haven't downloaded any backup yet.",
    " Hazlo ahora para proteger tu información.": " Do it now to protect your information.",
    "Descargar respaldo": "Download backup",

    // Contenido del sitio
    "Lo que cambies aquí se ve en el sitio al guardar. Si dejas una foto vacía, el sitio usa la original. Recuerda pulsar <b>Guardar cambios</b> al terminar.":
      "What you change here shows on the site once saved. If you leave a photo empty, the site uses the original. Remember to press <b>Save changes</b> when you finish.",
    "Guardar cambios": "Save changes",
    "Contenido guardado": "Content saved",
    "Banner principal (la foto del inicio)": "Main banner (the home photo)",
    "Foto del banner (si no pones foto, se usa la original)": "Banner photo (if left empty, the original is used)",
    "Título del banner (EN)": "Banner title (EN)",
    "Título del banner (ES)": "Banner title (ES)",
    "Sección «Bienvenido a Apache River»": "Section “Welcome to Apache River”",
    "Foto de la sección (vacío = la original)": "Section photo (empty = original)",
    "Sección «Los detalles hacen la diferencia» · Encabezado": "Section “Details make the difference” · Header",
    "Sección «Los detalles hacen la diferencia» · Tarjeta 1 (la grande)": "Section “Details make the difference” · Card 1 (the large one)",
    "Sección «Los detalles hacen la diferencia» · Tarjeta 2": "Section “Details make the difference” · Card 2",
    "Sección «Los detalles hacen la diferencia» · Tarjeta 3": "Section “Details make the difference” · Card 3",
    "Foto de la tarjeta (vacío = la original)": "Card photo (empty = original)",
    "Datos de contacto": "Contact details",
    "Correo electrónico": "Email address",
    "Dirección": "Address",
    "Horario de oficina": "Office hours",
    "URL para recibir formularios (opcional)": "URL to receive forms (optional)",
    "Horario para agendar visitas": "Tour scheduling hours",
    "Días de visita": "Tour days",
    "Lunes a viernes": "Monday to Friday",
    "Lunes a sábado": "Monday to Saturday",
    "Martes a sábado": "Tuesday to Saturday",
    "Todos los días": "Every day",
    "Primera cita del día": "First appointment of the day",
    "Última cita del día": "Last appointment of the day",
    "Separación entre citas": "Time between appointments",
    "30 minutos": "30 minutes",
    "1 hora": "1 hour",
    "15 minutos": "15 minutes",
    "Zona horaria de la propiedad (ej. America/Phoenix)": "Property time zone (e.g. America/Phoenix)",
    "Pie de página": "Footer",
    "Frase del pie de página (EN)": "Footer tagline (EN)",
    "Frase del pie de página (ES)": "Footer tagline (ES)",

    // Respaldo
    "Copia de seguridad": "Backup",
    "Es un archivo con toda la información del panel: departamentos, inquilinos, visitas, solicitudes, galería y textos del sitio. Si algo se borra por error, se puede recuperar con él.":
      "A file with all the panel's information: apartments, tenants, tours, requests, gallery and site texts. If something is deleted by mistake, it can be recovered with it.",
    "Descargar respaldo ahora": "Download backup now",
    "Guárdalo en un lugar seguro, como tu correo, Google Drive o una memoria USB. Recomendamos hacerlo una vez al mes. Las fotos no van dentro del archivo: siguen guardadas en línea.":
      "Keep it somewhere safe, like your email, Google Drive or a USB drive. We recommend doing it once a month. Photos are not inside the file: they stay stored online.",
    "Restaurar un respaldo": "Restore a backup",
    "Usa esto solo si perdiste información. Elige un archivo de respaldo y sus datos se cargarán de nuevo. Los registros que ya existan se actualizan con lo del archivo; lo que hayas agregado después no se borra.":
      "Use this only if you lost information. Choose a backup file and its data will be loaded again. Existing records are updated with the file's content; anything you added afterwards is not deleted.",
    "Elegir archivo de respaldo…": "Choose backup file…",
    "Opciones avanzadas (para quien administra el sitio)": "Advanced options (for the site administrator)",
    "Archivo data.js.": "data.js file.",
    "Es una copia de los departamentos y datos de contacto que el sitio usa solo si no logra conectarse a la base de datos. No hace falta en el día a día; conviene generarlo y subirlo al hosting de vez en cuando.":
      "A copy of the apartments and contact details the site uses only if it cannot connect to the database. It isn't needed day to day; it's a good idea to generate it and upload it to the hosting from time to time.",
    "Descargar data.js": "Download data.js",
    "Importar departamentos de muestra.": "Import sample apartments.",
    "Se encontró": "Found",
    "puedes cargarlo a la base de datos una sola vez.": "you can load it into the database once.",
    "Importar desde data.js": "Import from data.js",
    "Respaldo descargado. Guárdalo en un lugar seguro.": "Backup downloaded. Keep it somewhere safe.",
    "Se cargarán los datos de este respaldo. Los registros con el mismo ID se actualizarán; no se borra nada de lo que hayas agregado después. ¿Continuar?":
      "This backup's data will be loaded. Records with the same ID will be updated; nothing you added afterwards is deleted. Continue?",
    "Respaldo restaurado": "Backup restored",
    "El archivo no es un respaldo válido": "The file is not a valid backup",
    "data.js generado": "data.js generated",
    "Departamentos importados": "Apartments imported",

    // Errores de arranque
    "No se pudieron cargar los datos. ¿Ejecutaste el archivo setup.sql en Supabase?":
      "Could not load the data. Did you run the setup.sql file in Supabase?",
    "Falta configurar la conexión. Edita <code>js/supabase-config.js</code> con la URL y la anon key de tu proyecto.":
      "The connection is not configured. Edit <code>js/supabase-config.js</code> with your project's URL and anon key.",

    // Inicio de sesión
    "Inicia sesión para continuar.": "Sign in to continue.",
    "Contraseña": "Password",
    "Entrar": "Sign in",
    "Correo o contraseña incorrectos.": "Incorrect email or password.",
  };

  let lang = "es";
  try {
    lang = localStorage.getItem("adminLang") === "en" ? "en" : "es";
  } catch (e) {
    /* sin almacenamiento */
  }
  document.documentElement.lang = lang;

  window.AdminI18n = {
    get lang() {
      return lang;
    },
    // Traduce un texto escrito en español
    tr(s) {
      return lang === "en" && Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : s;
    },
    // Para textos con partes variables: t("Hola", "Hello")
    t(es, en) {
      return lang === "en" ? en : es;
    },
    set(l) {
      lang = l === "en" ? "en" : "es";
      try {
        localStorage.setItem("adminLang", lang);
      } catch (e) {
        /* sin almacenamiento */
      }
      document.documentElement.lang = lang;
    },
  };
})();