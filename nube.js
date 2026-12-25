/* Conexión con Firebase (Firestore + Auth).
   Se carga solo si firebase-config.js tiene «config».

   Estructura en Firestore:
     config/invitaciones   { editores: ["correo@gmail.com", ...] }   (se escribe a mano en la consola)
     invitaciones/{id}     { datos: { ...lo mismo que CONFIG... }, actualizado, editadoPor }

   · Los invitados solo LEEN su invitación (sin iniciar sesión).
   · Solo los correos de config/invitaciones pueden guardar (lo imponen las reglas). */

const SDK = "https://www.gstatic.com/firebasejs/10.14.1/";
const cfg = () => (window.FIREBASE && window.FIREBASE.config) || null;

export const ID_VALIDO = /^[a-z0-9-]{2,40}$/;
export const nubeActiva = () => !!cfg();

// Normaliza un id: «Alisson Camila» → «alisson-camila»
export function limpiarId(v) {
  return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
}

// Copia profunda que quita lo que Firestore no acepta (undefined, funciones)
const limpiar = (o) => JSON.parse(JSON.stringify(o));

/* ---------- Invitados: lectura ligera (sin sesión) ---------- */
export async function leerInvitacion(id) {
  const [{ initializeApp, getApps }, F] = await Promise.all([
    import(SDK + "firebase-app.js"),
    import(SDK + "firebase-firestore-lite.js"),
  ]);
  const app = getApps().find((a) => a.name === "lectura") || initializeApp(cfg(), "lectura");
  const d = await F.getDoc(F.doc(F.getFirestore(app), "invitaciones", id));
  return d.exists() ? d.data().datos || null : null;
}

/* ---------- Editor: sesión con Google y escritura ---------- */
export async function crearEditor() {
  const [{ initializeApp, getApps }, A, F] = await Promise.all([
    import(SDK + "firebase-app.js"),
    import(SDK + "firebase-auth.js"),
    import(SDK + "firebase-firestore.js"),
  ]);
  const app = getApps().find((a) => a.name === "[DEFAULT]") || initializeApp(cfg());
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);

  // La lista de editores se lee solo para mostrar u ocultar los botones;
  // quien manda de verdad son las reglas de Firestore.
  const sesion = { usuario: null, puedeEditar: false, sinLista: false, cargando: true };
  const oyentes = new Set();
  const avisar = () => oyentes.forEach((fn) => fn({ ...sesion }));

  A.onAuthStateChanged(auth, async (u) => {
    sesion.cargando = true; avisar();
    sesion.usuario = u ? { email: (u.email || "").toLowerCase(), nombre: u.displayName || u.email || "" } : null;
    sesion.puedeEditar = false;
    sesion.sinLista = false;
    if (u && u.emailVerified) {
      try {
        const d = await F.getDoc(F.doc(db, "config", "invitaciones"));
        const lista = d.exists() && Array.isArray(d.data().editores) ? d.data().editores.map((x) => String(x).toLowerCase()) : [];
        sesion.sinLista = !d.exists();
        sesion.puedeEditar = lista.includes(sesion.usuario.email);
      } catch (e) {
        console.warn("No se pudo leer config/invitaciones:", e);
      }
    }
    sesion.cargando = false;
    avisar();
  });

  return {
    onSesion(fn) { oyentes.add(fn); fn({ ...sesion }); return () => oyentes.delete(fn); },
    async entrar() {
      const p = new A.GoogleAuthProvider();
      p.setCustomParameters({ prompt: "select_account" });
      await A.signInWithPopup(auth, p);
    },
    salir: () => A.signOut(auth),

    // Lista las invitaciones guardadas (solo editores)
    async listar() {
      const s = await F.getDocs(F.collection(db, "invitaciones"));
      return s.docs.map((d) => {
        const x = d.data();
        return { id: d.id, nombre: (x.datos && x.datos.nombre) || d.id, actualizado: x.actualizado && x.actualizado.toDate ? x.actualizado.toDate() : null, editadoPor: x.editadoPor || "" };
      }).sort((a, b) => (b.actualizado || 0) - (a.actualizado || 0));
    },
    async leer(id) {
      const d = await F.getDoc(F.doc(db, "invitaciones", id));
      return d.exists() ? d.data().datos || null : null;
    },
    async guardar(id, datos) {
      if (!ID_VALIDO.test(id)) throw new Error("El id solo puede tener minúsculas, números y guiones (2 a 40).");
      await F.setDoc(F.doc(db, "invitaciones", id), {
        datos: limpiar(datos),
        actualizado: F.serverTimestamp(),
        editadoPor: (auth.currentUser.email || "").toLowerCase(),
      });
    },
  };
}
