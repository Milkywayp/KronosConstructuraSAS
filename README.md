# KRONOS Constructora SAS — Sitio web corporativo

> 🚧 **En desarrollo.** El sitio aún no está publicado; algunos contenidos (equipo, testimonios) son provisionales.

Sitio web corporativo para **KRONOS Constructora SAS**, empresa de arquitectura, obras civiles, diseño y mobiliario arquitectónico en Barranquilla, Colombia.

Diseñado y desarrollado por **Emily Prada** ([@Milkywayp](https://github.com/Milkywayp)).

## Funcionalidades

- **Inicio** con video de fondo en bucle y animaciones de entrada.
- **Portafolio** de proyectos con filtros y ventanas de detalle con galería de fotos y videos (Casa San Andrés, Casa Contemporánea).
- **Equipo, servicios, preguntas frecuentes** (acordeón) y carrusel de testimonios.
- **Cotizador** sin servidor: arma un resumen de la solicitud y lo abre listo para enviar por WhatsApp o correo.
- Botón flotante de WhatsApp y diseño adaptable a móvil.
- Contenido editable desde un solo archivo (`js/data.js`).

## Tecnologías

HTML5 · CSS3 (variables, animaciones) · JavaScript (vanilla, sin frameworks ni compilación) · Google Fonts · Node.js (servidor local de pruebas)

## Estructura

```
kronos-web/
  index.html        estructura del sitio
  css/styles.css    estilos (colores y tipografías en :root)
  js/data.js        contenido editable: proyectos, equipo, testimonios, FAQ
  js/main.js        interacciones: animaciones, filtros, modales, carrusel, cotizador
  img/  video/      recursos optimizados para web
herramientas/
  servidor.cjs      servidor estático local con soporte de "Range" para videos
```

## Ejecutar localmente

Requiere Node.js. Desde la carpeta `kronos-web`:

```bash
node ../herramientas/servidor.cjs
```

Luego abre http://localhost:5510.

Más detalles de edición en [`kronos-web/LEEME.md`](kronos-web/LEEME.md).
