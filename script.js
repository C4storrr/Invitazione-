/* Lógica de la invitación. Los datos se cambian en config.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Fecha ---------- */
  const [d, t = "00:00"] = CONFIG.fecha.split("T");
  const [Y, M, D] = d.split("-").map(Number);
  const [h, mi] = t.split(":").map(Number);
  const fecha = new Date(Y, M - 1, D, h, mi);
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  const ROMANOS = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
  const h12 = ((h + 11) % 12) + 1;

  const datos = {
    ...CONFIG,
    fechaPunto: `${pad(D)} · ${ROMANOS[M - 1]} · ${Y}`,
    diaSemana: DIAS[fecha.getDay()],
    dia: D,
    mesAnio: `${MESES[M - 1]} ${Y}`,
    horaTxt: `${h12}:${pad(mi)} ${h < 12 ? "a. m." : "p. m."}`,
    anio: Y,
  };
  $$("[data-bind]").forEach((el) => {
    const v = datos[el.dataset.bind];
    if (v !== undefined) el.textContent = v;
  });
  $$("img[data-src]").forEach((img) => (img.src = CONFIG[img.dataset.src]));
  document.title = `Mis XV Años · ${CONFIG.nombre}`;

  /* ---------- Itinerario ---------- */
  const linea = $("#linea");
  CONFIG.eventos.forEach((ev) => {
    const li = document.createElement("li");
    li.className = "evento r";
    li.innerHTML = `
      <span class="evento-marca"><svg><use href="#manzana"/></svg></span>
      <p class="evento-hora"></p>
      <h3 class="evento-titulo"></h3>
      ${ev.lugar ? '<p class="evento-lugar"></p>' : ""}
      ${ev.mapa ? '<a class="enlace" target="_blank" rel="noopener">Cómo llegar</a>' : ""}`;
    $(".evento-hora", li).textContent = ev.hora;
    $(".evento-titulo", li).textContent = ev.titulo;
    if (ev.lugar) $(".evento-lugar", li).textContent = ev.lugar;
    if (ev.mapa) $(".enlace", li).href = ev.mapa;
    linea.appendChild(li);
  });

  /* ---------- Calendario ---------- */
  const cal = $("#calendario");
  const mes = document.createElement("div");
  mes.className = "mes";
  mes.textContent = MESES[M - 1].charAt(0).toUpperCase() + MESES[M - 1].slice(1);
  cal.appendChild(mes);
  ["D","L","M","M","J","V","S"].forEach((l) => {
    const c = document.createElement("div");
    c.className = "dow"; c.textContent = l; cal.appendChild(c);
  });
  const primero = new Date(Y, M - 1, 1).getDay();
  const total = new Date(Y, M, 0).getDate();
  for (let i = 0; i < primero; i++) cal.appendChild(document.createElement("div"));
  for (let n = 1; n <= total; n++) {
    const c = document.createElement("div");
    c.className = "d" + (n === D ? " gran" : "");
    c.textContent = n;
    cal.appendChild(c);
  }

  /* ---------- Cuenta regresiva (cada dígito anima al cambiar) ---------- */
  const cd = { D: $("#cdD"), H: $("#cdH"), M: $("#cdM"), S: $("#cdS") };
  function pon(el, v) {
    if (el.textContent === v) return;
    el.textContent = v;
    el.classList.remove("cambia");
    void el.offsetWidth;
    el.classList.add("cambia");
  }
  function tick() {
    let s = Math.max(0, Math.floor((fecha - new Date()) / 1000));
    const dd = Math.floor(s / 86400); s %= 86400;
    const hh = Math.floor(s / 3600); s %= 3600;
    pon(cd.D, pad(dd)); pon(cd.H, pad(hh)); pon(cd.M, pad(Math.floor(s / 60))); pon(cd.S, pad(s % 60));
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Galería ---------- */
  const gal = $("#galeria");
  CONFIG.galeria.forEach((src, i) => {
    const f = document.createElement("figure");
    f.className = "foto" + (i === 0 ? " actual" : "");
    f.innerHTML = '<img alt="" loading="lazy">';
    $("img", f).src = src;
    $("img", f).alt = `Recuerdo ${i + 1}`;
    gal.appendChild(f);
  });
  const fotos = $$(".foto", gal);
  const cuenta = $("#gCuenta");
  let actual = 0;
  const marcar = () => {
    const centro = gal.scrollLeft + gal.clientWidth / 2;
    let mejor = 0, dist = Infinity;
    fotos.forEach((f, i) => {
      const c = f.offsetLeft + f.offsetWidth / 2;
      if (Math.abs(c - centro) < dist) { dist = Math.abs(c - centro); mejor = i; }
    });
    actual = mejor;
    fotos.forEach((f, i) => f.classList.toggle("actual", i === mejor));
    cuenta.textContent = `${mejor + 1} / ${fotos.length}`;
  };
  let raf;
  gal.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(marcar); }, { passive: true });
  const ir = (i) => {
    const f = fotos[(i + fotos.length) % fotos.length];
    gal.scrollTo({ left: f.offsetLeft - (gal.clientWidth - f.offsetWidth) / 2, behavior: "smooth" });
  };
  $("#gPrev").onclick = () => ir(actual - 1);
  $("#gNext").onclick = () => ir(actual + 1);
  if (fotos.length < 2) $(".galeria-ctrl").style.display = "none";

  /* ---------- WhatsApp ---------- */
  $("#btnConfirm").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;

  /* ---------- Música ---------- */
  const audio = $("#audio");
  const player = $("#player");
  const fab = $("#fab");
  audio.src = CONFIG.musica;
  const estado = (on) => { player.classList.toggle("sonando", on); fab.classList.toggle("sonando", on); };
  const alternar = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  audio.addEventListener("play", () => estado(true));
  audio.addEventListener("pause", () => estado(false));
  audio.addEventListener("timeupdate", () => {
    $("#barraFill").style.width = (audio.duration ? (audio.currentTime / audio.duration) * 100 : 0) + "%";
  });
  $("#btnPlay").onclick = alternar;
  fab.onclick = alternar;
  $("#barra").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  };
  // Subida suave de volumen al abrir
  function fundido() {
    audio.volume = 0;
    let v = 0;
    const id = setInterval(() => { v = Math.min(1, v + 0.04); audio.volume = v; if (v >= 1) clearInterval(id); }, 90);
  }

  /* ---------- Abrir el sobre ---------- */
  const escena = $("#escena");
  const pasos = reducido
    ? [["rompe", 0], ["abre", 0], ["saca", 0], ["sale", 0], ["fin", 300]]
    : [["rompe", 0], ["abre", 420], ["saca", 1350], ["sale", 2700], ["fin", 3650]];
  let abierto = false;
  function abrir() {
    if (abierto) return;
    abierto = true;
    fundido();
    audio.play().catch(() => {});
    pasos.forEach(([clase, ms]) => setTimeout(() => escena.classList.add(clase), ms));
    // La solapa pasa detrás de la carta a mitad de su giro
    setTimeout(() => $("#solapa").classList.add("atras"), reducido ? 0 : 1000);
    const finMs = pasos[pasos.length - 1][1];
    setTimeout(() => {
      document.body.classList.remove("cerrado");
      document.body.classList.add("abierto");
      $("#invitacion").removeAttribute("aria-hidden");
      window.scrollTo(0, 0);
    }, finMs);
    setTimeout(() => (escena.hidden = true), finMs + 1500);
  }
  $("#sello").addEventListener("click", abrir);
  $("#carta").addEventListener("click", abrir);

  /* ---------- Revelado al hacer scroll (escalonado) ---------- */
  const io = new IntersectionObserver((entradas) => {
    const nuevas = entradas.filter((e) => e.isIntersecting).map((e) => e.target);
    nuevas.forEach((el, i) => {
      el.style.setProperty("--rd", `${i * 0.12}s`);
      el.classList.add("visible");
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$(".r").forEach((el) => io.observe(el));

  /* ---------- Línea del itinerario que se dibuja con el scroll ---------- */
  const wrap = $("#lineaWrap");
  const prog = $("#lineaProgreso");
  const eventos = $$(".evento", wrap);
  /* ---------- Paralaje suave en las ramas de la portada ---------- */
  const para = $$("[data-parallax]");
  function alScroll() {
    const vh = innerHeight;
    const r = wrap.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
    prog.style.transform = `scaleY(${p})`;
    eventos.forEach((ev) => {
      const er = ev.getBoundingClientRect();
      ev.classList.toggle("activo", er.top + 12 < vh * 0.62);
    });
    if (scrollY < vh * 1.2) para.forEach((el) => (el.style.translate = `0 ${scrollY * el.dataset.parallax}px`));
    canvasNieve.style.opacity = scrollY > vh * 0.9 && scrollY < document.body.scrollHeight - vh * 1.9 ? "0.35" : "1";
  }
  addEventListener("scroll", () => requestAnimationFrame(alScroll), { passive: true });

  /* ---------- Nieve ---------- */
  const canvasNieve = $("#nieve");
  const ctx = canvasNieve.getContext("2d");
  const DPR = Math.min(devicePixelRatio || 1, 2);
  let W, H, copos = [];
  function medir() {
    W = canvasNieve.width = innerWidth * DPR;
    H = canvasNieve.height = innerHeight * DPR;
  }
  medir();
  addEventListener("resize", medir);
  const cantidad = innerWidth < 600 ? 55 : 95;
  const nuevo = (y) => ({
    x: Math.random() * W,
    y: y ?? Math.random() * H,
    r: (Math.random() ** 2 * 2.6 + 0.6) * DPR,
    v: (Math.random() * 0.45 + 0.25) * DPR,
    fase: Math.random() * Math.PI * 2,
    amp: Math.random() * 0.6 + 0.2,
    a: Math.random() * 0.55 + 0.35,
  });
  for (let i = 0; i < cantidad; i++) copos.push(nuevo());
  let tiempo = 0;
  function nevar() {
    tiempo += 0.01;
    ctx.clearRect(0, 0, W, H);
    for (const c of copos) {
      c.y += c.v * (0.6 + c.r / (3 * DPR));
      c.x += Math.sin(tiempo * 1.3 + c.fase) * c.amp * DPR * 0.5;
      if (c.y > H + 6) Object.assign(c, nuevo(-6));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${c.a})`;
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(nevar);
  }
  if (!reducido) nevar();
  alScroll();
})();
