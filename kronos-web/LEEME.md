# KRONOS Constructora — Sitio web

HTML + CSS + JavaScript puro. No hace falta instalar nada ni compilar: se sube la carpeta `kronos-web` tal cual a cualquier hosting (Netlify, Vercel, Hostinger, cPanel…). Solo usa fuentes de Google Fonts (Antonio, Cormorant Garamond y Manrope).

```
kronos-web/
  index.html          estructura: inicio, nosotros, servicios, portafolio, equipo,
                      asesoría + testimonios, cotizador, FAQ, contacto y footer
  css/styles.css      diseño (colores y tipografías en :root, al inicio del archivo)
  js/data.js          CONTENIDO EDITABLE: proyectos, equipo, testimonios y preguntas frecuentes
  js/main.js          interacciones: animaciones, filtros, ventanas de proyecto y equipo,
                      carrusel, cotizador y acordeón
  img/fondo.jpg       imagen de fondo del inicio
  img/san-andres/     fotos sacadas del render de Casa San Andrés
  img/logo-kronos.png logo y favicons (fondo blanco)
  video/              videos ya optimizados para web
herramientas/
  servidor.cjs        servidor local para probar la web en el computador
```

## Ver la web en el computador
Necesitas Node.js. Desde la carpeta `kronos-web`:
```
node ../herramientas/servidor.cjs
```
Abre http://localhost:5510. Este servidor permite adelantar los videos (cualquier hosting real también lo permite).

## Editar contenido
- **Proyectos del portafolio:** en `js/data.js`, lista `projects`. Cada proyecto tiene su galería (`media`) de fotos y videos.
- **Equipo:** en `js/data.js`, lista `team`. Donde dice "Por completar" falta la información real. Las fotos van en `img/equipo/` (formato cuadrado o vertical).
- **Testimonios:** son textos de EJEMPLO. Reemplázalos por testimonios reales (con autorización del cliente) o quita la sección antes de publicar.
- **Cotizador:** no necesita servidor. Arma un resumen y lo abre en WhatsApp o en el correo, listo para enviar.
- **Colores:** al inicio de `css/styles.css` (`--accent` es el bronce de los detalles).

Si cambias el CSS o el JS, sube el número `?v=` en `index.html` para que los navegadores no muestren la versión vieja guardada.
