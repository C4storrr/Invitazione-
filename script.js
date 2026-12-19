/* =========================================================
   Lógica de la invitación (no necesitas editar este archivo;
   cambia los datos en config.js)
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ---------- Fecha ----------
  const [d, t = "00:00"] = CONFIG.fecha.split("T");
  const [Y, M, D] = d.split("-").map(Number);
  const [h, mi] = t.split(":").map(Number);
  const fecha = new Date(Y, M - 1, D, h, mi);

  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS = ["DOM","LUN","MAR","MIÉ","JUE","VIE","SÁB"];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const datos = {
    ...CONFIG,
    inicial: CONFIG.nombre.trim().charAt(0).toUpperCase(),
    mesTexto: MESES[fecha.getMonth()].toUpperCase(),
    mesNombre: cap(MESES[fecha.getMonth()]),
    fechaCorta: `${DIAS[fecha.getDay()]} | ${String(D).padStart(2, "0")} | ${Y}`,
    anio: Y,
  };

  $$("[data-bind]").forEach((el) => {
    const v = datos[el.dataset.bind];
    if (v !== undefined) el.textContent = v;
  });
  $$("img[data-src]").forEach((img) => (img.src = CONFIG[img.dataset.src]));
  document.title = `Mis XV Años · ${CONFIG.nombre}`;

  // ---------- Eventos ----------
  const evWrap = $("#eventos");
  CONFIG.eventos.forEach((ev) => {
    const div = document.createElement("div");
    div.className = "event reveal";
    div.innerHTML = `
      <h4></h4>
      <p class="hora"></p>
      ${ev.lugar ? '<p class="lugar"></p>' : ""}
      ${ev.mapa ? '<a class="btn-map" target="_blank" rel="noopener">Ver ubicación</a>' : ""}`;
    $("h4", div).textContent = ev.titulo;
    $(".hora", div).textContent = ev.hora;
    if (ev.lugar) $(".lugar", div).textContent = ev.lugar;
    if (ev.mapa) $(".btn-map", div).href = ev.mapa;
    evWrap.appendChild(div);
  });

  // ---------- WhatsApp ----------
  $("#btnConfirm").href =
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;

  // ---------- Cuenta regresiva ----------
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let s = Math.max(0, Math.floor((fecha - new Date()) / 1000));
    const dd = Math.floor(s / 86400); s %= 86400;
    const hh = Math.floor(s / 3600); s %= 3600;
    const mm = Math.floor(s / 60); const ss = s % 60;
    $("#cdD").textContent = pad(dd);
    $("#cdH").textContent = pad(hh);
    $("#cdM").textContent = pad(mm);
    $("#cdS").textContent = pad(ss);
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
  for (let i = 0; i < primero; i++) cal.appendChild(document.createElement("div"));
  for (let n = 1; n <= diasMes; n++) {
    const c = document.createElement("div");
    c.className = "day" + (n === D ? " big" : "");
    c.textContent = n;
    cal.appendChild(c);
  }

  // ---------- Galería ----------
  const track = $("#galleryTrack");
  const dots = $("#gDots");
  let idx = 0, timer;
  CONFIG.galeria.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src; img.alt = `Foto ${i + 1}`; img.loading = "lazy";
    track.appendChild(img);
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Ver foto ${i + 1}`);
    b.onclick = () => go(i);
    dots.appendChild(b);
  });
  function go(i) {
    const n = CONFIG.galeria.length;
    idx = (i + n) % n;
    track.style.transform = `translateX(${-idx * 100}%)`;
    $$("button", dots).forEach((b, k) => b.classList.toggle("on", k === idx));
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 4500);
  }
  $("#gPrev").onclick = () => go(idx - 1);
  $("#gNext").onclick = () => go(idx + 1);
  let x0 = null;
  track.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  if (CONFIG.galeria.length < 2) $$(".g-arrow, .g-dots").forEach((e) => (e.style.display = "none"));
  go(0);

  // ---------- Reproductor ----------
  const audio = $("#audio");
  const player = $("#player");
  const fab = $("#musicFab");
  audio.src = CONFIG.musica;
  audio.loop = true;
  $("#btnLoop").classList.add("active");
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : "0:00");

  function setPlaying(on) {
    player.classList.toggle("playing", on);
    fab.classList.toggle("spin", on);
  }
  function toggle() { audio.paused ? audio.play().catch(() => {}) : audio.pause(); }

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("loadedmetadata", () => ($("#tDur").textContent = fmt(audio.duration)));
  audio.addEventListener("timeupdate", () => {
    const p = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    $("#progressFill").style.width = p + "%";
    $("#progressDot").style.left = p + "%";
    $("#tCur").textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("error", () => { player.style.opacity = ".6"; });

  $("#btnPlay").onclick = toggle;
  fab.onclick = toggle;
  $("#btnPrev").onclick = () => (audio.currentTime = 0);
  $("#btnNext").onclick = () => (audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10));
  $("#btnLoop").onclick = (e) => { audio.loop = !audio.loop; e.currentTarget.classList.toggle("active", audio.loop); };
  $("#btnShuffle").onclick = (e) => e.currentTarget.classList.toggle("active");
  $("#progress").onclick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  };

  // ---------- Abrir sobre ----------
  const intro = $("#intro");
  $("#btnOpen").onclick = () => {
    audio.play().catch(() => {});
    $("#envelope").classList.add("open");
    burst();
    setTimeout(() => {
      intro.classList.add("hidden");
      document.body.classList.remove("locked");
      $("#invitacion").removeAttribute("aria-hidden");
      fab.classList.add("show");
      window.scrollTo(0, 0);
    }, 1700);
  };

  // ---------- Aparición al hacer scroll ----------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  // ---------- Partículas doradas ----------
  const cv = $("#sparkles");
  const ctx = cv.getContext("2d");
  let W, H, parts = [];
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    W = cv.width = innerWidth * DPR;
    H = cv.height = innerHeight * DPR;
  }
  resize();
  addEventListener("resize", resize);
  const mk = (x, y, burstMode) => ({
    x: x ?? Math.random() * W,
    y: y ?? Math.random() * H,
    r: (Math.random() * 1.6 + 0.4) * DPR,
    vx: burstMode ? (Math.random() - 0.5) * 6 * DPR : (Math.random() - 0.5) * 0.2 * DPR,
    vy: burstMode ? (Math.random() - 0.8) * 6 * DPR : -(Math.random() * 0.35 + 0.05) * DPR,
    a: Math.random() * Math.PI * 2,
    life: burstMode ? 90 : Infinity,
  });
  for (let i = 0; i < 45; i++) parts.push(mk());
  function burst() {
    const r = $("#envelope").getBoundingClientRect();
    for (let i = 0; i < 90; i++) parts.push(mk((r.left + r.width / 2) * DPR, (r.top + r.height / 2) * DPR, true));
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.a += 0.05;
      if (p.life !== Infinity) { p.life--; p.vy += 0.08 * DPR; p.vx *= 0.98; }
      else if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      const alpha = (0.45 + 0.55 * Math.abs(Math.sin(p.a))) * (p.life === Infinity ? 0.8 : p.life / 90);
      ctx.fillStyle = `rgba(246,226,160,${alpha})`;
      ctx.shadowColor = "rgba(217,173,79,.9)";
      ctx.shadowBlur = 6 * DPR;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
})();
