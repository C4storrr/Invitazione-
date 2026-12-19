# Invitación digital · Mis XV Años

Página estática (HTML + CSS + JS, sin dependencias) lista para publicar en **GitHub Pages**.
Estilo azul marino, dorado y vino, con:

- Portada con sobre animado y botón «Abrir invitación»
- Foto en marco ovalado dorado y nombre de la quinceañera
- Reproductor de música (play/pausa, adelantar, repetir, barra de progreso)
- «XV» y frase en pergamino
- Agradecimientos a padres y padrinos
- Banda con la fecha, tarjetas de eventos con botón «Ver ubicación»
- Cuenta regresiva en vivo
- Código de vestimenta
- Galería de fotos deslizable
- Calendario del mes con el día marcado
- Sección de regalos y confirmación por WhatsApp
- Cierre «¡Te esperamos!»

## Personalizar

Todo se cambia en **`config.js`**: nombre, fecha y hora, frase, padres, padrinos,
eventos (con links de Google Maps), código de vestimenta, número de WhatsApp,
música y fotos.

### Fotos
Reemplaza los archivos de `assets/` (o cambia las rutas en `config.js`):

| Archivo | Dónde aparece | Proporción ideal |
|---|---|---|
| `foto-principal` | Marco ovalado de arriba | vertical 3:4 |
| `galeria-1`, `-2`, `-3`… | Carrusel | horizontal 4:3 |
| `foto-cierre` | Arco del final | vertical 6:7 |

Puedes usar `.jpg`, `.png` o `.webp`. Para agregar más fotos a la galería, súbelas
y añade su ruta a la lista `galeria`.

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
Fuentes Pinyon Script, Cinzel y Cormorant Garamond (SIL Open Font License), incluidas en `assets/fonts`.
