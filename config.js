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
  fecha: "2027-03-20T17:00",

  // Frase corta bajo el nombre
  lema: "Érase una vez una niña que soñaba con este día… hoy su cuento cumple quince años.",

  // Mensaje principal (aparece en el pergamino)
  frase:
    "En un reino no muy lejano, entre bosques nevados y espejos encantados, comienza el capítulo más especial de mi historia. Quiero que seas parte de este cuento y celebres conmigo mis quince años.",

  // Agradecimientos (un nombre por línea, separados con \n). Vacío = no se muestra.
  padres: "Nombre de la Mamá\nNombre del Papá",
  mensajePadres: "Por cuidarme como a una princesa y enseñarme que los sueños se cumplen.",
  padrinos: "Nombre de la Madrina\nNombre del Padrino",
  mensajePadrinos: "Por guiar mis pasos con cariño en este cuento.",

  // Padrinos de honor (opcional): [] para ocultar la sección
  padrinosLista: [
    { rol: "Padrinos de anillo", nombres: "Nombre y Nombre Apellido" },
    { rol: "Padrinos de corona", nombres: "Nombre y Nombre Apellido" },
    { rol: "Padrinos de pastel", nombres: "Nombre y Nombre Apellido" },
  ],

  // Itinerario: agrega o quita eventos.
  // icono: "iglesia", "salon", "copas", "vals", "pastel" o "cena".
  // "direccion" (opcional) crea solos los botones de Google Maps y Waze.
  // "mapa" (opcional) usa tu propio enlace de Google Maps.
  eventos: [
    { titulo: "Ceremonia", hora: "5:00 PM", lugar: "Parroquia San José", direccion: "Parroquia San José", icono: "iglesia" },
    { titulo: "Recepción", hora: "7:00 PM", lugar: "Salón de eventos Los Rosales", direccion: "Salón de eventos Los Rosales", icono: "salon" },
    { titulo: "Brindis", hora: "9:00 PM", lugar: "Salón principal", icono: "copas" },
    { titulo: "Vals", hora: "9:30 PM", lugar: "Pista de baile", icono: "vals" },
  ],

  // Código de vestimenta
  vestimenta: "Formal",
  vestimentaNota: "Te pedimos evitar el color rojo, reservado para la quinceañera.",
  // Detalle opcional bajo cada silueta ("" = no se muestra)
  vestimentaEllas: "Vestido largo o de cóctel",
  vestimentaEllos: "Traje oscuro",
  // Colores reservados (opcional): "#c4142a" o { nombre: "Rojo", color: "#c4142a" }. [] = no se muestra.
  coloresReservados: [{ nombre: "Rojo manzana", color: "#c4142a" }],

  // Regalos. tipo: "sobres", "regalo", "mesa" (con link: "https://...")
  // o "transferencia" (con banco, titular y cuenta; aparece un botón para copiar la cuenta). Ejemplo:
  // { tipo: "transferencia", texto: "Transferencia bancaria", banco: "Mi Banco", titular: "Nombre Apellido", cuenta: "0000 0000 0000" },
  regaloTitulo: "Tu presencia es mi mejor regalo",
  regaloNota: "Pero si deseas tener un detalle conmigo, te lo agradeceré de corazón.",
  regalos: [
    { tipo: "sobres", texto: "Puede ser lluvia de sobres" },
    { tipo: "regalo", texto: "O un regalo físico de tu preferencia" },
  ],

  // Fotos de los invitados (opcional): hashtag para redes y/o enlace a un álbum compartido
  hashtag: "#MisXVAlisson",
  albumLink: "",

  // Hospedaje para invitados de fuera (opcional). Ejemplo:
  // hospedaje: [{ nombre: "Hotel Ejemplo", nota: "A 5 minutos del salón", link: "https://...", telefono: "3000000000" }],
  hospedajeNota: "",
  hospedaje: [],

  // Preguntas frecuentes (opcional): [] para ocultar la sección
  preguntas: [
    { p: "¿Hasta cuándo puedo confirmar?", r: "Te agradeceremos confirmar antes del 1 de marzo desde la sección de Asistencia." },
    { p: "¿Puedo llevar acompañante?", r: "Tu invitación indica los pases asignados. Si tienes alguna duda, escríbenos por WhatsApp." },
    { p: "¿Puedo tomar fotos?", r: "¡Claro! Compártelas con el hashtag #MisXVAlisson para que todos podamos verlas." },
  ],

  // WhatsApp para confirmar: código de país + número, sin + ni espacios
  whatsapp: "573001234567",
  fechaLimite: "1 de marzo",
  // formulario: true muestra un formulario (nombre, si asiste, cuántas personas, mensaje)
  // que arma el mensaje de WhatsApp. false muestra solo un botón con mensajeWhatsapp.
  formulario: true,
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
  galeria: ["demo", "demo", "demo", "demo"],

  // Textos (opcional): cambia cualquier frase de la página. Cada estilo trae los suyos
  // (Blancanieves dice «Érase una vez», «Espejito, espejito…»); lo que pongas aquí manda.
  // Claves: pista, abrir, libroArriba, libroPregunta, dalePlay, padresTitulo, padrinosEtiqueta,
  // padrinosTitulo, itinerarioTitulo, cuentaTitulo, vestimentaTitulo, coloresTitulo, galeriaTitulo,
  // hashtagTitulo, hashtagNota, calendarioTitulo, hospedajeTitulo, preguntasTitulo, asistenciaTitulo,
  // rsvpTexto, cierreFrase, cierreTitulo. "" oculta ese texto.
  textos: {},
};
