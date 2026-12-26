/* =========================================================
   CATÁLOGO DE ESTILOS
   Cada estilo combina una paleta (en estilos.css) con:
   - motivo: el dibujo que se repite (sello, marcos, adornos)
   - adorno: (opcional) el dibujo de las enredaderas laterales; si falta, se usa el motivo
   - particulas: la animación que cae o flota (nieve, petalos, mariposas, burbujas, estrellas, brillos, confeti)
   - marco: la forma del marco de la foto (oval, circulo, arco, espejo, deco)
   - patron: el dibujo tenue del fondo
   - apertura: (opcional) "sobre" (por defecto) o "libro"
   - ilustracion: (opcional) paisaje al final de la página ("bosque", "paris")
   - personaje: (opcional) dibujo de un personaje en el espejo (si no hay foto) y en el cierre ("blancanieves")
   - portada: (opcional) "real" = portada adornada como el video (enredaderas, corona, camafeo, cintas)
  - lazo: (opcional) false quita los moños
   - textos: (opcional) frases propias del estilo; config.js puede cambiarlas
   ========================================================= */
const ESTILOS = {
  blancanieves: {
    nombre: "Blancanieves",
    descripcion: "Azul noche, terciopelo rojo y oro. Sobre con camafeo y sello, espejo mágico y la casita del bosque.",
    motivo: "manzana-encantada", adorno: "manzana", particulas: "brillos", marco: "espejo", patron: "damasco",
    apertura: "sobre", portada: "real", ilustracion: "bosque", lazo: false, personaje: "blancanieves",
    textos: {
      pista: "Toca el sello para abrir",
      abrir: "Abrir Invitación",
      libroArriba: "Érase una vez",
      libroPregunta: "Espejito, espejito… ¿quién cumple quince años en todo el reino?",
      galeriaTitulo: "Páginas de mi cuento",
      calendarioTitulo: "El gran día del cuento…",
      cierreFrase: "…y vivieron felices para siempre.",
    },
  },
  cuento: {
    nombre: "Cuento Encantado",
    descripcion: "Azul noche, oro y vino. Manzanas, espejo mágico y nieve.",
    motivo: "manzana", particulas: "nieve", marco: "oval", patron: "damasco",
  },
  rosa: {
    nombre: "Rosa Eterna",
    descripcion: "Vino profundo y oro rosa. Una rosa encantada y pétalos que caen.",
    motivo: "rosa", particulas: "petalos", marco: "oval", patron: "damasco",
  },
  mariposa: {
    nombre: "Jardín de Mariposas",
    descripcion: "Lavanda y plata sobre fondo claro. Mariposas en vuelo.",
    motivo: "mariposa", particulas: "mariposas", marco: "circulo", patron: "floral",
  },
  oceano: {
    nombre: "Perla del Mar",
    descripcion: "Turquesa profundo, perla y coral. Burbujas que suben.",
    motivo: "concha", particulas: "burbujas", marco: "arco", patron: "ondas",
  },
  celestial: {
    nombre: "Noche Celestial",
    descripcion: "Medianoche y champaña. Luna, estrellas y estrellas fugaces.",
    motivo: "luna", particulas: "estrellas", marco: "circulo", patron: "estrellas",
  },
  blush: {
    nombre: "Rosa Palo",
    descripcion: "Marfil, rosa palo y oro rosa. Tiara y destellos suaves.",
    motivo: "corona", particulas: "brillos", marco: "arco", patron: "floral",
  },
  paris: {
    nombre: "Noche en París",
    descripcion: "Negro, rosa y plata. La torre Eiffel, rosas y las luces de la ciudad.",
    motivo: "eiffel", adorno: "rosa", particulas: "petalos", marco: "arco", patron: "lunares",
    ilustracion: "paris",
  },
  mascarada: {
    nombre: "Baile de Máscaras",
    descripcion: "Púrpura y oro. Antifaz veneciano, rombos de arlequín y confeti.",
    motivo: "mascara", adorno: "rombo", particulas: "confeti", marco: "oval", patron: "rombos",
    textos: { cierreFrase: "Que empiece el baile." },
  },
  esmeralda: {
    nombre: "Gala Esmeralda",
    descripcion: "Verde esmeralda y oro al estilo art déco. Abanicos, líneas rectas y destellos.",
    motivo: "abanico", particulas: "brillos", marco: "deco", patron: "deco", lazo: false,
  },
  talavera: {
    nombre: "Talavera",
    descripcion: "Azul cobalto sobre blanco, como los azulejos poblanos. Flores y pétalos.",
    motivo: "talavera", particulas: "petalos", marco: "circulo", patron: "talavera",
  },
};
