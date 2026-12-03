// Apache River — Definición de secciones, campos y catálogos.
// Para agregar un campo nuevo basta con añadirlo aquí: la tabla y el formulario se actualizan solos.
// Los textos se escriben en español; la traducción al inglés vive en admin-i18n.js.
(function () {
  const I = window.AdminI18n;
  const tr = (s) => I.tr(s);

  const L = {
    unitStatus: [
      ["available", "Disponible"],
      ["reserved", "Reservado"],
      ["rented", "Rentado"],
      ["maintenance", "En mantenimiento"],
    ],
    inquiryStatus: [
      ["new", "Nueva"],
      ["contacted", "Contactada"],
      ["closed", "Cerrada"],
    ],
    tourStatus: [
      ["pending", "Pendiente"],
      ["confirmed", "Confirmada"],
      ["done", "Realizada"],
      ["cancelled", "Cancelada"],
    ],
    gallery: [
      ["interior", "Interior"],
      ["exterior", "Exterior"],
      ["common", "Áreas comunes"],
    ],
    time: [
      ["morning", "Mañana"],
      ["afternoon", "Tarde"],
    ],
    active: [
      ["1", "Activa"],
      ["0", "Inactiva"],
    ],
    plan: [
      ["", "Sin plano"],
      ["A1", "Plan A1"],
      ["A2", "Plan A2"],
      ["B", "Plan B"],
    ],
    building: [
      ["", "—"],
      ["1", "Edificio 1"],
      ["2", "Edificio 2"],
    ],
    mStatus: [
      ["new", "Nueva"],
      ["progress", "En proceso"],
      ["done", "Resuelta"],
      ["cancelled", "Cancelada"],
    ],
  };
  const money = (v) =>
    v || v === 0 ? "$" + Number(v).toLocaleString("en-US") : "—";
  const thumb = (d) =>
    `<div class="thumb" style="background-image:url('${AdminUtil.esc((d.images || [])[0] || "")}')"></div>`;
  const pill = (list, v) =>
    `<span class="pill ${AdminUtil.esc(v)}">${AdminUtil.esc(tr((list.find((x) => x[0] === String(v)) || [0, v || "—"])[1]))}</span>`;
  // Texto bilingüe de un registro: en español prefiere el campo ES, en inglés el EN
  const bi = (d, en, es) =>
    I.lang === "en" ? d[en] || d[es] || "" : d[es] || d[en] || "";

  window.AdminUtil = {
    esc: (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      ),
    money,
    pill,
    bi,
    lists: L,
    timeLabel: (t) => {
      const m = /^(\d{2}):(\d{2})$/.exec(t || "");
      if (m) {
        const h = +m[1];
        return `${h % 12 || 12}:${m[2]} ${h >= 12 ? "PM" : "AM"}`;
      }
      return t === "afternoon"
        ? tr("Tarde")
        : t === "morning"
          ? tr("Mañana")
          : "—";
    },
  };
  const { esc } = window.AdminUtil;

  // Menú lateral: grupos y secciones
  window.ADMIN_MENU = [
    {
      group: "General",
      items: [
        {
          id: "dashboard",
          label: "Resumen",
          icon: "M3 12l9-8 9 8M5 10v10h14V10",
        },
      ],
    },
    {
      group: "Propiedad",
      items: [
        {
          id: "units",
          label: "Departamentos",
          icon: "M4 21V5l8-3 8 3v16M9 21v-5h6v5M9 9h.01M15 9h.01M9 13h.01M15 13h.01",
        },
        {
          id: "gallery",
          label: "Galería",
          icon: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9h.01",
        },
        {
          id: "promos",
          label: "Depósitos y promociones",
          icon: "M20 12l-8 8-9-9V3h8zM7.5 7.5h.01",
        },
      ],
    },
    {
      group: "Personas",
      items: [
        {
          id: "tenants",
          label: "Inquilinos",
          icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M17 4a3.5 3.5 0 0 1 0 7M22 21c0-3-2-5.5-5-6.5",
        },
        {
          id: "inquiries",
          label: "Solicitudes",
          icon: "M4 5h16v11H9l-5 4z",
          badge: "new",
        },
        {
          id: "tours",
          label: "Visitas",
          icon: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4",
          badge: "pending",
        },
      ],
    },
    {
      group: "Mantenimiento",
      items: [
        {
          id: "maintenance",
          label: "Solicitudes",
          icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
          badge: "mnew",
        },
        {
          id: "mcats",
          label: "Categorías",
          icon: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
        },
        {
          id: "mlocs",
          label: "Ubicaciones",
          icon: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
        },
      ],
    },
    {
      group: "Sitio web",
      items: [
        {
          id: "site",
          label: "Contenido del sitio",
          icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 4 6 4 10s-1 7-4 10c-3-3-4-6-4-10s1-7 4-10z",
        },
        {
          id: "backup",
          label: "Respaldo",
          icon: "M12 3v12M7 10l5 5 5-5M4 20h16",
        },
      ],
    },
  ];

  // Categorías y ubicaciones de mantenimiento: dos secciones que comparten la misma
  // colección ("moptions") y se distinguen por el campo "kind".
  const moptSection = (kind, title, singular, noteLabel) => ({
    coll: "moptions",
    kind,
    title,
    singular,
    search: ["nameEn", "nameEs"],
    note: `Estas opciones aparecen en la lista <b>${noteLabel}</b> del formulario de <b>Solicitud de mantenimiento</b> del sitio. Puedes agregar, editar o quitar. Si quitas una, deja de aparecer en el formulario; las solicitudes ya recibidas no cambian. El número de <b>orden</b> define cómo se acomodan (1 aparece primero).`,
    sortFn: (a, b) => (a.order || 0) - (b.order || 0),
    fields: [
      ["nameEn", "Nombre (EN)", "text"],
      ["nameEs", "Nombre (ES)", "text"],
      ["order", "Orden (1, 2, 3…)", "number"],
    ],
    cols: [
      ["Nombre (EN)", (d) => `<b>${esc(d.nameEn || "")}</b>`],
      ["Nombre (ES)", (d) => esc(d.nameEs || "")],
      ["Orden", (d) => esc(d.order ?? "—")],
    ],
  });

  // Colecciones editables (CRUD)
  window.ADMIN_SECTIONS = {
    maintenance: {
      title: "Solicitudes de mantenimiento",
      singular: "solicitud",
      status: "status",
      statusList: L.mStatus,
      search: ["name", "unit", "category", "categoryEs", "location", "locationEs", "description"],
      sort: "created",
      filter: { key: "status", list: L.mStatus, label: "Todos los estados" },
      fields: [
        ["§", "Quién solicita"],
        ["name", "Nombre", "text"],
        ["unit", "Unidad / departamento", "text"],
        ["phone", "Teléfono", "tel"],
        ["email", "Correo", "email"],
        ["§", "Problema"],
        ["category", "Categoría", "text"],
        ["location", "Ubicación", "text"],
        ["description", "Descripción", "area"],
        ["§", "Acceso a la propiedad"],
        [
          "access",
          "¿Permiso para entrar sin avisar?",
          "select",
          [
            ["yes", "Sí, pueden entrar"],
            ["no", "No, hay que coordinar"],
          ],
        ],
        ["accessNotes", "Cuándo se puede entrar / indicaciones", "area"],
        ["§", "Fotos enviadas"],
        ["photos", "Fotos del problema", "attachments"],
        ["§", "Seguimiento"],
        ["status", "Estado", "select", L.mStatus],
        ["notes", "Notas internas", "area"],
      ],
      cols: [
        ["Recibida", (d) => esc((d.created || "").slice(0, 10))],
        [
          "Residente",
          (d) =>
            `<b>${esc(d.name || "")}</b><br><small>${tr("Unidad")} ${esc(d.unit || "—")} · ${esc(d.phone || "")}</small>`,
        ],
        [
          "Problema",
          (d) =>
            `<b>${esc(bi(d, "category", "categoryEs") || "—")}</b> · ${esc(bi(d, "location", "locationEs") || "—")}<br><small>${esc((d.description || "").slice(0, 70))}</small>`,
        ],
        [
          "Acceso",
          (d) =>
            d.access === "yes"
              ? `<span class="pill done">${tr("Pueden entrar")}</span>`
              : `<span class="pill pending">${tr("Coordinar")}</span>`,
        ],
        [
          "Fotos",
          (d) =>
            (d.photos || []).length
              ? "📷 " + d.photos.length
              : "<small>—</small>",
        ],
      ],
    },
    mcats: moptSection(
      "category",
      "Categorías de mantenimiento",
      "categoría",
      "Categoría",
    ),
    mlocs: moptSection(
      "location",
      "Ubicaciones de mantenimiento",
      "ubicación",
      "Ubicación",
    ),
    units: {
      title: "Departamentos",
      singular: "departamento",
      status: "status",
      statusList: L.unitStatus,
      search: ["id", "nameEn", "nameEs", "plan"],
      filter: { key: "status", list: L.unitStatus, label: "Todos los estados" },
      fields: [
        ["§", "Identificación"],
        ["id", "ID único (ej. A4)", "text"],
        ["status", "Estado", "select", L.unitStatus],
        // Solo se muestra cuando el estado es Disponible o En mantenimiento (ver admin.js)
        ["availableFrom", "Disponible desde (vacío = ahora o «Próximamente»)", "date"],
        ["plan", "Plano (grupo en Residencias)", "select", L.plan],
        ["building", "Edificio", "select", L.building],
        ["nameEn", "Nombre (EN) — opcional, ej. One-bedroom", "text"],
        ["nameEs", "Nombre (ES) — opcional, ej. Una habitación", "text"],
        ["§", "Características"],
        ["beds", "Habitaciones", "number"],
        ["baths", "Baños", "number"],
        ["sqft", "Pies²", "number"],
        ["descEn", "Descripción (EN)", "area"],
        ["descEs", "Descripción (ES)", "area"],
        ["featEn", "Características EN (una por línea)", "area"],
        ["featEs", "Características ES (una por línea)", "area"],
        ["§", "Renta"],
        ["price", "Renta mensual (USD)", "number"],
        ["deposit", "Depósito (USD)", "number"],
        ["lease", "Plazo del contrato (EN)", "text"],
        ["leaseEs", "Plazo del contrato (ES)", "text"],
        ["§", "Fotografías"],
        ["images", "La primera foto es la portada", "images"],
      ],
      cols: [
        ["", thumb],
        [
          "Unidad",
          (d) =>
            `<b>${esc(bi(d, "nameEn", "nameEs") || d.id)}</b><br><small>${esc(d.id)}</small>`,
        ],
        [
          "Plano",
          (d) =>
            d.plan
              ? `Plan ${esc(d.plan)}${d.building ? " · " + I.t("Ed. ", "Bldg ") + esc(d.building) : ""}`
              : `<small>${tr("Sin plano")}</small>`,
        ],
        ["Hab. / Baños", (d) => `${d.beds ?? "—"} / ${d.baths ?? "—"}`],
        ["Renta", (d) => money(d.price)],
        ["Depósito", (d) => money(d.deposit)],
        [
          "Disponible desde",
          (d) => {
            if (d.status !== "available" && d.status !== "maintenance")
              return "<small>—</small>";
            if (!d.availableFrom)
              return d.status === "available"
                ? tr("Ahora")
                : `<small>${tr("Sin fecha")}</small>`;
            const dt = new Date(d.availableFrom + "T00:00:00");
            return esc(
              isNaN(dt)
                ? d.availableFrom
                : dt.toLocaleDateString(I.t("es-MX", "en-US"), {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }),
            );
          },
        ],
      ],
    },
    gallery: {
      title: "Galería",
      singular: "foto",
      filter: { key: "cat", list: L.gallery, label: "Todas las categorías" },
      search: ["capEs", "capEn"],
      fields: [
        ["images", "Fotografía", "images", 1],
        ["cat", "Categoría", "select", L.gallery],
        ["capEn", "Pie de foto (EN)", "text"],
        ["capEs", "Pie de foto (ES)", "text"],
      ],
      cols: [
        ["", thumb],
        ["Categoría", (d) => pill(L.gallery, d.cat)],
        ["Pie de foto", (d) => esc(bi(d, "capEn", "capEs"))],
      ],
    },
    promos: {
      title: "Depósitos y promociones",
      singular: "promoción",
      status: "active",
      statusList: L.active,
      search: ["titleEs", "titleEn", "unit"],
      fields: [
        ["titleEn", "Promoción (EN)", "text"],
        ["titleEs", "Promoción (ES)", "text"],
        ["unit", "Unidad (ID; vacío = todas)", "text"],
        ["deposit", "Depósito requerido (USD)", "number"],
        ["until", "Vigente hasta", "date"],
        ["active", "Estado", "select", L.active],
        ["notes", "Condiciones", "area"],
      ],
      cols: [
        ["Promoción", (d) => `<b>${esc(bi(d, "titleEn", "titleEs"))}</b>`],
        ["Unidad", (d) => esc(d.unit || tr("Todas"))],
        ["Depósito", (d) => money(d.deposit)],
        ["Vigencia", (d) => esc(d.until || "—")],
      ],
    },
    tenants: {
      title: "Inquilinos",
      singular: "inquilino",
      search: ["name", "unit", "email", "phone"],
      fields: [
        ["§", "Contacto"],
        ["name", "Nombre completo", "text"],
        ["unit", "Unidad (ID)", "text"],
        ["phone", "Teléfono", "tel"],
        ["email", "Correo", "email"],
        ["emergency", "Contacto de emergencia", "text"],
        ["§", "Contrato"],
        ["leaseStart", "Inicio", "date"],
        ["leaseEnd", "Fin", "date"],
        ["notes", "Notas", "area"],
      ],
      cols: [
        ["Nombre", (d) => `<b>${esc(d.name || "")}</b>`],
        ["Unidad", (d) => esc(d.unit || "—")],
        [
          "Contacto",
          (d) =>
            `${esc(d.phone || "")}<br><small>${esc(d.email || "")}</small>`,
        ],
        ["Fin de contrato", (d) => esc(d.leaseEnd || "—")],
      ],
    },
    inquiries: {
      title: "Solicitudes de información",
      singular: "solicitud",
      status: "status",
      statusList: L.inquiryStatus,
      search: ["name", "email", "message"],
      filter: {
        key: "status",
        list: L.inquiryStatus,
        label: "Todos los estados",
      },
      sort: "created",
      fields: [
        ["name", "Nombre", "text"],
        ["email", "Correo", "email"],
        ["phone", "Teléfono", "tel"],
        ["topic", "Tema", "text"],
        ["message", "Mensaje", "area"],
        ["status", "Estado", "select", L.inquiryStatus],
        ["notes", "Notas internas", "area"],
      ],
      cols: [
        ["Recibida", (d) => esc((d.created || "").slice(0, 10))],
        [
          "Persona",
          (d) =>
            `<b>${esc(d.name || "")}</b><br><small>${esc(d.email || "")} ${esc(d.phone || "")}</small>`,
        ],
        ["Mensaje", (d) => esc((d.message || "").slice(0, 90))],
      ],
    },
    tours: {
      title: "Programación de visitas",
      singular: "visita",
      status: "status",
      statusList: L.tourStatus,
      search: ["name", "unit", "email"],
      filter: { key: "status", list: L.tourStatus, label: "Todos los estados" },
      sort: "date",
      fields: [
        ["name", "Nombre", "text"],
        ["email", "Correo", "email"],
        ["phone", "Teléfono", "tel"],
        ["unit", "Unidad (ID)", "text"],
        ["date", "Fecha", "date"],
        ["time", "Hora", "time"],
        ["status", "Estado", "select", L.tourStatus],
        ["notes", "Notas", "area"],
      ],
      cols: [
        [
          "Fecha",
          (d) =>
            `<b>${esc(d.date || "—")}</b><br><small>${AdminUtil.timeLabel(d.time)}</small>`,
        ],
        [
          "Persona",
          (d) =>
            `${esc(d.name || "")}<br><small>${esc(d.phone || d.email || "")}</small>`,
        ],
        ["Unidad", (d) => esc(d.unit || "—")],
        [
          "SMS",
          (d) =>
            d.smsSent
              ? tr("✓ Enviado")
              : d.smsError
                ? `<small title="${esc(d.smsError)}">${tr("⚠ Falló")}</small>`
                : "<small>—</small>",
        ],
      ],
    },
  };

  // Contenido general del sitio
  window.ADMIN_SITE_FIELDS = [
    ["§", "Banner principal (la foto del inicio)"],
    [
      "heroImage",
      "Foto del banner (si no pones foto, se usa la original)",
      "image",
    ],
    ["heroEn", "Título del banner (EN)", "area"],
    ["heroEs", "Título del banner (ES)", "area"],
    ["§", "Sección «Bienvenido a Apache River»"],
    ["welcomeImage", "Foto de la sección (vacío = la original)", "image"],
    ["welcomeEyebrowEn", "Texto pequeño superior (EN)"],
    ["welcomeEyebrowEs", "Texto pequeño superior (ES)"],
    ["welcomeTitleEn", "Título (EN)", "area"],
    ["welcomeTitleEs", "Título (ES)", "area"],
    ["welcomeTextEn", "Párrafo (EN)", "area"],
    ["welcomeTextEs", "Párrafo (ES)", "area"],
    ["§", "Sección «Los detalles hacen la diferencia» · Encabezado"],
    ["detailsEyebrowEn", "Texto pequeño superior (EN)"],
    ["detailsEyebrowEs", "Texto pequeño superior (ES)"],
    ["detailsTitleEn", "Título (EN)", "area"],
    ["detailsTitleEs", "Título (ES)", "area"],
    ["detailsTextEn", "Párrafo (EN)", "area"],
    ["detailsTextEs", "Párrafo (ES)", "area"],
    ["§", "Sección «Los detalles hacen la diferencia» · Tarjeta 1 (la grande)"],
    ["amenity1Image", "Foto de la tarjeta (vacío = la original)", "image"],
    ["amenity1TitleEn", "Título (EN)"],
    ["amenity1TitleEs", "Título (ES)"],
    ["amenity1TextEn", "Descripción (EN)", "area"],
    ["amenity1TextEs", "Descripción (ES)", "area"],
    ["§", "Sección «Los detalles hacen la diferencia» · Tarjeta 2"],
    ["amenity2Image", "Foto de la tarjeta (vacío = la original)", "image"],
    ["amenity2TitleEn", "Título (EN)"],
    ["amenity2TitleEs", "Título (ES)"],
    ["amenity2TextEn", "Descripción (EN)", "area"],
    ["amenity2TextEs", "Descripción (ES)", "area"],
    ["§", "Sección «Los detalles hacen la diferencia» · Tarjeta 3"],
    ["amenity3Image", "Foto de la tarjeta (vacío = la original)", "image"],
    ["amenity3TitleEn", "Título (EN)"],
    ["amenity3TitleEs", "Título (ES)"],
    ["amenity3TextEn", "Descripción (EN)", "area"],
    ["amenity3TextEs", "Descripción (ES)", "area"],
    ["§", "Datos de contacto"],
    ["phone", "Teléfono"],
    ["email", "Correo electrónico"],
    ["address", "Dirección"],
    ["hours", "Horario de oficina"],
    ["formEndpoint", "URL para recibir formularios (opcional)", "text", 1],
    ["§", "Horario para agendar visitas"],
    [
      "tourDays",
      "Días de visita",
      "select",
      [
        ["1-5", "Lunes a viernes"],
        ["1-6", "Lunes a sábado"],
        ["2-6", "Martes a sábado"],
        ["1-7", "Todos los días"],
      ],
    ],
    ["tourStart", "Primera cita del día", "time"],
    ["tourEnd", "Última cita del día", "time"],
    [
      "tourStep",
      "Separación entre citas",
      "select",
      [
        ["30", "30 minutos"],
        ["60", "1 hora"],
        ["15", "15 minutos"],
      ],
    ],
    ["tourTz", "Zona horaria de la propiedad (ej. America/Phoenix)", "text"],
    ["§", "Pie de página"],
    ["tagEn", "Frase del pie de página (EN)"],
    ["tagEs", "Frase del pie de página (ES)"],
  ];
})();