/* =========================================================
   CONFIGURACIÓN DE LA INVITACIÓN
   Cambia solo este archivo para personalizar la página.
   ========================================================= */
const CONFIG = {
  // Estilo visual: "cuento", "rosa", "mariposa", "oceano", "celestial" o "blush".
  // Abre estilos.html para verlos todos. Para probar uno sin editar nada,
  // agrega ?estilo=rosa (por ejemplo) al final de la dirección.
  estilo: "cuento",

  // Encabezado que aparece sobre el sobre
  titulo: "Mis XV Años",

  // Nombre completo (portada y firma), nombre corto (tarjeta del sobre)
  // e inicial del sello de cera (vacío = primera letra del nombre)
  nombre: "Alisson Camila",
  nombreCorto: "Alisson",
  inicial: "",

  // Fecha y hora de inicio (AAAA-MM-DDTHH:MM, hora local).
  // La cuenta regresiva y el calendario usan esta fecha.
  fecha: "2027-03-20T17:00",

  // Frase corta bajo el nombre
  lema: "Hay sueños que se cumplen a los quince.",

  // Mensaje principal (aparece en el pergamino)
  frase:
    "Hay momentos inolvidables que se atesoran en el corazón para siempre. Por esta razón quiero que compartas conmigo este día tan especial.",

  // Agradecimientos (un nombre por línea, separados con \n)
  padres: "Nombre de la Mamá\nNombre del Papá",
  mensajePadres: "Por su amor, apoyo y compañía en este camino que hoy celebro con emoción.",
  padrinos: "Nombre de la Madrina\nNombre del Padrino",
  mensajePadrinos: "Por brindarme su apoyo en este día tan especial.",

  // Itinerario: agrega o quita eventos.
  // icono: "iglesia", "salon", "copas", "vals", "pastel" o "cena". "mapa" es opcional.
  eventos: [
    { titulo: "Ceremonia", hora: "5:00 PM", lugar: "Parroquia San José", mapa: "https://maps.google.com/?q=Parroquia+San+Jose", icono: "iglesia" },
    { titulo: "Recepción", hora: "7:00 PM", lugar: "Salón de eventos Los Rosales", mapa: "https://maps.google.com/?q=Salon+de+eventos", icono: "salon" },
    { titulo: "Brindis", hora: "9:00 PM", lugar: "Salón principal", icono: "copas" },
    { titulo: "Vals", hora: "9:30 PM", lugar: "Pista de baile", icono: "vals" },
  ],

  // Código de vestimenta
  vestimenta: "Formal",
  vestimentaNota: "Evita los colores demasiado vibrantes: el color principal de la fiesta está reservado para la quinceañera.",

  // Regalos. tipo: "sobres", "regalo" o "mesa" (para "mesa" agrega link: "https://...")
  regaloTitulo: "Tu presencia es mi mejor regalo",
  regaloNota: "Pero si deseas tener un detalle conmigo, te lo agradeceré de corazón.",
  regalos: [
    { tipo: "sobres", texto: "Puede ser lluvia de sobres" },
    { tipo: "regalo", texto: "O un regalo físico de tu preferencia" },
  ],

  // WhatsApp para confirmar: código de país + número, sin + ni espacios
  whatsapp: "573001234567",
  fechaLimite: "1 de marzo",
  // formulario: true muestra un formulario (nombre, si asiste, cuántas personas, mensaje)
  // que arma el mensaje de WhatsApp. false muestra solo un botón con mensajeWhatsapp.
  formulario: true,
  maxPersonas: 6,
  mensajeWhatsapp: "¡Hola! Confirmo mi asistencia a los XV años de Alisson Camila.",
  // Invitaciones personalizadas: agrega ?invitado=Familia%20Pérez&pases=4 al enlace
  // (o créalas en crear.html). El nombre sale en el sobre y en la confirmación.

  // Duración aproximada de la fiesta (para «Agregar al calendario»)
  duracionHoras: 6,

  // Música (pon tu canción en assets/ con este nombre, o cambia la ruta)
  musica: "assets/musica.mp3",
  tituloCancion: "Nuestra canción",

  // Fotos (pon tus archivos en assets/ y escribe aquí sus rutas).
  // fotoPrincipal vacía = silueta del motivo del estilo dentro del marco.
  // fotoCierre vacía = sin foto en el cierre.
  // En la galería, "demo" muestra un recuadro de ejemplo con los colores del estilo.
  fotoPrincipal: "",
  fotoCierre: "",
  galeria: ["demo", "demo", "demo", "demo"],
};
