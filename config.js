/* =========================================================
   CONFIGURACIÓN DE LA INVITACIÓN
   Cambia solo este archivo para personalizar la página.
   ========================================================= */
const CONFIG = {
  // Nombre completo (portada y firma) y nombre corto (tarjeta del sobre)
  nombre: "Isabella Sofía",
  nombreCorto: "Isabella",

  // Fecha y hora del evento principal (AAAA-MM-DDTHH:MM, hora local)
  fecha: "2027-03-20T19:00",

  // Frase corta bajo el espejo
  lema: "Espejito, espejito… ¿quién cumple quince este año?",

  // Texto del cuento (sección «Érase una vez…»)
  frase:
    "Hay momentos inolvidables que se atesoran en el corazón para siempre. Por esta razón quiero que compartas conmigo este día tan especial, en el que mi propio cuento cumple quince años.",

  // Agradecimientos (usa \n para saltos de línea)
  padres: "Nombre de la Mamá\nNombre del Papá",
  mensajePadres: "Por su amor, apoyo y compañía en este camino que hoy celebro con emoción.",
  padrinos: "Nombre de la Madrina\nNombre del Padrino",
  mensajePadrinos: "Por brindarme su apoyo en este día especial.",

  // Itinerario: agrega o quita eventos. "mapa" es opcional (link de Google Maps)
  eventos: [
    { titulo: "Ceremonia", hora: "5:00 PM", lugar: "Parroquia San José", mapa: "https://maps.google.com/?q=Parroquia+San+Jose" },
    { titulo: "Recepción", hora: "7:00 PM", lugar: "Salón de eventos Los Rosales", mapa: "https://maps.google.com/?q=Salon+de+eventos" },
    { titulo: "Brindis", hora: "9:00 PM", lugar: "Salón principal", mapa: "" },
    { titulo: "Vals", hora: "9:30 PM", lugar: "Pista de baile", mapa: "" },
  ],

  // Código de vestimenta
  vestimenta: "Formal",
  vestimentaNota: "Te sugerimos tonos neutros o pastel. El rojo manzana está reservado para la quinceañera.",

  // Regalos
  regaloNota: "Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá lluvia de sobres.",

  // WhatsApp para confirmar: código de país + número, sin + ni espacios
  whatsapp: "573001234567",
  mensajeWhatsapp: "¡Hola! Confirmo mi asistencia a los XV años de Isabella Sofía.",
  fechaLimite: "1 de marzo",

  // Música (pon tu canción en assets/ con este nombre, o cambia la ruta)
  musica: "assets/musica.mp3",
  tituloCancion: "Nuestra canción",

  // Fotos (reemplaza los archivos en assets/ o cambia las rutas)
  fotoPrincipal: "assets/foto-principal.svg",
  fotoCierre: "assets/foto-cierre.svg",
  galeria: ["assets/galeria-1.svg", "assets/galeria-2.svg", "assets/galeria-3.svg"],
};
