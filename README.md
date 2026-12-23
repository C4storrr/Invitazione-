# Invitación digital · Mis XV Años

Página estática (HTML + CSS + JS, sin dependencias) lista para **GitHub Pages**,
con **6 estilos** intercambiables y un **creador visual** para llenar los datos sin
tocar código.

| Página | Para qué sirve |
|---|---|
| `index.html` | La invitación |
| `estilos.html` | Galería con los 6 estilos en vista previa |
| `crear.html` | Formulario con vista previa en vivo: descarga tu `config.js` y genera enlaces por invitado |

## Estilos

| Clave | Nombre | Motivo | Animación | Marco |
|---|---|---|---|---|
| `cuento` | Cuento Encantado | Manzana | Nieve | Óvalo |
| `rosa` | Rosa Eterna | Rosa | Pétalos | Óvalo |
| `mariposa` | Jardín de Mariposas | Mariposa | Mariposas | Círculo |
| `oceano` | Perla del Mar | Concha | Burbujas | Arco |
| `celestial` | Noche Celestial | Luna | Estrellas fugaces | Círculo |
| `blush` | Rosa Palo | Corona | Destellos | Arco |

Cada estilo cambia colores, metal (oro, oro rosa, plata…), tipografía del título,
patrón de fondo, sello de cera, marco de la foto y partículas.
Elige uno en `config.js` (`estilo: "rosa"`) o pruébalo sin editar nada con
`index.html?estilo=rosa`.

Para agregar un estilo nuevo: copia un bloque de `estilos.css` (colores) y una línea
de `estilos.js` (motivo, partículas, marco y patrón).

## Recorrido de la invitación

1. **Portada con sobre**: título, moño y sobre con sello de cera con la inicial.
   Al tocar el sello o «Abrir invitación» el sello se rompe, la solapa se abre,
   sale la tarjeta y la música empieza con un fundido.
2. **Portada**: foto en marco con moño (o la silueta del motivo si no hay foto),
   nombre en caligrafía, frase y reproductor de música.
3. **XV** y mensaje en un pergamino que se desenrolla.
4. Agradecimientos a padres y padrinos.
5. **Franja de la fecha** con botones para agregarla a Google Calendar o al
   calendario del teléfono (.ics).
6. **Itinerario** en cartelas con hora, lugar, botón «Ver ubicación» e ícono.
7. **Cuenta regresiva**.
8. **Código de vestimenta** con pincelada dorada y siluetas.
9. **Galería** en carrusel (deslizable, con flechas y avance automático).
10. **Calendario** del mes con el día marcado con un corazón.
11. **Regalos** (lluvia de sobres, regalo físico o mesa de regalos con enlace).
12. **Asistencia**: formulario (nombre, si asiste, cuántas personas y un mensaje)
    que arma el mensaje y abre WhatsApp.
13. **¡Te esperamos!** con destellos y firma.

Respeta la opción del sistema «reducir movimiento».

## Personalizar

**Opción fácil:** abre `crear.html`, llena el formulario mirando la vista previa,
pulsa **Descargar config.js** y reemplaza el `config.js` del proyecto.

**A mano:** todo está comentado en `config.js`.

### Invitaciones personalizadas
Agrega al enlace `?invitado=Familia%20Pérez&pases=4`. El nombre aparece en la
tarjeta del sobre y en la sección de asistencia, y el formulario solo deja elegir
hasta esos pases. En `crear.html` (sección «Invitaciones personalizadas») escribe la
lista de invitados y obtén un enlace (y un botón de WhatsApp) para cada uno.

### Fotos
Sube tus fotos a `assets/` y escribe sus rutas en `config.js`
(`fotoPrincipal`, `fotoCierre` y la lista `galeria`). Lo ideal son fotos
**verticales 3:4** en `.jpg` o `.webp`. Mientras no haya fotos se muestran
recuadros de ejemplo con los colores del estilo.

### Música
`assets/musica.mp3` es un vals de ejemplo. Sube tu canción con ese nombre o cambia
la ruta en `config.js`. Los navegadores solo permiten sonido después de un toque,
por eso suena al abrir el sobre.

## Publicar en GitHub Pages

1. Sube estos archivos a la raíz de un repositorio público.
2. **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Para probar en tu computadora abre `index.html` directamente, o mejor con un
servidor local (`python -m http.server`) para que todo funcione igual que en línea.

## Créditos
Fuentes Pinyon Script, Cinzel y Cormorant Garamond (SIL Open Font License), incluidas
en `assets/fonts`. Todas las ilustraciones (sobres, sellos, marcos, motivos, siluetas,
íconos y patrones) son SVG originales hechos para este proyecto.
