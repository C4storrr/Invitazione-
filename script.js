/* Lógica de la invitación. Los datos se cambian en config.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");

  // ---------- Fecha ----------
  const [d, t = "00:00"] = CONFIG.fecha.split("T");
  const [Y, M, D] = d.split("-").map(Number);
  const [h, mi] = t.split(":").map(Number);
  const fecha = new Date(Y, M - 1, D, h, mi);
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const horaTxt = fecha.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit", hour12: true });

  const datos = {
    ...CONFIG,
    inicial: CONFIG.nombre.trim().charAt(0).toUpperCase(),
    diaSemana: cap(DIAS[fecha.getDay()]),
    fechaNum: `${pad(D)}.${pad(M)}.${Y}`,
    fechaLarga: `${cap(DIAS[fecha.getDay()])} ${D} de ${MESES[M - 1]} de ${Y} · ${horaTxt}`,
    mesAnio: `${cap(MESES[M - 1])} ${Y}`,
    anio: Y,
  };
  $$("[data-bind]").forEach((el) => {
    const v = datos[el.dataset.bind];
    if (v !== undefined) el.textContent = v;
  });
  document.title = `Mis XV Años · ${CONFIG.nombre}`;

  // Nombre del hero en líneas que suben
  const hn = $("#heroNombre");
  CONFIG.nombre.trim().split(/\s+/).forEach((palabra) => {
    const l = document.createElement("span");
    l.className = "hero-linea";
    const s = document.createElement("span");
    s.textContent = palabra;
    l.appendChild(s);
    hn.appendChild(l);
  });

  // ---------- Carrusel infinito de fotos ----------
  const fotos = [CONFIG.fotoPrincipal, ...CONFIG.galeria, CONFIG.fotoCierre].filter(Boolean);
  const pista = $("#heroPista");
  const item = (src, i) => {
    const fig = document.createElement("figure");
    fig.className = "hero-item";
    fig.style.margin = "0";
    fig.innerHTML = `<img alt="" loading="lazy"><span class="hero-item-num">[ ${pad(i + 1)} ]</span>`;
    $("img", fig).src = src;
    return fig;
  };
  // Se repite la lista para que el desplazamiento al -50 % sea continuo
  const vueltas = fotos.length < 4 ? 4 : 2;
  for (let v = 0; v < vueltas; v++) fotos.forEach((src, i) => pista.appendChild(item(src, i)));
  pista.style.setProperty("--duracion", `${fotos.length * (vueltas / 2) * 7}s`);

  // ---------- Eventos: línea de tiempo en escalera ----------
  const grid = $("#timelineGrid");
  const n = CONFIG.eventos.length;
  grid.style.setProperty("--cols", Math.min(n, 4));
  CONFIG.eventos.forEach((ev, i) => {
    const li = document.createElement("li");
    li.className = "timeline-col";
    li.innerHTML = `
      <div class="timeline-paso" style="--k:${i}">
        <span class="timeline-num">[ ${pad(i + 1)} ]</span>
        <div class="timeline-panel" style="--alto:${17.5 + i * (n > 1 ? 8.75 / (n - 1) : 0)}rem">
          <h3></h3>
          <span class="timeline-hora"></span>
          <p class="lugar"></p>
          ${ev.mapa ? '<a class="link-btn" target="_blank" rel="noopener">Ver ubicación</a>' : ""}
        </div>
      </div>`;
    $("h3", li).textContent = ev.titulo;
    $(".timeline-hora", li).textContent = ev.hora;
    $(".lugar", li).textContent = ev.lugar || "";
    if (ev.mapa) $(".link-btn", li).href = ev.mapa;
    grid.appendChild(li);
  });

  // ---------- Cuenta regresiva ----------
  function tick() {
    let s = Math.max(0, Math.floor((fecha - new Date()) / 1000));
    const dd = Math.floor(s / 86400); s %= 86400;
    const hh = Math.floor(s / 3600); s %= 3600;
    $("#cdD").textContent = pad(dd);
    $("#cdH").textContent = pad(hh);
    $("#cdM").textContent = pad(Math.floor(s / 60));
    $("#cdS").textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Calendario ----------
  const cal = $("#calendar");
  ["D","L","M","M","J","V","S"].forEach((l) => {
    const c = document.createElement("div");
    c.className = "dow"; c.textContent = l; cal.appendChild(c);
  });
  const primero = new Date(Y, M - 1, 1).getDay();
  const diasMes = new Date(Y, M, 0).getDate();
  const celdas = Math.ceil((primero + diasMes) / 7) * 7;
  for (let k = 0; k < celdas; k++) {
    const num = k - primero + 1;
    const c = document.createElement("div");
    if (num < 1 || num > diasMes) { c.className = "vacio"; c.textContent = "·"; }
    else { c.textContent = num; if (num === D) c.className = "grande"; }
    cal.appendChild(c);
  }

  // ---------- WhatsApp y ubicación ----------
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;
  $("#btnConfirm").href = wa;
  $("#menuWa").href = wa;
  const conMapa = CONFIG.eventos.find((e) => e.mapa);
  if (conMapa) $("#pildoraMapa").href = conMapa.mapa;
  else $("#pildoraMapa").remove();

  // ---------- Música ----------
  const audio = $("#audio");
  const player = $("#player");
  const fab = $("#musicFab");
  audio.src = CONFIG.musica;
  audio.loop = true;
  $("#btnLoop").classList.add("activo");
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : "0:00");
  const sonando = (on) => { player.classList.toggle("sonando", on); fab.classList.toggle("sonando", on); };
  const alternar = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  audio.addEventListener("play", () => sonando(true));
  audio.addEventListener("pause", () => sonando(false));
  audio.addEventListener("loadedmetadata", () => ($("#tDur").textContent = fmt(audio.duration)));
  audio.addEventListener("timeupdate", () => {
    $("#progressFill").style.width = (audio.duration ? (audio.currentTime / audio.duration) * 100 : 0) + "%";
    $("#tCur").textContent = fmt(audio.currentTime);
  });
  $("#btnPlay").onclick = alternar;
  fab.onclick = alternar;
  $("#btnLoop").onclick = (e) => { audio.loop = !audio.loop; e.currentTarget.classList.toggle("activo", audio.loop); };
  $("#progress").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  };

  // ---------- Hojas flotantes ----------
  function sembrar(cont, cantidad) {
    for (let k = 0; k < cantidad; k++) {
      const p = document.createElement("span");
      p.className = "petalo " + (Math.random() < 0.35 ? "p-hoja" : "p-foliolo");
      const r = (a, b) => a + Math.random() * (b - a);
      Object.entries({
        "--x": r(0, 100) + "%", "--y": r(0, 100) + "%", "--t": r(10, 26) + "px",
        "--o": r(0.12, 0.4).toFixed(2), "--r": r(0, 360) + "deg", "--dr": r(-40, 40) + "deg",
        "--dx": r(-30, 30) + "px", "--dy": r(-40, 40) + "px",
        "--d": r(7, 14) + "s", "--retraso": r(-10, 0) + "s",
      }).forEach(([k2, v]) => p.style.setProperty(k2, v));
      cont.appendChild(p);
    }
  }
  $$(".petalos").forEach((c) => sembrar(c, innerWidth < 600 ? 10 : 18));

  // ---------- Portada ----------
  const intro = $("#intro");
  requestAnimationFrame(() => requestAnimationFrame(() => intro.classList.add("listo")));
  $("#btnAbrir").onclick = () => {
    audio.play().catch(() => {});
    intro.classList.add("fuera");
    document.body.classList.remove("bloqueado");
    $("#invitacion").removeAttribute("aria-hidden");
    fab.classList.add("visible");
    setTimeout(() => $(".hero").classList.add("listo"), 350);
    setTimeout(() => (intro.hidden = true), 1200);
  };

  // ---------- Navbar, menú y tema ----------
  const header = $("#site-header");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20), { passive: true });
  const btnMenu = $("#btn-menu");
  const overlay = $("#menu-overlay");
  const menu = (abrir) => {
    overlay.classList.toggle("abierto", abrir);
    header.classList.toggle("menu-abierto", abrir);
    btnMenu.setAttribute("aria-expanded", abrir);
  };
  btnMenu.onclick = () => menu(!overlay.classList.contains("abierto"));
  $$("a", overlay).forEach((a) => a.addEventListener("click", () => menu(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && menu(false));

  const raiz = document.documentElement;
  const pintarMeta = () => ($("#theme-color").content = raiz.dataset.tema === "claro" ? "#f2f2f0" : "#000000");
  pintarMeta();
  $("#theme-toggle").onclick = () => {
    raiz.dataset.tema = raiz.dataset.tema === "claro" ? "oscuro" : "claro";
    try { localStorage.setItem("xv-tema", raiz.dataset.tema); } catch (e) {}
    pintarMeta();
  };

  // ---------- Revelado al hacer scroll ----------
  const io = new IntersectionObserver(
    (entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.15 }
  );
  $$("[data-reveal], .timeline").forEach((el) => io.observe(el));
})();
