(function () {
  "use strict";

  const SEDES = window.SEDES || [];
  const CONTACTO = window.CONTACTO || {};
  const GALERIA = window.GALERIA || [];
  const VIDEOS = window.VIDEOS || [];
  const DIAS = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  const DIAS_CORTO = ["", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const CORDOBA = [-31.43, -64.17];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { origen: null, dia: 0, seleccion: null, orden: SEDES.map((s) => s.id) };

  /* ---------- utilidades ---------- */
  function distanciaKm(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const fmtKm = (km) => (km < 1 ? `${Math.round(km * 1000 / 50) * 50} m` : `${km.toFixed(km < 10 ? 1 : 0).replace(".", ",")} km`);
  const diasTexto = (dias) => dias.map((d) => DIAS[d]).join(dias.length === 2 ? " y " : ", ");
  const sedeDias = (s) => new Set(s.clases.flatMap((c) => c.dias));

  function linkComoLlegar(s) {
    if (s.precisa) return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;
    const q = `${s.nombre}, ${s.direccion}, ${s.zona}, Córdoba, Argentina`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
  function linkWhatsApp(texto) {
    const n = String(CONTACTO.whatsapp || "").replace(/\D/g, "");
    return n ? `https://wa.me/${n}?text=${encodeURIComponent(texto)}` : "";
  }

  /* ---------- mapa ---------- */
  let map = null;
  const markers = {};
  let userMarker = null;

  function iniciarMapa() {
    if (!window.L) {
      $("#mapa").innerHTML = '<p style="padding:1rem">No se pudo cargar el mapa. Revisá tu conexión.</p>';
      return;
    }
    map = L.map("mapa", { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    map.on("click", () => map.scrollWheelZoom.enable());

    SEDES.forEach((s, i) => {
      const icon = L.divIcon({ className: "", html: `<div class="pin${s.principal ? " pin--main" : ""}"><span>${i + 1}</span></div>`, iconSize: s.principal ? [40, 40] : [34, 34], iconAnchor: s.principal ? [20, 40] : [17, 34], popupAnchor: [0, -32] });
      const m = L.marker([s.lat, s.lng], { icon, title: s.nombre, zIndexOffset: s.principal ? 500 : 0 }).addTo(map);
      m.bindPopup(`${s.principal ? '<em class="popup-main">Sede principal</em>' : ""}<strong>${esc(s.nombre)}</strong>${esc(s.direccion)} · ${esc(s.zona)}<br><a href="${linkComoLlegar(s)}" target="_blank" rel="noopener">Cómo llegar →</a>`);
      m.on("click", () => seleccionar(s.id, { desdeMapa: true }));
      markers[s.id] = m;
    });
    ajustarVista();
  }

  function ajustarVista() {
    if (!map) return;
    const pts = SEDES.map((s) => [s.lat, s.lng]);
    if (state.origen) pts.push([state.origen.lat, state.origen.lng]);
    if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 14 });
    else map.setView(CORDOBA, 12);
  }

  function actualizarPins() {
    SEDES.forEach((s) => {
      const el = markers[s.id] && markers[s.id].getElement();
      if (!el) return;
      const pin = el.querySelector(".pin");
      pin.classList.toggle("is-active", s.id === state.seleccion);
      el.style.opacity = state.dia && !sedeDias(s).has(state.dia) ? 0.35 : 1;
    });
  }

  /* ---------- lista de sedes ---------- */
  function renderLista() {
    const lista = $("#lista-sedes");
    const numero = Object.fromEntries(SEDES.map((s, i) => [s.id, i + 1]));
    const ordenadas = state.orden.map((id) => SEDES.find((s) => s.id === id));
    const masCercana = state.origen ? ordenadas[0].id : null;

    lista.innerHTML = ordenadas.map((s) => {
      const dist = state.origen ? fmtKm(distanciaKm(state.origen, s)) : "";
      const dim = state.dia && !sedeDias(s).has(state.dia);
      const clases = s.clases.map((c) => `
        <li><b>${esc(diasTexto(c.dias))}</b> <span>${esc(c.desde)} a ${esc(c.hasta)} h</span>
        ${c.grupo ? `<span class="sede__grupo">${esc(c.grupo)}</span>` : ""}</li>`).join("");
      const wa = linkWhatsApp(`¡Hola! Quiero info para inscribirme en la sede ${s.nombre}.`);
      return `
        <li class="sede${s.id === masCercana ? " is-nearest" : ""}${s.id === state.seleccion ? " is-selected" : ""}${dim ? " is-dim" : ""}"
            data-id="${esc(s.id)}" tabindex="0" aria-label="${esc(s.nombre)}">
          <div class="sede__top">
            <span class="sede__pin">${numero[s.id]}</span>
            <div>
              ${s.id === masCercana ? '<span class="sede__badge">Más cercana</span>' : ""}
              ${s.principal ? '<span class="sede__badge sede__badge--main">Sede principal</span>' : ""}
              <h3>${esc(s.nombre)}</h3>
              <p class="sede__addr">${esc(s.direccion)} · ${esc(s.zona)}</p>
            </div>
            ${dist ? `<span class="sede__dist" title="Distancia en línea recta">${dist}</span>` : ""}
          </div>
          <ul class="sede__clases">${clases}</ul>
          <div class="sede__actions">
            <a href="${linkComoLlegar(s)}" target="_blank" rel="noopener">Cómo llegar</a>
            ${wa ? `<a class="is-wa" href="${wa}" target="_blank" rel="noopener">Consultar por WhatsApp</a>` : ""}
          </div>
        </li>`;
    }).join("");
    actualizarPins();
  }

  function seleccionar(id, { desdeMapa = false } = {}) {
    state.seleccion = id;
    const s = SEDES.find((x) => x.id === id);
    renderLista();
    const card = $(`.sede[data-id="${CSS.escape(id)}"]`);
    if (desdeMapa && card) {
      const lista = $("#lista-sedes");
      if (lista.scrollHeight > lista.clientHeight) lista.scrollTo({ top: card.offsetTop - lista.offsetTop, behavior: "smooth" });
    }
    if (map && s && !desdeMapa) {
      map.flyTo([s.lat, s.lng], 15, { duration: 0.6 });
      markers[id].openPopup();
      if (window.matchMedia("(max-width: 960px)").matches) $("#mapa").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function eventosLista() {
    const lista = $("#lista-sedes");
    lista.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const card = e.target.closest(".sede");
      if (card) seleccionar(card.dataset.id);
    });
    lista.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("sede")) {
        e.preventDefault();
        seleccionar(e.target.dataset.id);
      }
    });
  }

  /* ---------- sede más cercana ---------- */
  function status(msg, tipo = "") {
    const el = $("#finder-status");
    el.textContent = msg;
    el.className = "finder__status" + (tipo ? ` is-${tipo}` : "");
  }

  function usarOrigen(lat, lng, etiqueta) {
    state.origen = { lat, lng };
    state.orden = [...SEDES].sort((a, b) => distanciaKm(state.origen, a) - distanciaKm(state.origen, b)).map((s) => s.id);
    const cercana = SEDES.find((s) => s.id === state.orden[0]);
    state.seleccion = cercana.id;
    renderLista();
    $("#lista-sedes").scrollTo({ top: 0 });

    if (map) {
      if (userMarker) userMarker.remove();
      userMarker = L.marker([lat, lng], {
        icon: L.divIcon({ className: "", html: '<div class="pin-user"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }),
        title: "Vos", zIndexOffset: 1000
      }).addTo(map).bindTooltip(etiqueta || "Vos", { direction: "top", offset: [0, -10] });
      map.closePopup();
      map.fitBounds([[lat, lng], [cercana.lat, cercana.lng]], { padding: [70, 70], maxZoom: 14 });
    }
    status(`Tu sede más cercana es ${cercana.nombre}, a ${fmtKm(distanciaKm(state.origen, cercana))} en línea recta.`, "ok");
  }

  function geolocalizar() {
    if (!("geolocation" in navigator)) return status("Tu navegador no permite compartir ubicación. Probá escribiendo tu barrio.", "error");
    status("Buscando tu ubicación…");
    navigator.geolocation.getCurrentPosition(
      (pos) => usarOrigen(pos.coords.latitude, pos.coords.longitude, "Tu ubicación"),
      (err) => status(err.code === 1
        ? "No diste permiso de ubicación. Podés escribir tu barrio o dirección."
        : "No pudimos obtener tu ubicación. Probá escribiendo tu barrio.", "error"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  async function buscarBarrio(texto) {
    status(`Buscando "${texto}"…`);
    const params = new URLSearchParams({
      q: `${texto}, Córdoba, Argentina`, format: "json", limit: "1", countrycodes: "ar",
      viewbox: "-64.45,-31.20,-63.95,-31.70", bounded: "1", "accept-language": "es"
    });
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      if (!data.length) return status(`No encontramos "${texto}". Probá con otro barrio o una calle y altura.`, "error");
      usarOrigen(parseFloat(data[0].lat), parseFloat(data[0].lon), texto);
    } catch (e) {
      status("No pudimos buscar la dirección en este momento. Probá con \"Usar mi ubicación\".", "error");
    }
  }

  /* ---------- filtros por día ---------- */
  function eventosFiltros() {
    $$(".chip[data-dia]").forEach((chip) => chip.addEventListener("click", () => {
      state.dia = Number(chip.dataset.dia);
      $$(".chip[data-dia]").forEach((c) => {
        c.classList.toggle("is-active", c === chip);
        c.setAttribute("aria-pressed", c === chip);
      });
      renderLista();
    }));
  }

  /* ---------- semana ---------- */
  function renderSemana() {
    const dias = [1, 2, 3, 4, 5, 6].filter((d) => d <= 5 || SEDES.some((s) => sedeDias(s).has(d)));
    $("#semana").innerHTML = dias.map((d) => {
      const items = SEDES.flatMap((s) => s.clases.filter((c) => c.dias.includes(d)).map((c) => ({ s, c })))
        .sort((a, b) => a.c.desde.localeCompare(b.c.desde));
      return `<div class="day"><h3>${DIAS[d]}</h3>${items.length ? `<ul>${items.map(({ s, c }) => `
        <li><time>${esc(c.desde)} – ${esc(c.hasta)}</time>${esc(s.nombre)}${c.grupo ? `<small>${esc(c.grupo)}</small>` : `<small>${esc(s.zona)}</small>`}</li>`).join("")}</ul>`
        : '<p class="day__empty">Sin clases</p>'}</div>`;
    }).join("");
  }

  /* ---------- galería y contacto ---------- */
  const fotoSrc = (f, thumb) => `assets/fotos/${encodeURIComponent(f.foto)}${thumb ? "-thumb" : ""}.webp`;
  let visibles = [];

  function renderGaleria(grupo = "hoy") {
    if (!GALERIA.length && !VIDEOS.length) { $$("[data-if-galeria]").forEach((a) => a.remove()); return; }
    $("#galeria").hidden = false;
    const hayArchivo = GALERIA.some((f) => f.grupo === "archivo");
    if (!hayArchivo) $$("#galeria .chip[data-grupo]").forEach((c) => (c.hidden = true));
    visibles = GALERIA.filter((f) => !hayArchivo || grupo === "todas" || (f.grupo || "hoy") === grupo);
    $("#galeria-grid").innerHTML = visibles.map((f, i) => `
      <figure class="${f.ancho ? "is-wide" : ""}">
        <button type="button" data-idx="${i}" aria-label="Ampliar: ${esc(f.alt)}">
          <img src="${fotoSrc(f, true)}" alt="${esc(f.alt)}" loading="lazy">
        </button>
      </figure>`).join("");
  }

  function eventosGaleria() {
    $$("#galeria .chip[data-grupo]").forEach((chip) => chip.addEventListener("click", () => {
      $$("#galeria .chip[data-grupo]").forEach((c) => c.classList.toggle("is-active", c === chip));
      renderGaleria(chip.dataset.grupo);
    }));

    const dlg = $("#lightbox");
    if (!dlg || typeof dlg.showModal !== "function") return;
    let actual = 0;
    const mostrar = (i) => {
      actual = (i + visibles.length) % visibles.length;
      const f = visibles[actual];
      $("img", dlg).src = fotoSrc(f, false);
      $("img", dlg).alt = f.alt;
      $("figcaption", dlg).textContent = f.alt;
    };
    $("#galeria-grid").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-idx]");
      if (!b) return;
      mostrar(Number(b.dataset.idx));
      dlg.showModal();
    });
    $(".lightbox__close", dlg).addEventListener("click", () => dlg.close());
    $(".lightbox__prev", dlg).addEventListener("click", () => mostrar(actual - 1));
    $(".lightbox__next", dlg).addEventListener("click", () => mostrar(actual + 1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") mostrar(actual - 1);
      if (e.key === "ArrowRight") mostrar(actual + 1);
    });
  }

  function renderHistoria() {
    const H = window.HISTORIA || {};
    const intro = (H.intro || []).filter(Boolean);
    const hitos = (H.hitos || []).filter((h) => h && (h.titulo || h.texto || h.etapa));
    if (!intro.length && !hitos.length) { $$("[data-if-historia]").forEach((a) => a.remove()); return; }
    $("#historia").hidden = false;

    $("#historia-intro").innerHTML = intro.map((p) => `<p>${esc(p)}</p>`).join("");

    const portada = $("#historia-portada");
    if (H.portada && H.portada.foto) {
      portada.hidden = false;
      $("img", portada).src = fotoSrc(H.portada, false);
      $("img", portada).alt = H.portada.texto || "";
      $("figcaption", portada).textContent = H.portada.texto || "";
    }

    if (H.cita && H.cita.texto) {
      const c = $("#historia-cita");
      c.hidden = false;
      $("p", c).textContent = `“${H.cita.texto}”`;
      $("cite", c).textContent = H.cita.autor ? `— ${H.cita.autor}` : "";
    }

    let lado = 0;
    $("#historia-hitos").innerHTML = hitos.map((h) => h.etapa
      ? `<li class="etapa"><span>${esc(h.etapa)}</span></li>`
      : `
      <li class="hito${h.foto ? " has-foto" : ""}${lado++ % 2 ? " is-alt" : ""}">
        <span class="hito__anio">${esc(h.anio || "")}</span>
        <div class="hito__body">
          ${h.titulo ? `<h3>${esc(h.titulo)}</h3>` : ""}
          ${h.texto ? `<p>${esc(h.texto)}</p>` : ""}
          ${h.foto ? `<img src="${fotoSrc(h, true)}" alt="${esc(h.alt || h.titulo || "")}" loading="lazy">` : ""}
        </div>
      </li>`).join("");

    if (H.creditos) $("#historia-creditos").textContent = H.creditos;

    if (GALERIA.some((f) => f.grupo === "archivo")) {
      $("#historia-archivo").hidden = false;
      $("#historia-archivo a").addEventListener("click", () => {
        const chip = $('#galeria .chip[data-grupo="archivo"]');
        if (chip) chip.click();
      });
    }
  }

  function renderVideos() {
    if (!VIDEOS.length) return;
    $("#videos-wrap").hidden = false;
    $("#videos-grid").innerHTML = VIDEOS.map((v) => {
      const base = `assets/videos/${encodeURIComponent(v.video)}`;
      return `<figure class="video">
        <video controls preload="none" playsinline poster="${base}.jpg"><source src="${base}.mp4" type="video/mp4"></video>
        <figcaption>${esc(v.titulo)}</figcaption>
      </figure>`;
    }).join("");
    // Solo un video reproduciéndose a la vez
    $$("#videos-grid video").forEach((vid) => vid.addEventListener("play", () =>
      $$("#videos-grid video").forEach((o) => { if (o !== vid) o.pause(); })));
  }

  /* Íconos de redes: si el dato está vacío quedan visibles como "Próximamente". */
  const ICONOS = {
    instagram: '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1v8c-.1 2.7-1.4 4-4.1 4.1h-8c-2.7-.1-4-1.4-4.1-4.1v-8C4 5.3 5.3 4 8 3.9h4Zm0-1.8H7.9C4.3 2.2 2.2 4.2 2 7.9v8.2c.2 3.7 2.2 5.7 5.9 5.9h8.2c3.7-.2 5.7-2.2 5.9-5.9V7.9c-.2-3.7-2.2-5.7-5.9-5.9H12Z"/>',
    tiktok: '<path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"/>',
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/>',
    facebook: '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12Z"/>',
    email: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5v2.2Z"/>'
  };
  function renderSocial() {
    const urls = {
      whatsapp: linkWhatsApp("¡Hola! Quiero información para empezar karate."),
      instagram: CONTACTO.instagram ? `https://www.instagram.com/${encodeURIComponent(CONTACTO.instagram)}/` : "",
      tiktok: CONTACTO.tiktok ? `https://www.tiktok.com/@${encodeURIComponent(CONTACTO.tiktok)}` : "",
      facebook: CONTACTO.facebook || "",
      email: CONTACTO.email ? `mailto:${CONTACTO.email}` : ""
    };
    const nombres = { whatsapp: "WhatsApp", instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", email: "Email" };
    const html = Object.keys(ICONOS).map((k) => {
      const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[k]}</svg>`;
      return urls[k]
        ? `<a class="social__item" href="${esc(urls[k])}" target="_blank" rel="noopener" aria-label="${nombres[k]}" title="${nombres[k]}">${svg}</a>`
        : `<span class="social__item is-pending" role="img" aria-label="${nombres[k]} (próximamente)" title="${nombres[k]}: próximamente">${svg}</span>`;
    }).join("");
    $$("[data-social]").forEach((el) => (el.innerHTML = html));
  }

  function renderContacto() {
    const cont = $("#contacto-acciones");
    const extra = [];
    const wa = linkWhatsApp("¡Hola! Quiero información para empezar karate.");
    if (wa) extra.push(`<a class="btn btn--light" href="${wa}" target="_blank" rel="noopener">Escribinos por WhatsApp</a>`);
    if (extra.length) {
      cont.innerHTML = extra.join("") + '<a href="#sedes" class="btn btn--outline-light">Buscar mi sede</a>';
    }
    const navCta = $(".nav__menu .btn");
    if (wa) { navCta.href = wa; navCta.target = "_blank"; navCta.rel = "noopener"; }
  }

  /* ---------- nav móvil ---------- */
  function eventosNav() {
    const toggle = $(".nav__toggle"), menu = $("#menu");
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-count-sedes]").forEach((el) => (el.textContent = SEDES.length));
    const diasConClase = new Set(SEDES.flatMap((s) => [...sedeDias(s)]));
    $$("[data-count-dias]").forEach((el) => (el.textContent = diasConClase.size));
    $("#anio").textContent = new Date().getFullYear();

    iniciarMapa();
    renderLista();
    renderSemana();
    renderGaleria();
    renderHistoria();
    renderVideos();
    eventosGaleria();
    renderContacto();
    renderSocial();
    eventosLista();
    eventosFiltros();
    eventosNav();

    $("#btn-ubicacion").addEventListener("click", geolocalizar);
    $("#form-barrio").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("#input-barrio").value.trim();
      if (v) buscarBarrio(v);
    });
  });
})();
