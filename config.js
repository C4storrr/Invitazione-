/* =========================================================
   CONFIGURACIÓN DE LA INVITACIÓN
   Cambia solo este archivo para personalizar la página.
   ========================================================= */
const CONFIG = {
  // Nombre completo (se muestra grande) y nombre corto (en el sobre)
  nombre: "Isabella Sofía",
  nombreCorto: "Isabella",

  // Fecha y hora del evento principal (formato AAAA-MM-DDTHH:MM, hora local)
  fecha: "2027-03-20T19:00",

  // Frase del pergamino
  frase:
    "Hay momentos inolvidables que se atesoran en el corazón para siempre, por esta razón quiero que compartas conmigo este día tan especial.",

  // Agradecimientos (usa \n para saltos de línea)
  padres: "Nombre de la Mamá\n&\nNombre del Papá",
  mensajePadres:
    "Por su amor, apoyo y compañía en este camino que hoy celebro con emoción.",
  padrinos: "Nombre de la Madrina\n&\nNombre del Padrino",
  mensajePadrinos: "Por brindarme su apoyo en este día especial.",

  // Eventos: puedes agregar o quitar. "mapa" es opcional (link de Google Maps)
  eventos: [
    {
      titulo: "Ceremonia",
      hora: "5:00 PM",
      lugar: "Parroquia San José",
      mapa: "https://maps.google.com/?q=Parroquia+San+Jose",
    },
    {
      titulo: "Recepción",
      hora: "7:00 PM",
      lugar: "Salón de eventos Los Rosales",
      mapa: "https://maps.google.com/?q=Salon+de+eventos",
    },
    {
      titulo: "Brindis",
      hora: "9:00 PM",
      lugar: "",
      mapa: "",
    },
  ],

  // Código de vestimenta
  vestimenta: "Formal",
  vestimentaNota:
    "Evita usar colores demasiado vibrantes. ¡Los tonos dorado y vino están reservados para la quinceañera!",

  // Regalos
  regaloNota: "Pero si deseas tener un detalle conmigo te lo agradecería de corazón.",

  // WhatsApp para confirmar: código de país + número, sin + ni espacios
  whatsapp: "573001234567",
  mensajeWhatsapp: "¡Hola! Confirmo mi asistencia a los XV años de Isabella Sofía.",

  // Música (pon tu canción en assets/ con este nombre, o cambia la ruta)
  musica: "assets/musica.mp3",

  // Fotos (reemplaza los archivos en assets/ o cambia las rutas)
  fotoPrincipal: "assets/foto-principal.svg",
  fotoCierre: "assets/foto-cierre.svg",
  galeria: [
    "assets/galeria-1.svg",
    "assets/galeria-2.svg",
    "assets/galeria-3.svg",
  ],
};
