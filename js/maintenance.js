// Apache River — Formulario de solicitud de mantenimiento
(function () {
  const form = document.getElementById("mx-form");
  if (!form) return;
  const SB = window.SUPABASE_CONFIG || {};
  const live = SB.url && !SB.url.includes("TU-PROYECTO");
  const H = { apikey: SB.anonKey, Authorization: "Bearer " + SB.anonKey };
  const MAX_PHOTOS = 5;

  const lang = () => (document.documentElement.lang === "es" ? "es" : "en");
  const refresh = () => window.applyLanguage && window.applyLanguage();
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bi = (en, es) => `data-en="${esc(en)}" data-es="${esc(es)}"`;

  // Listas de respaldo: se usan solo si no se pueden leer las del panel
  const CATS = [["Air & heating", "Aire acondicionado y calefacción"], ["Appliance", "Electrodomésticos"], ["Doors/Windows", "Puertas y ventanas"], ["Electrical/Lighting", "Electricidad e iluminación"], ["Exterior", "Exterior"], ["Flooring", "Pisos"], ["Hardware", "Herrajes y cerraduras"], ["Landscape & Grounds", "Jardinería y áreas exteriores"], ["Laundry Room", "Cuarto de lavado"], ["Multiple", "Varios"], ["Other", "Otro"]];
  const LOCS = [["Bathroom", "Baño"], ["Bedroom", "Recámara"], ["Closet", "Clóset"], ["Exterior", "Exterior"], ["Hall", "Pasillo"], ["Kitchen", "Cocina"], ["Laundry", "Lavandería"], ["Living Room", "Sala"], ["Multiple", "Varios"], ["Patio", "Patio"]];

  const fill = (sel, items) => {
    sel.innerHTML = `<option value="" ${bi("Select…", "Selecciona…")}>Select…</option>` +
      items.map(([en, es]) => `<option value="${esc(en)}" ${bi(en, es)}>${esc(en)}</option>`).join("");
  };
  async function loadOptions() {
    let rows = null;
    if (live) { try { const r = await fetch(`${SB.url}/rest/v1/moptions?select=id,data`, { headers: H }); if (r.ok) rows = await r.json(); } catch (e) { /* se usan las de respaldo */ } }
    const pick = (kind, fallback) => rows && rows.length
      ? rows.map((r) => r.data).filter((d) => d.kind === kind).sort((a, b) => (a.order || 0) - (b.order || 0)).map((d) => [d.nameEn, d.nameEs || d.nameEn])
      : fallback;
    fill(form.querySelector("#mx-category"), pick("category", CATS));
    fill(form.querySelector("#mx-location"), pick("location", LOCS));
    refresh();
  }
  loadOptions();

  // Acceso: si dice "no", se piden indicaciones
  const notes = form.querySelector("#mx-notes");
  form.querySelectorAll('[name="access"]').forEach((r) => r.addEventListener("change", () => { notes.hidden = r.value !== "no"; }));

  // Fotos
  const photos = [], thumbs = form.querySelector("#mx-thumbs"), say0 = () => form.querySelector(".form-status");
  function shrink(file, max = 1600) {
    return new Promise((res, rej) => {
      const img = new Image(), r = new FileReader();
      r.onload = () => { img.src = r.result; };
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => (b ? res(b) : rej(new Error("blob"))), "image/jpeg", 0.8);
      };
      img.onerror = rej; r.readAsDataURL(file);
    });
  }
  function paintThumbs() {
    thumbs.innerHTML = photos.map((p, i) => `<div class="mx-thumb" style="background-image:url('${p.url}')"><button type="button" data-r="${i}" aria-label="Remove">×</button></div>`).join("");
    thumbs.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => { URL.revokeObjectURL(photos[+b.dataset.r].url); photos.splice(+b.dataset.r, 1); paintThumbs(); });
  }
  const say = (en, es, ok) => {
    const s = say0(); s.setAttribute("data-en", en); s.setAttribute("data-es", es);
    s.textContent = lang() === "es" ? es : en; s.className = "form-status " + (ok ? "is-ok" : "is-error");
  };
  form.querySelector("#mx-files").addEventListener("change", async (e) => {
    for (const f of e.target.files) {
      if (photos.length >= MAX_PHOTOS) { say(`You can add up to ${MAX_PHOTOS} photos.`, `Puedes agregar hasta ${MAX_PHOTOS} fotos.`, false); break; }
      try { const blob = await shrink(f); photos.push({ blob, url: URL.createObjectURL(blob) }); }
      catch (x) { say("We could not read that photo. Please try a JPG or PNG.", "No pudimos leer esa foto. Prueba con un JPG o PNG.", false); }
    }
    e.target.value = ""; paintThumbs();
  });

  // Envío
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.elements.website && form.elements.website.value) return; // honeypot
    const f = Object.fromEntries(new FormData(form)), btn = form.querySelector('[type="submit"]');
    if (!live) return say("This form is not connected yet. Please contact us directly.", "Este formulario aún no está conectado. Contáctanos directamente.", false);
    if (!(f.name || "").trim() || !(f.unit || "").trim()) return say("Please enter your name and apartment.", "Escribe tu nombre y tu departamento.", false);
    if ((f.phone || "").replace(/\D/g, "").length < 8) return say("Please enter a valid phone number.", "Escribe un número de teléfono válido.", false);
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) return say("Please check your email address.", "Revisa tu correo electrónico.", false);
    if (!f.category || !f.location) return say("Please choose a category and a location.", "Elige una categoría y una ubicación.", false);
    if ((f.description || "").trim().length < 10) return say("Please describe the problem in a few words.", "Describe el problema en unas palabras.", false);
    if (!f.access) return say("Please tell us if we may enter your home.", "Indica si podemos entrar a tu casa.", false);
    if (f.access === "no" && !(f.accessNotes || "").trim()) return say("Please tell us when we can come in.", "Indica cuándo podemos entrar.", false);

    btn.disabled = true; say("Sending…", "Enviando…", true);
    const id = crypto.randomUUID(), paths = [];
    try {
      for (let i = 0; i < photos.length; i++) {   // 1) fotos al almacenamiento privado
        const path = `${id}/${i + 1}.jpg`;
        const r = await fetch(`${SB.url}/storage/v1/object/maintenance/${path}`, { method: "POST", headers: { ...H, "Content-Type": "image/jpeg" }, body: photos[i].blob });
        if (!r.ok) throw new Error("photo");
        paths.push(path);
      }
      const opt = (sel) => sel.selectedOptions[0];
      const row = {   // 2) la solicitud
        name: f.name.trim(), unit: f.unit.trim(), phone: f.phone.trim(), email: (f.email || "").trim(),
        category: f.category, categoryEs: opt(form.querySelector("#mx-category")).getAttribute("data-es") || f.category,
        location: f.location, locationEs: opt(form.querySelector("#mx-location")).getAttribute("data-es") || f.location,
        description: f.description.trim(), access: f.access, accessNotes: f.access === "no" ? f.accessNotes.trim() : "",
        photos: paths, status: "new", language: lang(), created: new Date().toISOString(), _id: id
      };
      const r = await fetch(`${SB.url}/rest/v1/maintenance`, { method: "POST", headers: { ...H, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ id, data: row }) });
      if (!r.ok) throw new Error("row");
      done(id);
    } catch (err) {
      say("Something went wrong. Please try again or contact us directly.", "Algo salió mal. Inténtalo de nuevo o contáctanos directamente.", false);
    } finally { btn.disabled = false; }
  });

  function done(id) {
    const box = document.createElement("div");
    box.className = "form-panel mx-done";
    box.innerHTML = `<div class="done-mark" aria-hidden="true">✓</div>
      <h2 ${bi("Request received", "Solicitud recibida")}>Request received</h2>
      <p ${bi("Thank you. Our maintenance team will review it and follow up with you.", "Gracias. Nuestro equipo de mantenimiento la revisará y se pondrá en contacto contigo.")}>Thank you. Our maintenance team will review it and follow up with you.</p>
      <p class="mx-ref">#${id.slice(0, 8).toUpperCase()}</p>
      <p><a class="button button-outline" href="index.html" ${bi("Back to home", "Volver al inicio")}>Back to home</a></p>`;
    form.hidden = true; form.after(box); refresh(); box.scrollIntoView({ behavior: "smooth", block: "center" });
  }
})();
