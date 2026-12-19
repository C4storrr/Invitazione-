# Invitación digital · Mis XV Años

Página estática (HTML + CSS + JS, sin dependencias) lista para publicar en **GitHub Pages**.
Estilo «portafolio» (el mismo de Banco de problemas): fondo negro con retícula, Inter + IBM Plex Mono, etiquetas [ entre corchetes ], acento morado y modo claro/oscuro. Incluye:

- Portada con título que sube y botón «Abrir invitación»
- Navbar fija, menú a pantalla completa y cambio de tema
- Hero con el nombre gigante, hojas de oxalis y carrusel infinito de fotos
- Reproductor de música en píldora de vidrio
- Frase en caja de cabecera
- Tarjetas numeradas para padres y padrinos
- Fecha grande con resaltado de selección y eventos en línea de tiempo en escalera
- Cuenta regresiva en vivo
- Tarjetas de detalles (vestimenta, sobres, regalo)
- Calendario del mes con el día marcado
- Confirmación por WhatsApp
- Cierre «¡Te esperamos!»

## Personalizar

Todo se cambia en **`config.js`**: nombre, fecha y hora, frase, padres, padrinos,
eventos (con links de Google Maps), código de vestimenta, número de WhatsApp,
música y fotos.

### Fotos
Reemplaza los archivos de `assets/` (o cambia las rutas en `config.js`):

| Archivo | Dónde aparece | Proporción ideal |
|---|---|---|
| `foto-principal` | Primera tarjeta del carrusel | vertical 4:5 |
| `galeria-1`, `-2`, `-3`… | Carrusel | vertical 4:5 |
| `foto-cierre` | Última tarjeta del carrusel | vertical 4:5 |

Puedes usar `.jpg`, `.png` o `.webp`. Para agregar más fotos a la galería, súbelas
y añade su ruta a la lista `galeria`. Todas las fotos pasan en el carrusel del inicio.

### Música
`assets/musica.mp3` es una melodía de ejemplo (vals de caja musical original).
Sube tu canción con ese mismo nombre o cambia la ruta en `config.js`.
Los navegadores solo permiten reproducir audio después de un toque, por eso la
música arranca al presionar «Abrir invitación».

## Publicar en GitHub Pages

1. Sube estos archivos a la raíz de un repositorio público.
2. Ve a **Settings → Pages**.
3. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En un par de minutos la página queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Créditos
Fuentes Inter e IBM Plex Mono (SIL Open Font License), incluidas en `assets/fonts`.
