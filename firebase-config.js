/* ─────────────────────────────────────────────────────────────
   CONFIGURACIÓN DE FIREBASE (opcional)
   ─────────────────────────────────────────────────────────────
   Mientras «config» sea null la invitación usa config.js y no se
   conecta a nada (como siempre).

   Para editar las invitaciones desde crear.html y guardarlas en la nube:
   crea un proyecto en https://console.firebase.google.com, añade una
   app web y pega aquí el objeto de configuración que te muestra.
   Los pasos completos están en el README («Editar desde la página»).

   Ejemplo:

     config: {
       apiKey: "AIza...",
       authDomain: "mi-proyecto.firebaseapp.com",
       projectId: "mi-proyecto",
       storageBucket: "mi-proyecto.firebasestorage.app",
       messagingSenderId: "1234567890",
       appId: "1:1234567890:web:abcdef",
     },

   Esa clave no es secreta: la seguridad la dan las reglas de
   firestore.rules (solo los correos autorizados pueden guardar).

   Si ya tienes un proyecto de Firebase (por ejemplo el de Wordtex)
   puedes reutilizarlo: las invitaciones van en su propia colección
   («invitaciones») y no se mezclan con nada.
   ───────────────────────────────────────────────────────────── */
var FIREBASE = {
  config: null,

  // Invitación que se abre cuando el enlace no trae ?id=…
  // (cada invitación guardada en la nube tiene su propio id: index.html?id=alisson)
  invitacion: "alisson",

  // Milisegundos máximos de espera a la nube antes de mostrar config.js
  espera: 5000,
};
