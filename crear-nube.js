/* Panel «Invitaciones en la nube» de crear.html.
   Solo aparece si firebase-config.js tiene «config». */
import { nubeActiva, crearEditor, limpiarId, ID_VALIDO } from "./nube.js";

const $ = (s) => document.querySelector(s);
const ed = window.editor;
// (para pruebas sin Firebase real: window.__crearEditorPrueba puede reemplazar a crearEditor)
const fabrica = () => (window.__crearEditorPrueba || crearEditor)();

if (nubeActiva() && ed) iniciar();

async function iniciar() {
  const caja = $("#nube");
  caja.hidden = false;
  const estado = (txt, pendiente = false) => {
    const e = $("#nubeEstado");
    e.textContent = txt;
    e.classList.toggle("pendiente", pendiente);
  };

  let nube;
  try {
    nube = await fabrica();
  } catch (e) {
    console.error(e);
    $("#nubeSinSesion").innerHTML = "<small>No se pudo conectar con Firebase. Revisa los datos de firebase-config.js.</small>";
    return;
  }

  let lista = [];
  let abierta = "";          // id de la invitación abierta
  let guardado = "";         // datos tal como se guardaron (para avisar de cambios)
  const huella = () => JSON.stringify(ed.leer());
  const pedido = new URLSearchParams(location.search).get("id");

  function marcarId(id) {
    abierta = id;
    window.idNube = id || "";
    $("#nubeId").value = id || "";
    $("#nubeVer").hidden = !id;
    if (id) $("#nubeVer").href = `index.html?id=${encodeURIComponent(id)}`;
    ed.pintarInvitados();
  }

  function pintarLista(sel) {
    const s = $("#nubeLista");
    s.innerHTML = "";
    s.add(new Option("— Nueva invitación —", ""));
    lista.forEach((x) => s.add(new Option(`${x.nombre} · ${x.id}`, x.id)));
    s.value = lista.some((x) => x.id === sel) ? sel : "";
  }

  async function refrescar(sel) {
    try { lista = await nube.listar(); } catch (e) { console.error(e); lista = []; }
    pintarLista(sel);
  }

  async function abrir(id) {
    try {
      const datos = await nube.leer(id);
      if (!datos) { ed.aviso(`No existe la invitación «${id}»`); return; }
      ed.cargar(datos);
      marcarId(id);
      guardado = huella();
      estado(`Abierta «${id}». Los cambios se guardan al pulsar «Guardar en la nube».`);
    } catch (e) {
      console.error(e);
      ed.aviso("No se pudo abrir la invitación");
    }
  }

  nube.onSesion(async (s) => {
    $("#nubeSinSesion").hidden = !!s.usuario || s.cargando;
    $("#nubeConSesion").hidden = !s.usuario;
    if (!s.usuario) return;
    $("#nubeCorreo").textContent = s.usuario.email;
    $("#nubeRol").textContent = s.cargando ? "comprobando…" : s.puedeEditar ? "editor" : "sin permiso";
    $("#nubeEditor").hidden = !s.puedeEditar;
    if (s.cargando) return;
    if (!s.puedeEditar) {
      estado("");
      ed.aviso(s.sinLista
        ? "Falta crear el documento config/invitaciones en Firestore (mira el README)."
        : "Tu cuenta no está en la lista de editores (config/invitaciones).");
      return;
    }
    await refrescar(abierta || pedido || window.FIREBASE.invitacion);
    const inicial = abierta || $("#nubeLista").value;
    if (inicial && !abierta) await abrir(inicial);
    else if (!inicial) { marcarId(""); estado("Aún no hay invitaciones en la nube: llena el formulario y pulsa «Guardar en la nube»."); }
  });

  $("#nubeEntrar").onclick = async () => {
    try { await nube.entrar(); }
    catch (e) {
      console.error(e);
      if (e.code === "auth/unauthorized-domain") ed.aviso("Agrega este dominio en Firebase → Authentication → Dominios autorizados");
      else if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") ed.aviso("No se pudo iniciar sesión");
    }
  };
  $("#nubeSalir").onclick = () => nube.salir();

  $("#nubeLista").onchange = (e) => {
    const id = e.target.value;
    $("#nubeId").value = id;
    if (!id) { marcarId(""); estado("Nueva invitación: escribe un id (o se toma del nombre) y pulsa «Guardar en la nube»."); }
  };
  $("#nubeAbrir").onclick = () => {
    const id = $("#nubeLista").value || limpiarId($("#nubeId").value);
    if (!id) return ed.aviso("Elige una invitación de la lista");
    if (guardado && huella() !== guardado && !confirm("Tienes cambios sin guardar en la nube. ¿Abrir otra invitación de todos modos?")) return;
    abrir(id);
  };
  $("#nubeId").addEventListener("change", (e) => (e.target.value = limpiarId(e.target.value)));

  $("#nubeGuardar").onclick = async () => {
    const datos = ed.leer();
    const id = limpiarId($("#nubeId").value) || limpiarId(datos.nombre);
    if (!ID_VALIDO.test(id)) return ed.aviso("Escribe un id: minúsculas, números y guiones");
    if (!datos.nombre) return ed.aviso("Falta el nombre de la quinceañera");
    if (id !== abierta && lista.some((x) => x.id === id) &&
        !confirm(`Ya existe una invitación «${id}». ¿Reemplazarla con estos datos?`)) return;
    const b = $("#nubeGuardar");
    b.disabled = true;
    try {
      await nube.guardar(id, datos);
      marcarId(id);
      guardado = huella();
      await refrescar(id);
      const h = new Date().toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
      estado(`Guardada «${id}» a las ${h}. Los invitados ya ven los cambios.`);
      ed.aviso("Invitación guardada en la nube");
    } catch (e) {
      console.error(e);
      ed.aviso(e.code === "permission-denied" ? "Sin permiso para guardar (revisa las reglas y la lista de editores)" : "No se pudo guardar");
    } finally {
      b.disabled = false;
    }
  };

  document.addEventListener("editor-cambio", () => {
    if (!abierta || !guardado) return;
    if (huella() !== guardado) estado(`Cambios sin guardar en «${abierta}».`, true);
    else estado(`«${abierta}» está al día con la nube.`);
  });

  addEventListener("beforeunload", (e) => {
    if (abierta && guardado && huella() !== guardado) { e.preventDefault(); e.returnValue = ""; }
  });
}
