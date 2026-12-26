/* =========================================================
   CONFIGURACIÓN DE LA INVITACIÓN
   Cambia solo este archivo para personalizar la página
   (o usa crear.html, que lo genera por ti).
   Las secciones opcionales se ocultan solas si las dejas vacías.
   ========================================================= */
const CONFIG = {
  // Estilo visual: "blancanieves", "cuento", "rosa", "mariposa", "oceano", "celestial",
  // "blush", "paris", "mascarada", "esmeralda" o "talavera".
  // Abre estilos.html para verlos todos. Para probar uno sin editar nada,
  // agrega ?estilo=rosa (por ejemplo) al final de la dirección.
  estilo: "blancanieves",

  // Encabezado que aparece sobre la portada
  titulo: "Mis Quince Años",
  // Portada: "sobre" o "libro" (vacío = la del estilo)
  apertura: "",

  // Nombre completo (portada y firma), nombre corto (tapa del libro o tarjeta del sobre)
  // e inicial del sello de cera (vacío = primera letra del nombre)
  nombre: "Alisson Camila",
  nombreCorto: "Alisson",
  inicial: "",

  // Fecha y hora de inicio (AAAA-MM-DDTHH:MM, hora local).
  // La cuenta regresiva y el calendario usan esta fecha.
  fecha: "2027-01-23T19:00",

  // Ubicación del evento: enlace de Google Maps o una dirección. Crea el botón «Ver ubicación»
  // junto al calendario. "" = no se muestra.
  ubicacion: "https://maps.app.goo.gl/nawo5Tb5gAUSzWvk8?g_st=aw",

  // Frase corta bajo el nombre
  lema: "",

  // Mensaje principal (aparece en el pergamino)
  frase:
    "Hay momentos inolvidables que se atesoran en el corazón para siempre, por esta razón quiero que compartas conmigo este día tan especial.",

  // Agradecimientos (un nombre por línea, separados con \n). Vacío = no se muestra.
  padres: "",
  mensajePadres: "Por cuidarme como a una princesa y enseñarme que los sueños se cumplen.",
  padrinos: "",
  mensajePadrinos: "Por guiar mis pasos con cariño en este cuento.",

  // Padrinos de honor (opcional): [] para ocultar la sección
  padrinosLista: [],

  // Itinerario: agrega o quita eventos.
  // icono: "iglesia", "salon", "copas", "vals", "pastel" o "cena".
  // "direccion" (opcional) crea solos los botones de Google Maps y Waze.
  // "mapa" (opcional) usa tu propio enlace de Google Maps.
  // Ejemplo: { titulo: "Recepción", hora: "7:00 PM", lugar: "Salón", direccion: "Salón Los Rosales", icono: "salon" }
  // [] = sin itinerario.
  eventos: [],

  // Código de vestimenta
  vestimenta: "Etiqueta formal",
  vestimentaNota: "¡Azul reservado en todas sus tonalidades para la quinceañera!",
  // Detalle opcional bajo cada silueta ("" = no se muestra)
  vestimentaEllas: "",
  vestimentaEllos: "",
  // Colores reservados (opcional): "#c4142a" o { nombre: "Rojo", color: "#c4142a" }. [] = no se muestra.
  coloresReservados: [],

  // Regalos. tipo: "sobres", "regalo", "mesa" (con link: "https://...")
  // o "transferencia" (con banco, titular y cuenta; aparece un botón para copiar la cuenta). Ejemplo:
  // { tipo: "transferencia", texto: "Transferencia bancaria", banco: "Mi Banco", titular: "Nombre Apellido", cuenta: "0000 0000 0000" },
  regaloTitulo: "Tu presencia es mi mejor regalo.",
  regaloNota: "Pero si deseas tener un detalle conmigo te lo agradezco.",
  regalos: [{ tipo: "sobres", texto: "Lluvia de sobres" }],

  // Fotos de los invitados (opcional): hashtag para redes y/o enlace a un álbum compartido
  hashtag: "",
  albumLink: "",

  // Hospedaje para invitados de fuera (opcional). Ejemplo:
  // hospedaje: [{ nombre: "Hotel Ejemplo", nota: "A 5 minutos del salón", link: "https://...", telefono: "3000000000" }],
  hospedajeNota: "",
  hospedaje: [],

  // Preguntas frecuentes (opcional): [] para ocultar la sección
  preguntas: [],

  // WhatsApp para confirmar: código de país + número, sin + ni espacios
  whatsapp: "573108645307",
  // Fecha límite para confirmar ("" = no se muestra)
  fechaLimite: "",
  // formulario: true muestra un formulario (nombre, si asiste, cuántas personas, mensaje)
  // que arma el mensaje de WhatsApp. false muestra solo un botón con mensajeWhatsapp.
  formulario: false,
  maxPersonas: 6,
  mensajeWhatsapp: "¡Hola! Confirmo mi asistencia a los XV años de Alisson Camila.",
  // Invitaciones personalizadas: agrega ?invitado=Familia%20Pérez&pases=4&folio=XV-001 al enlace
  // (o créalas en crear.html). El nombre sale en la portada y en la confirmación.

  // Duración aproximada de la fiesta (para «Agregar al calendario»)
  duracionHoras: 6,

  // Botón «Compartir invitación» al final (comparte el enlace general, sin los pases)
  compartir: true,

  // Música (pon tu canción en assets/ con este nombre, o cambia la ruta). "" = sin música.
  musica: "assets/musica.mp3",
  tituloCancion: "Nuestra canción",

  // Fotos (pon tus archivos en assets/ y escribe aquí sus rutas).
  // fotoPrincipal vacía = dibujo del estilo dentro del marco.
  // fotoCierre vacía = sin foto en el cierre.
  // En la galería, "demo" muestra un recuadro de ejemplo con los colores del estilo.
  fotoPrincipal: "",
  fotoCierre: "",
  // Dibujo de Blancanieves (solo en ese estilo): en el espejo si no hay foto principal y en el cierre.
  // false = mostrar solo la manzana.
  personaje: true,
  // Tu propia imagen en lugar del dibujo: sube un PNG (mejor con fondo transparente) a assets/
  // y escribe su ruta, por ejemplo "assets/blancanieves.png". "" = usar el dibujo incluido.
  // En el espejo se ve de la cabeza al pecho; en el cierre, completa.
  personajeImagen: "",
  // Con una sola foto se muestra como foto destacada (sin flechas). Ejemplo: ["assets/foto-bebe.jpg"]
  galeria: ["demo"],

  // Textos (opcional): cambia cualquier frase de la página. Cada estilo trae los suyos
  // (Blancanieves dice «Érase una vez», «Espejito, espejito…»); lo que pongas aquí manda.
  // Claves: pista, abrir, libroArriba, libroPregunta, dalePlay, padresTitulo, padrinosEtiqueta,
  // padrinosTitulo, itinerarioTitulo, cuentaTitulo, vestimentaTitulo, coloresTitulo, galeriaTitulo,
  // hashtagTitulo, hashtagNota, calendarioTitulo, hospedajeTitulo, preguntasTitulo, asistenciaTitulo,
  // rsvpTexto, confirmarBoton, cierreFrase, cierreTitulo. "" oculta ese texto.
  textos: {
    cuentaTitulo: "Faltan",
    calendarioTitulo: "Fecha y lugar",
    galeriaTitulo: "",
    asistenciaTitulo: "Te esperamos para celebrar juntos.",
    rsvpTexto: "",
    confirmarBoton: "Confirma asistencia",
    cierreTitulo: "",
  },
};
