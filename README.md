# Invitación digital · Mis XV Años · «Érase una vez»

Página estática (HTML + CSS + JS, sin dependencias) lista para **GitHub Pages**.
Inspirada en el cuento clásico de Blancanieves de los hermanos Grimm: blanco como la
nieve, rojo como la manzana y negro como el ébano, con detalles dorados.

## Recorrido

1. **El sobre**: un sobre marfil cerrado con un sello de cera con una manzana.
   Al tocar el sello: el sello se parte, la solapa se abre en 3D mostrando el forro rojo,
   la tarjeta sale, el sobre cae y la tarjeta se desvanece dando paso a la invitación.
   La música arranca con un fundido suave.
2. **El espejo mágico**: foto en un marco dorado con un destello que cruza el cristal,
   nombre en caligrafía, lema y reproductor de música.
3. **Érase una vez…**: el mensaje con letra capital.
4. Padres y padrinos.
5. **Guarda la fecha**: el día en grande, cuenta regresiva (cada número cambia con
   una transición) y calendario con el día marcado.
6. **El gran día**: itinerario con una línea roja que se dibuja al hacer scroll y
   manzanas que se encienden en cada evento.
7. **Recuerdos**: galería en marcos de arco que se desliza.
8. Código de vestimenta (con paleta de colores) y regalos.
9. **¿Nos acompañas?**: confirmación por WhatsApp.
10. **…y vivieron felices para siempre**: cierre.

Nieve cayendo, ramas con brisa, paralaje suave y apariciones con desenfoque al hacer
scroll. Respeta la opción del sistema «reducir movimiento».

## Personalizar

Todo se cambia en **`config.js`**: nombre, fecha y hora, lema, texto del cuento,
padres, padrinos, itinerario (con links de Google Maps), vestimenta, regalos,
número de WhatsApp, fecha límite de confirmación, música y fotos.

### Fotos
Reemplaza los archivos de `assets/` o cambia las rutas en `config.js`.
Puedes usar `.jpg`, `.png` o `.webp`; lo ideal son fotos **verticales 3:4**.

| Archivo | Dónde aparece |
|---|---|
| `foto-principal` | Dentro del espejo |
| `galeria-1`, `-2`, `-3`… | Galería «Recuerdos» (agrega las que quieras a la lista) |
| `foto-cierre` | Arco del final |

### Música
`assets/musica.mp3` es un vals de caja musical de ejemplo. Sube tu canción con ese
nombre o cambia la ruta en `config.js`. Los navegadores solo permiten sonido después
de un toque, por eso suena al abrir el sobre.

## Publicar en GitHub Pages

1. Sube estos archivos a la raíz de un repositorio público.
2. **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Créditos
Fuentes Pinyon Script, Cinzel y Cormorant Garamond (SIL Open Font License), incluidas
en `assets/fonts`. Ilustraciones (sobre, sello, espejo, ramas, manzanas) hechas en SVG
para este proyecto.
