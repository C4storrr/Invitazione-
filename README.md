# Invitación digital · Mis XV Años

Página estática (HTML + CSS + JS, sin dependencias) lista para **GitHub Pages**,
con **11 estilos** intercambiables (entre ellos uno de **Blancanieves** con una portada
adornada de sobre de terciopelo, enredaderas doradas y camafeo) y un **creador visual**
para llenar los datos sin tocar código.

| Página | Para qué sirve |
|---|---|
| `index.html` | La invitación |
| `estilos.html` | Galería con los 11 estilos en vista previa |
| `crear.html` | Formulario con vista previa en vivo: descarga tu `config.js`, genera enlaces por invitado y, con Firebase, guarda las invitaciones en la nube |
| `firebase-config.js` · `firestore.rules` | Conexión opcional con Firebase (ver «Editar desde la página») |

## Estilos

| Clave | Nombre | Motivo | Animación | Marco | Portada |
|---|---|---|---|---|---|
| `blancanieves` | Blancanieves | Manzana encantada | Brillos dorados | Espejo mágico | Portada adornada (sobre de terciopelo, corona, princesas) + bosque al final |
| `cuento` | Cuento Encantado | Manzana | Nieve | Óvalo | Sobre |
| `rosa` | Rosa Eterna | Rosa | Pétalos | Óvalo | Sobre |
| `mariposa` | Jardín de Mariposas | Mariposa | Mariposas | Círculo | Sobre |
| `oceano` | Perla del Mar | Concha | Burbujas | Arco | Sobre |
| `celestial` | Noche Celestial | Luna | Estrellas fugaces | Círculo | Sobre |
| `blush` | Rosa Palo | Corona | Destellos | Arco | Sobre |
| `paris` | Noche en París | Torre Eiffel | Pétalos | Arco | Sobre + ciudad al final |
| `mascarada` | Baile de Máscaras | Antifaz | Confeti | Óvalo | Sobre |
| `esmeralda` | Gala Esmeralda | Abanico art déco | Destellos | Octágono déco | Sobre |
| `talavera` | Talavera | Flor de azulejo | Pétalos | Círculo | Sobre |

Cada estilo cambia colores, metal (oro, oro rosa, plata…), tipografía del título,
patrón de fondo, sello de cera, marco de la foto, partículas y algunas frases
(Blancanieves dice «Érase una vez» y «Espejito, espejito…»).
Elige uno en `config.js` (`estilo: "rosa"`) o pruébalo sin editar nada con
`index.html?estilo=rosa`.

Para agregar un estilo nuevo: copia un bloque de `estilos.css` (colores) y una entrada
de `estilos.js` (motivo, partículas, marco, patrón, portada y textos). Las opciones
están explicadas al inicio de `estilos.js`.

> El estilo Blancanieves usa solo elementos del cuento clásico de los hermanos Grimm
> (manzana, espejo mágico, bosque nevado, casita, siete farolitos). No usa personajes
> ni diseños de ninguna película.

## Recorrido de la invitación

1. **Portada**: título y un sobre con sello de cera. Al tocar el sello se rompe,
   el sobre se abre y la música empieza con un fundido. Un aviso invita a subir el
   volumen. Blancanieves trae una portada más adornada: enredaderas doradas con
   manzanas, princesas doradas en las esquinas, «Mis Quince Años» con corona y moño,
   y un sobre de terciopelo con camafeo, castillo, flores y cintas bajo el sello.
   Con `apertura: "libro"` en `config.js` la portada se abre como un libro de cuentos.
2. **Portada interior**: foto en marco (o el dibujo del estilo si no hay foto),
   nombre en caligrafía, frase y reproductor de música.
3. **XV** y mensaje en un pergamino que se desenrolla.
4. Agradecimientos a padres y padrinos, y **padrinos de honor** (opcional).
5. **Franja de la fecha** con botones para Google Calendar o el calendario del
   teléfono (.ics).
6. **Itinerario** con hora, lugar y botones de **Google Maps y Waze**.
7. **Cuenta regresiva**.
8. **Código de vestimenta**, detalle para ellas y ellos, y **colores reservados**.
9. **Galería** en carrusel; al tocar una foto se abre en grande (se puede deslizar).
10. **Hashtag** para las fotos (se copia con un toque) y enlace a un **álbum compartido**.
11. **Calendario** del mes con el día marcado.
12. **Hospedaje** para invitados de fuera (opcional).
13. **Regalos**: lluvia de sobres, regalo físico, mesa de regalos o **transferencia**
    (con botón para copiar la cuenta).
14. **Preguntas frecuentes** (se abren una a la vez).
15. **Asistencia**: formulario que arma el mensaje y abre WhatsApp. La respuesta queda
    guardada en el teléfono del invitado, que puede volver a enviarla o cambiarla.
16. **¡Te esperamos!** con firma, botón **Compartir invitación** y la ilustración final
    del estilo (bosque con la casita, ciudad de París).

Las secciones opcionales se ocultan solas si se dejan vacías.
Respeta la opción del sistema «reducir movimiento».

## Personalizar

**Opción fácil:** abre `crear.html`, llena el formulario mirando la vista previa,
pulsa **Descargar config.js** y reemplaza el `config.js` del proyecto.

**A mano:** todo está comentado en `config.js`.

### Invitaciones personalizadas
Agrega al enlace `?invitado=Familia%20Pérez&pases=4&folio=XV-001`. El nombre aparece
en la portada y en la asistencia, el formulario solo deja elegir hasta esos pases y el
número de pase sale en la invitación y en el mensaje de WhatsApp. En `crear.html`
(sección «Invitaciones personalizadas») escribe la lista de invitados, marca
«Numerar los pases» si quieres folios, y obtén un enlace (y un botón de WhatsApp)
para cada uno.

### Textos
Cualquier frase de la página se puede cambiar en `textos` dentro de `config.js`, por
ejemplo `textos: { cierreTitulo: "¡Nos vemos!" }`. `""` oculta ese texto.
Claves: `pista`, `abrir`, `libroArriba`, `libroPregunta`, `dalePlay`, `padresTitulo`,
`padrinosEtiqueta`, `padrinosTitulo`, `itinerarioTitulo`, `cuentaTitulo`,
`vestimentaTitulo`, `coloresTitulo`, `galeriaTitulo`, `hashtagTitulo`, `hashtagNota`,
`calendarioTitulo`, `hospedajeTitulo`, `preguntasTitulo`, `asistenciaTitulo`,
`rsvpTexto`, `cierreFrase`, `cierreTitulo`.

### Fotos
Sube tus fotos a `assets/` y escribe sus rutas en `config.js`
(`fotoPrincipal`, `fotoCierre` y la lista `galeria`). Lo ideal son fotos
**verticales 3:4** en `.jpg` o `.webp`. Mientras no haya fotos se muestran
recuadros de ejemplo con los colores del estilo.

### Interior de Blancanieves (como el diseño de Canva)
Al abrir el sobre, Blancanieves muestra el interior del diseño de Canva:
- camafeo dorado con brillo rojo, busto de princesa y moño; si pones `fotoPrincipal`, la foto va dentro;
- nombre en blanco, reproductor sencillo, «XV» y pergamino;
- «Faltan», «Fecha y lugar» con el calendario y el botón «Ver ubicación» (`ubicacion`);
- código de vestimenta con vestido de gala y traje dorados, foto destacada (`galeria` con una sola foto), lluvia de sobres y el botón «Confirma asistencia»;
- al final, como en el Canva, solo confirmar, compartir y las canastas de manzanas.
En el camafeo va, en este orden: tu `fotoPrincipal`, tu PNG (`personajeImagen`) o el busto dorado incluido.
Las secciones vacías (padres, itinerario, preguntas…) no aparecen; si las llenas, salen en su lugar con el mismo estilo.

### Personaje (Blancanieves)
El estilo Blancanieves trae un dibujo original de Blancanieves que aparece dentro del
espejo (si no hay foto principal) y en el cierre. Para usar **tu propia imagen**, sube
un PNG a `assets/` (mejor con fondo transparente y la figura de cuerpo entero) y escribe
su ruta en `personajeImagen` de `config.js` (o en `crear.html`), por ejemplo
`personajeImagen: "assets/blancanieves.png"`. Funciona en cualquier estilo. Para
cambiarla después, reemplaza el archivo con el mismo nombre o cambia la ruta.
`personaje: false` oculta el personaje.

### Música
`assets/musica.mp3` es un vals de ejemplo. Sube tu canción con ese nombre o cambia
la ruta en `config.js` (`""` = sin música). Los navegadores solo permiten sonido
después de un toque, por eso suena al abrir la portada.

## Editar desde la página (Firebase, opcional)

Sin Firebase todo funciona como siempre con `config.js`. Con Firebase, las
invitaciones se editan en `crear.html` y se guardan en la nube: los invitados ven los
cambios al instante, sin volver a subir archivos a GitHub. Se pueden tener **varias
invitaciones** en la misma página, cada una con su id: `index.html?id=alisson`.

**Quién puede hacer qué**
- Los invitados solo **abren** su invitación (no necesitan cuenta). Nadie puede ver la
  lista de invitaciones.
- Solo las cuentas de Google de la lista `config/invitaciones` pueden **crear y
  guardar**. Lo hacen cumplir las reglas de `firestore.rules` en el servidor.
- Si la nube no responde (o la invitación no existe) se muestra `config.js`; el invitado
  espera como máximo `espera` milisegundos (5 s por defecto).

**Puesta en marcha (una sola vez)**
1. En [console.firebase.google.com](https://console.firebase.google.com) crea un
   proyecto (o reutiliza uno, por ejemplo el de Wordtex) y añade una **app web**. Copia
   el objeto de configuración en `config:` de `firebase-config.js`.
2. **Firestore Database → Crear base de datos** (modo producción).
3. **Authentication → Método de acceso:** habilita **Google**. En **Authentication →
   Configuración → Dominios autorizados** añade donde publicas (p. ej. `usuario.github.io`).
4. **Firestore → Datos:** crea la colección `config` con un documento de ID
   `invitaciones` y un campo `editores` de tipo *array* con los correos que pueden
   editar, **en minúsculas**: `["tucorreo@gmail.com"]`. Para dar o quitar permisos basta
   con editar esa lista.
5. **Firestore → Reglas:** publica `firestore.rules`. Si el proyecto ya tiene reglas
   (Wordtex), no las borres: agrega solo la función y los dos bloques `match` de las
   invitaciones.
6. Abre `crear.html` publicado, pulsa **Iniciar sesión con Google**, llena el formulario
   y pulsa **Guardar en la nube**. Elige un id (si lo dejas vacío se toma del nombre).

**Uso diario**
- En **Invitaciones en la nube** eliges la invitación, la abres, la cambias mirando la
  vista previa y pulsas **Guardar en la nube**. Un aviso indica si hay cambios sin guardar.
- «Nueva invitación» parte de los datos que tengas en el formulario.
- Los enlaces por invitado y el botón «Compartir» incluyen el `?id=` automáticamente.
- Las fotos y la música siguen siendo rutas de `assets/` o enlaces completos (no se suben
  archivos a Firebase).

## Publicar en GitHub Pages

1. Sube estos archivos a la raíz de un repositorio público.
2. **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Para probar en tu computadora abre `index.html` directamente, o mejor con un
servidor local (`python -m http.server`) para que todo funcione igual que en línea.

## Créditos
Fuentes Pinyon Script, Cinzel y Cormorant Garamond (SIL Open Font License), incluidas
en `assets/fonts`. Todas las ilustraciones (sobres, libro, sellos, marcos, motivos,
paisajes, siluetas, íconos y patrones) son SVG originales hechos para este proyecto.
