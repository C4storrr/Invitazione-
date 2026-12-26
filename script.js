/* Lógica de la invitación. Los datos se cambian en config.js y los estilos en estilos.js / estilos.css. */
function iniciarInvitacion(CONFIG) {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);
  const enMarco = window.parent !== window;

  const C = Object.assign({
    titulo: "Mis XV Años", nombreCorto: "", inicial: "", lema: "",
    eventos: [], regalos: [], galeria: [], regaloTitulo: "Tu presencia es mi mejor regalo", regaloNota: "",
    fotoPrincipal: "", fotoCierre: "", formulario: true, maxPersonas: 6, duracionHoras: 6,
    padrinosLista: [], coloresReservados: [], vestimentaEllas: "", vestimentaEllos: "",
    hashtag: "", albumLink: "", hospedaje: [], hospedajeNota: "", preguntas: [],
    compartir: true, textos: {},
  }, CONFIG);
  C.nombreCorto = C.nombreCorto || C.nombre.split(" ")[0];

  /* ---------- Estilo ---------- */
  const idEstilo = ESTILOS[params.get("estilo")] ? params.get("estilo") : (ESTILOS[C.estilo] ? C.estilo : "cuento");
  const E = ESTILOS[idEstilo];
  const raiz = document.documentElement;
  raiz.dataset.estilo = idEstilo;
  raiz.dataset.portada = E.portada || "";
  const css = (v) => getComputedStyle(raiz).getPropertyValue(v).trim();
  $$("use[data-motivo]").forEach((u) => u.setAttribute("href", `#m-${E.motivo}`));
  $$("use[data-adorno]").forEach((u) => u.setAttribute("href", `#m-${E.adorno || E.motivo}`));
  $("#patronRect").setAttribute("fill", `url(#p-${E.patron})`);
  $("#espejo").dataset.marco = E.marco;
  $("#marcoUse").setAttribute("href", `#marco-${E.marco}`);
  // (en elementos <svg> la propiedad .hidden no existe: se usa el atributo)
  if (E.lazo === false) $$(E.portada === "real" ? ".escena-lazo" : ".escena-lazo, .espejo-lazo").forEach((el) => el.setAttribute("hidden", ""));
  if (E.portada === "real") {
    // Interior como el diseño de Canva: marco de camafeo, separadores con manzana y enredaderas con manzanas
    $("#espejo").dataset.marco = "camafeo";
    $("#marcoUse").setAttribute("href", "#marco-camafeo");
    $$('use[href="#orn-linea"]').forEach((u) => u.setAttribute("href", "#orn-real"));
    $$(".cuerpo > .borde rect").forEach((r) => r.setAttribute("fill", "url(#pBordeReal)"));
  }
  $('meta[name="theme-color"]').setAttribute("content", css("--fondo"));
  if (E.portada === "real") $(".escena-motivo use").setAttribute("href", "#m-corona");

  /* ---------- Avisos breves y copiar al portapapeles ---------- */
  let avisoReloj;
  function aviso(texto) {
    const a = $("#aviso");
    a.textContent = texto;
    a.classList.add("ver");
    clearTimeout(avisoReloj);
    avisoReloj = setTimeout(() => a.classList.remove("ver"), 2400);
  }
  async function copiar(texto, mensaje) {
    let ok = false;
    try { await navigator.clipboard.writeText(texto); ok = true; } catch {}
    if (!ok) {
      const t = document.createElement("textarea");
      t.value = texto; t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch {}
      t.remove();
    }
    aviso(ok ? mensaje : "No se pudo copiar");
  }
  // Botón con forma de píldora (mapas, hoteles, listas de regalos…)
  // Solo enlaces http(s), tel: o rutas del proyecto (nunca «javascript:»)
  const seguro = (u) => {
    const s = String(u || "").trim();
    return /^(https?:|tel:)/i.test(s) || !/^[a-z][a-z0-9+.-]*:/i.test(s) ? s : "";
  };
  function enlace(href, texto, icono) {
    const a = document.createElement("a");
    a.className = "btn-mapa"; a.href = seguro(href) || "#";
    if (!href.startsWith("tel:")) { a.target = "_blank"; a.rel = "noopener"; }
    if (icono) a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${icono}"/></svg>`;
    const s = document.createElement("span");
    s.textContent = texto;
    a.appendChild(s);
    return a;
  }

  /* ---------- Fecha ---------- */
  const [d, t = "00:00"] = C.fecha.split("T");
  const [Y, M, D] = d.split("-").map(Number);
  const [h, mi] = t.split(":").map(Number);
  const fecha = new Date(Y, M - 1, D, h, mi);
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  const CORTOS = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
  const ROMANOS = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
  const h12 = ((h + 11) % 12) + 1;
  const mes = MESES[M - 1];

  const datos = {
    ...C,
    inicial: (C.inicial || C.nombre.trim().charAt(0)).toUpperCase(),
    fechaPunto: `${pad(D)} · ${ROMANOS[M - 1]} · ${Y}`,
    mesNombre: mes,
    diaCorto: CORTOS[fecha.getDay()],
    diaNum: pad(D),
    anio: Y,
    horaTxt: `${DIAS[fecha.getDay()]} · ${h12}:${pad(mi)} ${h < 12 ? "a. m." : "p. m."}`,
    fechaLarga: `${DIAS[fecha.getDay()].charAt(0).toUpperCase() + DIAS[fecha.getDay()].slice(1)} ${D} de ${mes} de ${Y} · ${h12}:${pad(mi)} ${h < 12 ? "a. m." : "p. m."}`,
  };
  $$("[data-bind]").forEach((el) => {
    const v = datos[el.dataset.bind];
    if (v !== undefined && v !== "") el.textContent = v;
    else if (v === "") el.hidden = true;
  });
  // Portada «real»: «Mis» pequeño encima del resto del título (como el video)
  const tituloEsc = $(".escena-titulo .titulo-xv");
  const partes = String(C.titulo).match(/^(mis)\s+(.+)$/i);
  if (E.portada === "real" && partes) {
    const mis = document.createElement("span");
    mis.className = "titulo-mis"; mis.textContent = partes[1];
    const resto = document.createElement("span");
    resto.textContent = partes[2];
    tituloEsc.replaceChildren(mis, resto);
  }

  /* ---------- Textos: los del estilo y, encima, los de config.js ---------- */
  const T = Object.assign({}, E.textos, C.textos);
  $$("[data-texto]").forEach((el) => {
    const v = T[el.dataset.texto];
    if (v === undefined || v === null) return;
    el.textContent = v;
    el.hidden = String(v) === "";
  });

  $$(".sello-letra").forEach((el) => (el.textContent = datos.inicial));
  document.title = `${C.titulo} · ${C.nombre}`;

  // Ícono de la pestaña: sello con la inicial y los colores del estilo
  const letra = datos.inicial.replace(/[<>&"']/g, "");
  const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="${css("--banda")}" stroke="${css("--metal-2")}" stroke-width="4"/><text x="32" y="44" font-family="Georgia,serif" font-size="34" text-anchor="middle" fill="${css("--metal-1")}">${letra}</text></svg>`;
  $('link[rel="icon"]').href = "data:image/svg+xml," + encodeURIComponent(icono);

  /* ---------- Invitación personalizada: ?invitado=Familia%20Pérez&pases=4&folio=XV-001 ---------- */
  const invitado = (params.get("invitado") || "").trim().slice(0, 80);
  const pases = Math.max(0, Math.min(30, parseInt(params.get("pases"), 10) || 0));
  const folio = (params.get("folio") || "").trim().slice(0, 24);
  if (invitado) {
    $$(".para").forEach((p) => { $("span", p).textContent = invitado; p.hidden = false; });
    $("#paseNombre").textContent = invitado;
    $("#pase").hidden = false;
  }
  if (pases) {
    $("#paseNum").textContent = pases === 1 ? "1 pase" : `${pases} pases`;
    $("#pase").hidden = false;
  }
  if (folio) {
    $("#paseFolio").textContent = `Pase N.º ${folio}`;
    $("#paseFolio").hidden = false;
    $("#pase").hidden = false;
  }

  /* ---------- Agregar al calendario ---------- */
  const fin = new Date(fecha.getTime() + C.duracionHoras * 3600e3);
  const sello = (f) => `${f.getFullYear()}${pad(f.getMonth() + 1)}${pad(f.getDate())}T${pad(f.getHours())}${pad(f.getMinutes())}00`;
  const lugar = (C.eventos[0] && (C.eventos[0].direccion || C.eventos[0].lugar)) || "";
  const tituloCal = `${C.titulo} · ${C.nombre}`;
  $("#calGoogle").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(tituloCal)}&dates=${sello(fecha)}/${sello(fin)}` +
    `&details=${encodeURIComponent(C.frase || "")}&location=${encodeURIComponent(lugar)}`;
  $("#calIcs").onclick = () => {
    const esc = (s) => String(s).replace(/[\\;,]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitacion XV//ES", "BEGIN:VEVENT",
      `UID:xv-${sello(fecha)}@invitacion`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART:${sello(fecha)}`, `DTEND:${sello(fin)}`,
      `SUMMARY:${esc(tituloCal)}`, `LOCATION:${esc(lugar)}`, `DESCRIPTION:${esc(C.frase || "")}`,
      "END:VEVENT", "END:VCALENDAR",
    ].map((l) => l.match(/.{1,60}/g).join("\r\n ")).join("\r\n"); // líneas cortas, como pide el formato
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "xv-anos.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  /* ---------- Padres y padrinos ---------- */
  $$("[data-nombres]").forEach((el) => {
    String(C[el.dataset.nombres] || "").split("\n").filter(Boolean).forEach((n, i) => {
      if (i) { const a = document.createElement("span"); a.className = "amp"; a.textContent = "&"; el.appendChild(a); }
      el.appendChild(document.createTextNode(n));
    });
  });
  const tiene = (k) => !!String(C[k] || "").trim();
  $('[data-nombres="padres"]').closest(".familia-bloque").hidden = !tiene("padres");
  $('[data-nombres="padrinos"]').closest(".familia-bloque").hidden = !tiene("padrinos");
  $(".familia-sep").hidden = !(tiene("padres") && tiene("padrinos"));
  $(".familia").hidden = !(tiene("padres") || tiene("padrinos"));

  // Padrinos de honor: [{ rol: "Padrinos de anillo", nombres: "…" }]
  const padrinos = (C.padrinosLista || []).filter((p) => p && (p.nombres || p.rol));
  if (padrinos.length) {
    $("#padrinosSec").hidden = false;
    padrinos.forEach((p) => {
      const li = document.createElement("li");
      li.className = "padrino r";
      li.innerHTML = '<p class="padrino-rol"></p><p class="padrino-nombres"></p>';
      $(".padrino-rol", li).textContent = p.rol || "";
      $(".padrino-nombres", li).textContent = p.nombres || "";
      $("#padrinosLista").appendChild(li);
    });
  }

  /* ---------- Fotos ---------- */
  if (C.fotoPrincipal) {
    const img = $("#fotoPrincipal");
    img.src = C.fotoPrincipal; img.hidden = false;
    $("#silueta").setAttribute("hidden", "");
  }
  // Personaje del estilo (p. ej. Blancanieves): en el espejo si no hay foto, y en el cierre.
  // Con «personajeImagen» se usa tu propio PNG en lugar del dibujo incluido (en cualquier estilo).
  const imgPersonaje = seguro(C.personajeImagen);
  const personaje = C.personaje !== false && (imgPersonaje || E.personaje);
  if (personaje) {
    if (imgPersonaje) {
      const img = (clase) => {
        const i = document.createElement("img");
        i.className = clase; i.src = imgPersonaje; i.alt = ""; i.decoding = "async";
        return i;
      };
      $("#personajeEspejo").replaceWith(Object.assign(img("espejo-personaje espejo-personaje-img"), { id: "personajeEspejo", hidden: true }));
      $("#cierrePersonaje svg").replaceWith(img("cierre-personaje-img"));
    } else {
      $$("use[data-personaje]").forEach((u) => u.setAttribute("href", `#personaje-${E.personaje}`));
    }
    if (!C.fotoPrincipal && E.portada !== "real") { $("#personajeEspejo").removeAttribute("hidden"); $("#silueta").setAttribute("hidden", ""); }
    $("#cierrePersonaje").hidden = false;
    $(".cierre-motivo").hidden = true;
  }
  if (C.fotoCierre) {
    $("#fotoCierre").src = C.fotoCierre;
    $("#cierreFoto").hidden = false;
  }

  if (E.portada === "real") {
    // Camafeo: tu foto principal, o tu PNG (personajeImagen), o el busto dorado incluido
    $("#silueta").setAttribute("hidden", "");
    if (C.fotoPrincipal) $("#camafeoDama").setAttribute("hidden", "");
    else if (personaje && imgPersonaje) { $("#camafeoDama").setAttribute("hidden", ""); $("#personajeEspejo").removeAttribute("hidden"); }
    // Reproductor como en el diseño de Canva
    $("#btnAtras use").setAttribute("href", "#i-salto-atras");
    $("#btnAdelante use").setAttribute("href", "#i-salto-adelante");
  }

  /* ---------- Ubicación ---------- */
  const ubicacion = String(C.ubicacion || "").trim();
  if (ubicacion) {
    $("#verUbicacion").href = /^https?:/i.test(ubicacion)
      ? seguro(ubicacion)
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ubicacion)}`;
    $("#verUbicacion").hidden = false;
  }
  $(".rsvp-limite").hidden = !C.fechaLimite;

  /* ---------- Itinerario ---------- */
  const ICONOS = ["iglesia", "salon", "copas", "vals", "pastel", "cena"];
  const listaEventos = $("#eventos");
  $("#itinerario").hidden = !C.eventos.length;
  C.eventos.forEach((ev) => {
    const li = document.createElement("li");
    li.className = "evento r";
    const icono = ICONOS.includes(ev.icono) ? ev.icono : "salon";
    // Con «direccion» se arman solos los enlaces de Google Maps y Waze
    const dir = String(ev.direccion || "").trim();
    const mapa = ev.mapa || (dir ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dir)}` : "");
    const waze = ev.waze || (dir ? `https://waze.com/ul?q=${encodeURIComponent(dir)}&navigate=yes` : "");
    li.innerHTML = `
      <div class="cartela">
        <svg viewBox="0 0 300 210" aria-hidden="true"><use href="#cartela"/></svg>
        <div class="cartela-contenido">
          <h3 class="evento-titulo"></h3>
          <p class="evento-hora"></p>
          <p class="evento-lugar"></p>
          <div class="evento-botones"></div>
        </div>
      </div>
      <svg class="evento-ico" viewBox="0 0 64 64" aria-hidden="true"><use href="#i-${icono}"/></svg>`;
    $(".evento-titulo", li).textContent = ev.titulo;
    $(".evento-hora", li).textContent = ev.hora || "";
    if (ev.lugar) $(".evento-lugar", li).textContent = ev.lugar; else $(".evento-lugar", li).remove();
    const botones = $(".evento-botones", li);
    if (mapa) botones.appendChild(enlace(mapa, waze ? "Ubicación" : "Ver ubicación", "i-pin"));
    if (waze) botones.appendChild(enlace(waze, "Waze", "i-ruta"));
    if (!mapa && !waze) botones.remove();
    listaEventos.appendChild(li);
  });

  /* ---------- Calendario ---------- */
  const cal = $("#calendario");
  cal.innerHTML = `
    <div class="cal-cabeza"><span class="cal-mes metal"></span><svg class="cal-motivo" aria-hidden="true"><use href="#m-${E.motivo}"/></svg></div>
    <div class="cal-grid"></div>`;
  $(".cal-mes", cal).textContent = mes.charAt(0).toUpperCase() + mes.slice(1);
  const grid = $(".cal-grid", cal);
  const desdeLunes = E.portada === "real";
  (desdeLunes ? ["L","M","M","J","V","S","D"] : ["D","L","M","M","J","V","S"]).forEach((l) => {
    const c = document.createElement("div");
    c.className = "dow"; c.textContent = l; grid.appendChild(c);
  });
  const primero = (new Date(Y, M - 1, 1).getDay() + (desdeLunes ? 6 : 0)) % 7;
  const total = new Date(Y, M, 0).getDate();
  for (let i = 0; i < primero; i++) grid.appendChild(document.createElement("div"));
  for (let n = 1; n <= total; n++) {
    const c = document.createElement("div");
    c.className = "d";
    if (n === D) {
      c.classList.add("gran");
      c.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-corazon"/></svg>';
      c.setAttribute("aria-label", `${n} de ${mes}, el gran día`);
    }
    c.append(String(n));
    grid.appendChild(c);
  }

  /* ---------- Cuenta regresiva ---------- */
  const cd = { D: $("#cdD"), H: $("#cdH"), M: $("#cdM"), S: $("#cdS") };
  function pon(el, v) {
    if (el.textContent === v) return;
    el.textContent = v;
    el.classList.remove("cambia");
    void el.offsetWidth;
    el.classList.add("cambia");
  }
  let reloj;
  function tick() {
    let s = Math.floor((fecha - new Date()) / 1000);
    if (s <= 0) {
      $("#cuenta").hidden = true; $("#cuentaFin").hidden = false;
      clearInterval(reloj); return;
    }
    const dd = Math.floor(s / 86400); s %= 86400;
    const hh = Math.floor(s / 3600); s %= 3600;
    pon(cd.D, pad(dd)); pon(cd.H, pad(hh)); pon(cd.M, pad(Math.floor(s / 60))); pon(cd.S, pad(s % 60));
  }
  tick();
  reloj = setInterval(tick, 1000);

  /* ---------- Vestimenta: detalle y colores reservados ---------- */
  if (C.vestimentaEllas || C.vestimentaEllos) {
    $("#vestTipos").hidden = false;
    [["#vestEllas", C.vestimentaEllas], ["#vestEllos", C.vestimentaEllos]].forEach(([sel, txt]) => {
      if (txt) $(`${sel} p`).textContent = txt; else $(sel).hidden = true;
    });
  }
  // Acepta "#c4142a" o { nombre: "Rojo", color: "#c4142a" }
  const colores = (C.coloresReservados || []).map((c) => (typeof c === "string" ? { color: c } : c)).filter((c) => c && c.color);
  if (colores.length) {
    $("#colores").hidden = false;
    colores.forEach((c) => {
      const li = document.createElement("li");
      li.className = "color";
      li.title = c.nombre || c.color;
      li.innerHTML = "<i></i><small></small>";
      $("i", li).style.setProperty("--c", c.color);
      if (c.nombre) $("small", li).textContent = c.nombre; else $("small", li).remove();
      $("#coloresLista").appendChild(li);
    });
  }

  /* ---------- Galería ---------- */
  const pista = $("#galeria");
  const fotos = C.galeria.filter(Boolean);
  if (!fotos.length) $("#galeriaSec").hidden = true;
  fotos.forEach((src, i) => {
    const f = document.createElement("figure");
    f.className = "foto";
    const marco = document.createElement("div");
    marco.className = "foto-marco";
    if (src === "demo") {
      marco.innerHTML = `<div class="foto-demo"><svg aria-hidden="true"><use href="#m-${E.motivo}"/></svg><b>Recuerdo ${i + 1}</b><small>Reemplaza con tu foto</small></div>`;
    } else {
      const img = document.createElement("img");
      img.loading = "lazy"; img.src = src; img.alt = `Recuerdo ${i + 1}`;
      marco.appendChild(img);
    }
    f.appendChild(marco);
    pista.appendChild(f);
  });
  const slides = $$(".foto", pista);
  const puntos = $("#gPuntos");
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Ver foto ${i + 1}`);
    b.onclick = () => { ir(i); pausaAuto(); };
    puntos.appendChild(b);
  });
  let actual = 0;
  const marcar = () => {
    actual = Math.round(pista.scrollLeft / pista.clientWidth);
    $$("button", puntos).forEach((b, i) => b.classList.toggle("actual", i === actual));
  };
  const ir = (i) => pista.scrollTo({ left: ((i + slides.length) % slides.length) * pista.clientWidth, behavior: reducido ? "auto" : "smooth" });
  let rafG;
  pista.addEventListener("scroll", () => { cancelAnimationFrame(rafG); rafG = requestAnimationFrame(marcar); }, { passive: true });
  $("#gPrev").onclick = () => { ir(actual - 1); pausaAuto(); };
  $("#gNext").onclick = () => { ir(actual + 1); pausaAuto(); };
  if (slides.length < 2) { $("#gPrev").hidden = $("#gNext").hidden = true; puntos.hidden = true; }
  marcar();
  // Avance automático cuando la galería está a la vista
  let galVisible = false, pausaHasta = 0;
  const pausaAuto = () => (pausaHasta = Date.now() + 9000);
  pista.addEventListener("pointerdown", pausaAuto, { passive: true });
  pista.addEventListener("touchstart", pausaAuto, { passive: true });
  new IntersectionObserver(([e]) => (galVisible = e.isIntersecting), { threshold: .5 }).observe(pista);
  if (!reducido && slides.length > 1) setInterval(() => { if (galVisible && $("#visor").hidden && Date.now() > pausaHasta && !document.hidden) ir(actual + 1); }, 4500);

  // Visor: tocar una foto la muestra en grande
  const visor = $("#visor"), vFoto = $("#vFoto");
  let vIdx = 0, focoPrevio = null;
  function verFoto(i) {
    vIdx = (i + slides.length) % slides.length;
    vFoto.replaceChildren($(".foto-marco", slides[vIdx]).firstElementChild.cloneNode(true));
    $("#vCuenta").textContent = `${vIdx + 1} / ${slides.length}`;
  }
  function abrirVisor(i) {
    focoPrevio = document.activeElement;
    verFoto(i);
    visor.hidden = false;
    raiz.classList.add("visor-abierto");
    $("#vCerrar").focus({ preventScroll: true });
    pausaAuto();
  }
  function cerrarVisor() {
    visor.hidden = true;
    raiz.classList.remove("visor-abierto");
    if (focoPrevio && focoPrevio.focus) focoPrevio.focus({ preventScroll: true });
    pausaAuto();
  }
  slides.forEach((s, i) => {
    const m = $(".foto-marco", s);
    m.tabIndex = 0;
    m.setAttribute("role", "button");
    m.setAttribute("aria-label", `Ampliar recuerdo ${i + 1}`);
    m.addEventListener("click", () => abrirVisor(i));
    m.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirVisor(i); } });
  });
  $("#vCerrar").onclick = cerrarVisor;
  $("#vPrev").onclick = () => verFoto(vIdx - 1);
  $("#vNext").onclick = () => verFoto(vIdx + 1);
  visor.addEventListener("click", (e) => { if (e.target === visor || e.target === vFoto) cerrarVisor(); });
  addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    else if (e.key === "ArrowLeft") verFoto(vIdx - 1);
    else if (e.key === "ArrowRight") verFoto(vIdx + 1);
  });
  let toqueX = null;
  visor.addEventListener("touchstart", (e) => (toqueX = e.touches[0].clientX), { passive: true });
  visor.addEventListener("touchend", (e) => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    toqueX = null;
    if (Math.abs(dx) > 50) verFoto(vIdx + (dx < 0 ? 1 : -1));
  });
  if (slides.length < 2) $("#vPrev").hidden = $("#vNext").hidden = $("#vCuenta").hidden = true;
  if (!slides.length) $(".carrusel-pista-txt").hidden = true;

  /* ---------- Hashtag y álbum compartido ---------- */
  if (C.hashtag || C.albumLink) {
    $("#hashtagSec").hidden = false;
    if (C.hashtag) {
      $("#hashtagTxt").textContent = C.hashtag;
      $("#hashtag").onclick = () => copiar(C.hashtag, "Hashtag copiado");
    } else {
      $("#hashtag").hidden = true;
      if (T.hashtagNota === undefined) $('[data-texto="hashtagNota"]').textContent = "Sube tus fotos al álbum para que juntos guardemos cada momento de este día.";
    }
    if (seguro(C.albumLink)) { $("#albumLink").href = seguro(C.albumLink); $("#albumLink").hidden = false; }
  }

  /* ---------- Hospedaje ---------- */
  const hoteles = (C.hospedaje || []).filter((x) => x && x.nombre);
  if (hoteles.length) {
    $("#hospedajeSec").hidden = false;
    hoteles.forEach((ho) => {
      const li = document.createElement("li");
      li.className = "hotel r";
      li.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-hotel"/></svg><div><p class="hotel-nombre"></p><p class="hotel-nota"></p><div class="hotel-botones"></div></div>';
      $(".hotel-nombre", li).textContent = ho.nombre;
      if (ho.nota) $(".hotel-nota", li).textContent = ho.nota; else $(".hotel-nota", li).remove();
      const bot = $(".hotel-botones", li);
      if (ho.link) bot.appendChild(enlace(ho.link, ho.boton || "Ver hotel", "i-pin"));
      if (ho.telefono) bot.appendChild(enlace(`tel:${String(ho.telefono).replace(/[^\d+]/g, "")}`, "Llamar", null));
      if (!bot.children.length) bot.remove();
      $("#hoteles").appendChild(li);
    });
  }

  /* ---------- Regalos ---------- */
  const listaRegalos = $("#regalos");
  const ICONOS_REGALO = { sobres: "i-sobre", regalo: "i-regalo", mesa: "i-mesa", transferencia: "i-banco" };
  C.regalos.forEach((rg) => {
    const li = document.createElement("li");
    li.className = "regalo r";
    const tipo = ICONOS_REGALO[rg.tipo] ? rg.tipo : "regalo";
    const sobreReal = tipo === "sobres" && E.portada === "real";
    li.innerHTML = `<svg class="regalo-ico" viewBox="0 0 64 64" aria-hidden="true"><use href="#${sobreReal ? "real-sobre" : ICONOS_REGALO[tipo]}"/>${tipo === "sobres" && !sobreReal ? `<text x="32" y="36.5"></text>` : ""}</svg><div><p class="regalo-texto"></p></div>`;
    const caja = $("div", li);
    $(".regalo-texto", li).textContent = rg.texto || "";
    const txt = $("text", li);
    if (txt) txt.textContent = datos.inicial;
    if (tipo === "transferencia") {
      const datosBanco = document.createElement("div");
      datosBanco.className = "regalo-datos";
      [["Banco", rg.banco], ["Titular", rg.titular], ["Cuenta", rg.cuenta]].forEach(([k, v]) => {
        if (!v) return;
        const p = document.createElement("p");
        const b = document.createElement("b");
        b.textContent = k;
        p.append(b, document.createTextNode(v));
        if (k === "Cuenta") p.classList.add("cuenta-num");
        datosBanco.appendChild(p);
      });
      caja.appendChild(datosBanco);
      if (rg.cuenta) {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "btn-mapa";
        btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copiar"/></svg><span>Copiar cuenta</span>';
        btn.onclick = () => copiar(String(rg.cuenta).replace(/\s+/g, ""), "Número de cuenta copiado");
        caja.appendChild(btn);
      }
    }
    if (rg.link) caja.appendChild(enlace(rg.link, rg.boton || "Ver lista", null));
    listaRegalos.appendChild(li);
  });

  /* ---------- Preguntas frecuentes ---------- */
  const faq = (C.preguntas || []).filter((q) => q && q.p);
  if (faq.length) {
    $("#preguntasSec").hidden = false;
    faq.forEach((q) => {
      const det = document.createElement("details");
      det.className = "pregunta r";
      det.setAttribute("name", "preguntas"); // se abre una a la vez
      det.innerHTML = "<summary></summary><p></p>";
      $("summary", det).textContent = q.p;
      $("p", det).textContent = q.r || "";
      $("#preguntas").appendChild(det);
    });
  }

  /* ---------- Confirmación por WhatsApp ---------- */
  const numero = String(C.whatsapp || "").replace(/\D/g, "");
  const enlaceWa = (texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  const conFolio = (texto) => (folio ? `${texto}\nPase N.º ${folio}` : texto);
  const form = $("#rsvpForm");
  if (!C.formulario) {
    form.hidden = true;
    $("#btnConfirm").hidden = false;
    $("#btnConfirm").href = enlaceWa(conFolio(C.mensajeWhatsapp || `¡Hola! Confirmo mi asistencia a los XV años de ${C.nombre}.`));
  } else {
    const sel = $("#rPersonas");
    const tope = pases || C.maxPersonas;
    for (let i = 1; i <= tope; i++) sel.add(new Option(i === 1 ? "1 persona" : `${i} personas`, i));
    if (pases) sel.value = pases;
    if (invitado) $("#rNombre").value = invitado;
    // La respuesta se guarda en el teléfono del invitado para que pueda verla o cambiarla
    const clave = `invitacion-xv-rsvp:${C.nombre}|${C.fecha}|${invitado}`;
    const sincronizar = () => ($("#campoPersonas").hidden = form.asiste.value === "no");
    function mostrarRespuesta(r) {
      $("#rsvpResumen").textContent = r.asiste === "si"
        ? `${r.nombre}, confirmaste tu asistencia${r.personas > 1 ? ` para ${r.personas} personas` : ""}.`
        : `${r.nombre}, nos avisaste que no podrás asistir. ¡Te vamos a extrañar!`;
      $("#rsvpReenviar").href = enlaceWa(r.texto);
      form.hidden = true;
      $("#rsvpGuardado").hidden = false;
    }
    form.addEventListener("change", sincronizar);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = $("#rNombre").value.trim();
      $("#rsvpError").hidden = !!nombre;
      if (!nombre) { $("#rNombre").focus(); return; }
      const personas = Number(sel.value);
      const mensaje = $("#rMensaje").value.trim();
      const asiste = form.asiste.value;
      let texto = asiste === "si"
        ? `¡Hola! Soy ${nombre}. Confirmo mi asistencia a los XV años de ${C.nombre}${personas > 1 ? ` (seremos ${personas} personas)` : ""}.`
        : `¡Hola! Soy ${nombre}. Lamentablemente no podré asistir a los XV años de ${C.nombre}.`;
      texto = conFolio(texto);
      if (mensaje) texto += `\n\n${mensaje}`;
      const r = { nombre, asiste, personas, mensaje, texto };
      if (!enMarco) { try { localStorage.setItem(clave, JSON.stringify(r)); } catch {} }
      window.open(enlaceWa(texto), "_blank", "noopener");
      mostrarRespuesta(r);
    });
    $("#rsvpCambiar").onclick = () => {
      $("#rsvpGuardado").hidden = true;
      form.hidden = false;
      form.classList.add("visible");
      $("#rNombre").focus();
    };
    let previa = null;
    if (!enMarco) { try { previa = JSON.parse(localStorage.getItem(clave)); } catch {} }
    if (previa && previa.nombre && previa.texto) {
      $("#rNombre").value = previa.nombre;
      form.asiste.value = previa.asiste === "no" ? "no" : "si";
      if ([...sel.options].some((o) => Number(o.value) === previa.personas)) sel.value = previa.personas;
      $("#rMensaje").value = previa.mensaje || "";
      sincronizar();
      mostrarRespuesta(previa);
    }
  }

  /* ---------- Música ---------- */
  const audio = $("#audio");
  const player = $("#player");
  const fab = $("#fab");
  const barra = $("#barra");
  if (C.musica) audio.src = C.musica;
  else { player.hidden = true; $(".dale-play").hidden = true; fab.hidden = true; $("#escenaMusica").hidden = true; }
  const mmss = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : "0:00");
  const estado = (on) => { player.classList.toggle("sonando", on); fab.classList.toggle("sonando", on); };
  const alternar = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  audio.addEventListener("play", () => estado(true));
  audio.addEventListener("pause", () => estado(false));
  audio.addEventListener("loadedmetadata", () => ($("#tTotal").textContent = mmss(audio.duration)));
  audio.addEventListener("timeupdate", () => {
    const p = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    $("#barraFill").style.width = p + "%";
    barra.setAttribute("aria-valuenow", Math.round(p));
    $("#tActual").textContent = mmss(audio.currentTime);
  });
  $("#btnPlay").onclick = alternar;
  fab.onclick = alternar;
  // El botón flotante se esconde mientras el reproductor está a la vista
  new IntersectionObserver(([e]) => fab.classList.toggle("oculto", e.isIntersecting), { threshold: .2 }).observe(player);
  $("#btnAtras").onclick = () => (audio.currentTime = Math.max(0, audio.currentTime - 10));
  $("#btnAdelante").onclick = () => { if (audio.duration) audio.currentTime = Math.min(audio.duration - .5, audio.currentTime + 10); };
  $("#btnRepetir").onclick = (e) => {
    audio.loop = !audio.loop;
    e.currentTarget.classList.toggle("activo", audio.loop);
    e.currentTarget.setAttribute("aria-pressed", audio.loop);
  };
  $("#btnLike").onclick = (e) => {
    const on = e.currentTarget.classList.toggle("activo");
    e.currentTarget.setAttribute("aria-pressed", on);
  };
  const buscar = (x) => {
    const r = barra.getBoundingClientRect();
    if (audio.duration) audio.currentTime = Math.min(1, Math.max(0, (x - r.left) / r.width)) * audio.duration;
  };
  barra.addEventListener("pointerdown", (e) => {
    buscar(e.clientX);
    barra.setPointerCapture(e.pointerId);
    const mover = (ev) => buscar(ev.clientX);
    barra.addEventListener("pointermove", mover);
    barra.addEventListener("pointerup", () => barra.removeEventListener("pointermove", mover), { once: true });
  });
  barra.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") audio.currentTime += 5;
    if (e.key === "ArrowLeft") audio.currentTime -= 5;
  });
  function fundido() {
    audio.volume = 0;
    let v = 0;
    const id = setInterval(() => { v = Math.min(1, v + 0.04); audio.volume = v; if (v >= 1) clearInterval(id); }, 90);
  }

  /* ---------- Compartir (siempre el enlace general, sin los datos del invitado) ---------- */
  const btnCompartir = $("#btnCompartir");
  if (C.compartir === false) btnCompartir.hidden = true;
  btnCompartir.onclick = async () => {
    // Se conserva ?id= (invitación de la nube) pero no los datos del invitado
    const u = new URL(location.href.split("#")[0]);
    const id = u.searchParams.get("id");
    u.search = id ? `?id=${encodeURIComponent(id)}` : "";
    const url = u.href;
    const info = { title: `${C.titulo} · ${C.nombre}`, text: `¡Estás invitado a los XV años de ${C.nombre}!`, url };
    if (navigator.share) { try { await navigator.share(info); } catch {} return; }
    copiar(url, "Enlace copiado");
  };

  /* ---------- Abrir: sobre o libro de cuentos ---------- */
  const escena = $("#escena");
  const bokeh = $("#bokeh");
  const conLibro = (C.apertura || E.apertura) === "libro"; // config.js puede elegir "sobre" o "libro"
  if (conLibro) {
    $("#sobre").hidden = true;
    $("#libro").hidden = false;
    $("#libroTapa").appendChild($("#sello")); // el sello queda al centro de la tapa
    $("#libroTapa").addEventListener("click", abrir);
  }
  const pasos = reducido
    ? [["rompe", 0], ["abre", 0], ["saca", 0], ["sale", 0], ["fin", 300]]
    : conLibro
      ? [["rompe", 0], ["abre", 450], ["saca", 1500], ["sale", 3700], ["fin", 4400]]
      : [["rompe", 0], ["abre", 420], ["saca", 1350], ["sale", 2600], ["fin", 3300]];
  const finMs = pasos[pasos.length - 1][1];
  let abierto = false;
  function mostrarInvitacion() {
    document.body.classList.remove("cerrado");
    document.body.classList.add("abierto");
    $("#invitacion").removeAttribute("aria-hidden");
    window.scrollTo(0, 0);
    alScroll();
  }
  function abrir() {
    if (abierto) return;
    abierto = true;
    if (C.musica) { fundido(); audio.play().catch(() => {}); }
    pasos.forEach(([clase, ms]) => setTimeout(() => escena.classList.add(clase), ms));
    if (!conLibro) setTimeout(() => $("#solapa").classList.add("atras"), reducido ? 0 : 1000);
    if (!reducido) {
      setTimeout(() => bokeh.classList.add("activo"), finMs - 500);
      setTimeout(() => bokeh.classList.remove("activo"), finMs + 2200);
    }
    setTimeout(mostrarInvitacion, finMs);
    setTimeout(() => (escena.hidden = true), finMs + 1500);
  }
  $("#sello").addEventListener("click", abrir);
  $("#carta").addEventListener("click", abrir);
  $("#btnAbrir").addEventListener("click", abrir);

  /* ---------- Ilustración al final (bosque, París…) ---------- */
  if (E.ilustracion) {
    const il = $("#ilustracion");
    il.innerHTML = `<svg viewBox="0 0 800 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><use href="#ilu-${E.ilustracion}"/></svg>`;
    il.hidden = false;
    $(".cierre").classList.add("con-ilu");
  }

  /* ---------- Destellos: puntos dorados al azar ---------- */
  function chispear(el, forma) {
    const w = 300, h = forma === "nube" ? 130 : 44, n = forma === "nube" ? 80 : 60;
    let s = `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">`;
    for (let i = 0; i < n; i++) {
      let x, y, a;
      if (forma === "nube") {
        y = Math.random() * h;
        const ancho = .25 + .75 * (y / h);
        x = w / 2 + (Math.random() - .5) * w * ancho;
        a = 1 - (y / h) * .55;
      } else {
        const t = Math.random();
        const grosor = 1 - Math.abs(t - .5) * 1.6;
        x = t * w;
        y = h / 2 + Math.sin(t * Math.PI * 1.4 - .6) * h * .22 + (Math.random() - .5) * h * .5 * grosor;
        a = Math.max(.15, grosor);
      }
      const r = (.4 + Math.random() ** 2 * 1.7).toFixed(2);
      const color = Math.random() < .5 ? "var(--metal-1)" : "var(--metal-2)";
      const anim = `animation-delay:-${(Math.random() * 3).toFixed(2)}s;animation-duration:${(2 + Math.random() * 2.5).toFixed(2)}s`;
      if (Math.random() < .16) {
        const k = r * 3;
        s += `<path class="chispa" style="fill:${color};${anim}" opacity="${a.toFixed(2)}" d="M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z"/>`;
      } else {
        s += `<circle class="chispa" style="fill:${color};${anim}" opacity="${a.toFixed(2)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
      }
    }
    el.innerHTML = s + "</svg>";
  }
  $$(".brillo-linea").forEach((el) => chispear(el, "curva"));
  $$(".chispas").forEach((el) => chispear(el, "nube"));

  /* ---------- Revelado al hacer scroll (escalonado) ---------- */
  const io = new IntersectionObserver((entradas) => {
    const nuevas = entradas.filter((e) => e.isIntersecting).map((e) => e.target);
    nuevas.forEach((el, i) => {
      el.style.setProperty("--rd", `${i * 0.12}s`);
      el.classList.add("visible");
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
  $$(".r").forEach((el) => io.observe(el));

  /* ---------- Partículas ---------- */
  const lienzo = $("#particulas");
  const ctx = lienzo.getContext("2d");
  const DPR = Math.min(devicePixelRatio || 1, 2);
  const col1 = css("--particula-1") || "#fff";
  const col2 = css("--particula-2") || "#fff";
  let W = 0, H = 0, items = [], tiempo = 0;
  const azar = (a, b) => a + Math.random() * (b - a);
  const movil = innerWidth < 600;

  function medir() {
    W = lienzo.width = innerWidth * DPR;
    H = lienzo.height = innerHeight * DPR;
  }
  function estrella4(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  // Cada tipo define cómo nace (n) y cómo se dibuja (dibuja) una partícula
  const TIPOS = {
    nieve: {
      cantidad: movil ? 60 : 100,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), r: (Math.random() ** 2 * 2.6 + .6) * DPR, v: azar(.25, .7) * DPR, f: azar(0, 6.3), a: azar(.35, .9), oro: Math.random() < .14 }),
      dibuja(p) {
        p.y += p.v * (0.6 + p.r / (3 * DPR));
        p.x += Math.sin(tiempo * 1.3 + p.f) * .5 * DPR;
        if (p.y > H + 8) Object.assign(p, this.n(-8));
        if (p.oro) {
          ctx.globalAlpha = .5 + .5 * Math.sin(tiempo * 4 + p.f);
          ctx.fillStyle = col2; estrella4(p.x, p.y, p.r * 2.4);
        } else {
          ctx.globalAlpha = p.a; ctx.fillStyle = col1;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        }
      },
    },
    petalos: {
      cantidad: movil ? 20 : 32,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), s: azar(5, 11) * DPR, v: azar(.5, 1.1) * DPR, rot: azar(0, 6.3), vr: azar(-.02, .02), f: azar(0, 6.3), c: Math.random() < .6 ? col1 : col2 }),
      dibuja(p) {
        p.y += p.v; p.rot += p.vr;
        p.x += Math.sin(tiempo * 1.1 + p.f) * .9 * DPR;
        if (p.y > H + 20) Object.assign(p, this.n(-20));
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(Math.sin(tiempo * 1.6 + p.f)) * .7 + .3);
        ctx.globalAlpha = .85; ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * .9, -p.s * .6, p.s * .7, p.s * .7, 0, p.s);
        ctx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .6, 0, -p.s);
        ctx.fill();
        ctx.globalAlpha = .25; ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.ellipse(-p.s * .2, -p.s * .2, p.s * .15, p.s * .45, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      },
    },
    mariposas: {
      cantidad: movil ? 9 : 14,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), s: azar(7, 13) * DPR, vx: azar(-.5, .5) * DPR, vy: -azar(.3, .8) * DPR, f: azar(0, 6.3), vel: azar(9, 14), c: Math.random() < .5 ? col1 : col2 }),
      dibuja(p) {
        p.x += p.vx + Math.sin(tiempo * .8 + p.f) * .8 * DPR;
        p.y += p.vy + Math.cos(tiempo * 1.2 + p.f) * .4 * DPR;
        if (p.y < -30 || p.x < -40 || p.x > W + 40) Object.assign(p, this.n(H + 20));
        const ala = Math.abs(Math.sin(tiempo * p.vel + p.f)) * .8 + .2;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(Math.sin(tiempo + p.f) * .3);
        ctx.globalAlpha = .8; ctx.fillStyle = p.c;
        for (const lado of [-1, 1]) {
          ctx.save(); ctx.scale(lado * ala, 1);
          ctx.beginPath(); ctx.ellipse(p.s * .55, -p.s * .35, p.s * .6, p.s * .45, -.5, 0, 6.283); ctx.fill();
          ctx.beginPath(); ctx.ellipse(p.s * .45, p.s * .35, p.s * .4, p.s * .32, .5, 0, 6.283); ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = .9;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s * .09, p.s * .55, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      },
    },
    burbujas: {
      cantidad: movil ? 26 : 42,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), r: azar(2, 9) * DPR, v: azar(.3, .9) * DPR, f: azar(0, 6.3) }),
      dibuja(p) {
        p.y -= p.v;
        p.x += Math.sin(tiempo * 1.7 + p.f) * .5 * DPR;
        if (p.y < -20) Object.assign(p, this.n(H + 20));
        ctx.globalAlpha = .55;
        ctx.strokeStyle = col1; ctx.lineWidth = .9 * DPR;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.stroke();
        ctx.globalAlpha = .6; ctx.fillStyle = col2;
        ctx.beginPath(); ctx.arc(p.x - p.r * .35, p.y - p.r * .35, p.r * .22, 0, 6.283); ctx.fill();
      },
    },
    estrellas: {
      cantidad: movil ? 70 : 120,
      n: () => ({ x: azar(0, W), y: azar(0, H), r: (Math.random() ** 2 * 1.8 + .4) * DPR, f: azar(0, 6.3), vel: azar(1, 3), oro: Math.random() < .2 }),
      dibuja(p) {
        ctx.globalAlpha = .25 + .75 * Math.abs(Math.sin(tiempo * p.vel + p.f));
        ctx.fillStyle = p.oro ? col2 : col1;
        if (p.r > 1.4 * DPR) estrella4(p.x, p.y, p.r * 2.4);
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      },
      extra() {
        // Estrella fugaz de vez en cuando
        const f = this.fugaz;
        if (!f || f.t > 1) {
          if (Math.random() < .006) this.fugaz = { x: azar(W * .1, W * .9), y: azar(0, H * .4), t: 0, l: azar(80, 160) * DPR };
          return;
        }
        f.t += .02;
        const x = f.x + f.t * W * .35, y = f.y + f.t * W * .18;
        const g = ctx.createLinearGradient(x, y, x - f.l, y - f.l * .5);
        g.addColorStop(0, col2); g.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.sin(f.t * Math.PI);
        ctx.strokeStyle = g; ctx.lineWidth = 1.6 * DPR;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - f.l, y - f.l * .5); ctx.stroke();
      },
    },
    brillos: {
      cantidad: movil ? 34 : 56,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), r: azar(1.5, 4.5) * DPR, v: azar(.15, .45) * DPR, f: azar(0, 6.3), vel: azar(1.5, 3.5), c: Math.random() < .5 ? col1 : col2 }),
      dibuja(p) {
        p.y -= p.v;
        p.x += Math.sin(tiempo + p.f) * .3 * DPR;
        if (p.y < -10) Object.assign(p, this.n(H + 10));
        ctx.globalAlpha = .2 + .8 * Math.abs(Math.sin(tiempo * p.vel + p.f));
        ctx.fillStyle = p.c;
        estrella4(p.x, p.y, p.r * 1.8);
      },
    },
    confeti: {
      cantidad: movil ? 36 : 60,
      n: (y) => ({ x: azar(0, W), y: y ?? azar(0, H), w: azar(5, 9) * DPR, h: azar(2.4, 4) * DPR, v: azar(.5, 1.2) * DPR, rot: azar(0, 6.3), vr: azar(-.06, .06), f: azar(0, 6.3), c: [col1, col2, "#ffffff"][Math.floor(Math.random() * 3)], redondo: Math.random() < .3 }),
      dibuja(p) {
        p.y += p.v; p.rot += p.vr;
        p.x += Math.sin(tiempo * 1.8 + p.f) * .6 * DPR;
        if (p.y > H + 12) Object.assign(p, this.n(-12));
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(tiempo * 3 + p.f)); // da vueltas en el aire
        ctx.globalAlpha = .85; ctx.fillStyle = p.c;
        if (p.redondo) { ctx.beginPath(); ctx.arc(0, 0, p.h, 0, 6.283); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      },
    },
  };
  const tipo = TIPOS[E.particulas] || TIPOS.nieve;
  medir();
  addEventListener("resize", () => {
    medir();
    if (E.particulas === "estrellas") items.forEach((p) => Object.assign(p, tipo.n()));
  });
  for (let i = 0; i < tipo.cantidad; i++) items.push(tipo.n());
  function animar() {
    tiempo += 0.01;
    ctx.clearRect(0, 0, W, H);
    for (const p of items) tipo.dibuja(p);
    if (tipo.extra) tipo.extra();
    ctx.globalAlpha = 1;
    requestAnimationFrame(animar);
  }
  if (!reducido) animar();

  /* ---------- Atenuar partículas en la parte de lectura ---------- */
  function alScroll() {
    const vh = innerHeight;
    const enMedio = scrollY > vh * .9 && scrollY < document.body.scrollHeight - vh * 1.8;
    lienzo.style.opacity = enMedio ? ".45" : "1";
  }
  addEventListener("scroll", () => requestAnimationFrame(alScroll), { passive: true });

  // ?abierta=1 salta la portada (útil para vistas previas)
  if (params.get("abierta") === "1") {
    abierto = true;
    escena.hidden = true;
    mostrarInvitacion();
  }
}

/* Arranque.
   · Con ?preview=1 dentro de crear.html, la página espera los datos del editor.
   · Si firebase-config.js tiene «config», lee la invitación de la nube (?id=…);
     si tarda o falla, usa config.js. */
(() => {
  const raiz = document.documentElement;
  const params = new URLSearchParams(location.search);
  // Dentro de una vista previa (estilos.html / crear.html) se oculta la barra de desplazamiento, como en un teléfono
  if (window.parent !== window) raiz.classList.add("en-marco");
  const vistaPrevia = params.get("preview") === "1" && window.parent !== window;
  const F = window.FIREBASE || {};
  if (!vistaPrevia && F.config && params.get("vista") !== "1") {
    const id = (params.get("id") || F.invitacion || "").toLowerCase();
    raiz.classList.add("cargando-nube"); // la página no se pinta hasta tener los datos
    let listo = false;
    const arrancar = (datos) => {
      if (listo) return;
      listo = true;
      raiz.classList.remove("cargando-nube");
      iniciarInvitacion(datos ? Object.assign({}, CONFIG, datos) : CONFIG);
    };
    setTimeout(() => { if (!listo) console.warn("La nube tardó demasiado; se usa config.js."); arrancar(null); }, F.espera || 5000);
    if (!/^[a-z0-9-]{2,40}$/.test(id)) return arrancar(null);
    import("./nube.js")
      .then((m) => m.leerInvitacion(id))
      .then((datos) => { if (!datos) console.warn(`No hay una invitación «${id}» en la nube; se usa config.js.`); arrancar(datos); })
      .catch((e) => { console.error("No se pudo leer la nube; se usa config.js.", e); arrancar(null); });
    return;
  }
  if (!vistaPrevia) return iniciarInvitacion(CONFIG);
  // Se comprueba la ventana de origen (no el dominio) para que también funcione abriendo los archivos sin servidor.
  addEventListener("message", function recibir(e) {
    if (e.source !== window.parent || !e.data || e.data.tipo !== "config") return;
    removeEventListener("message", recibir);
    iniciarInvitacion(Object.assign({}, CONFIG, e.data.config));
  });
  parent.postMessage({ tipo: "listo" }, "*");
})();
