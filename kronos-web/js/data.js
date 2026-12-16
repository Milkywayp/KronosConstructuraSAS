/* =========================================================
   KRONOS — Contenido editable
   Edita aquí proyectos, equipo,
   testimonios y preguntas frecuentes. No hace falta tocar
   el HTML ni el JS de interacciones.
   ========================================================= */

window.KRONOS = {

  /* ---------------------------------------------------------
     PORTAFOLIO
     type    → debe coincidir con un id de `filters`
     status  → "obra" (realizada) | "diseno" (concepto / en diseño)
     media   → galería del modal: { type: "img" | "video", src, poster?, caption }
     Para agregar un proyecto, copia el bloque de abajo y cambia sus datos.
     Todas las categorías de `filters` se muestran aunque aún no tengan proyectos.
     --------------------------------------------------------- */
  filters: [
    { id: "all",           label: "Todos" },
    { id: "residencial",   label: "Residencial" },
    { id: "remodelacion",  label: "Remodelación" },
    { id: "comercial",     label: "Comercial" },
    { id: "institucional", label: "Institucional" },
    { id: "diseno",        label: "Diseños" },
  ],

  projects: [
    {
      id: "casa-san-andres",
      title: "Casa San Andrés",
      type: "diseno",
      status: "diseno",
      location: "Diseño interior · Render",
      year: "",
      cover: "img/san-andres/sala.jpg",
      summary: "Diseño interior de una vivienda de un piso, presentado en un recorrido renderizado.",
      description:
        "Sala con muro de piedra iluminado, cocina en madera clara con mesón negro, habitaciones, baño y zona de ropas. " +
        "Recorre el proyecto en el video y en las vistas de cada espacio.",
      media: [
        { type: "video", src: "video/san-andres/recorrido.mp4", poster: "img/san-andres/pasillo.jpg", caption: "Recorrido completo" },
        { type: "img", src: "img/san-andres/sala.jpg",        caption: "Sala" },
        { type: "img", src: "img/san-andres/sala-tv.jpg",     caption: "Muro de TV en piedra" },
        { type: "img", src: "img/san-andres/cocina.jpg",      caption: "Cocina" },
        { type: "img", src: "img/san-andres/cocina-2.jpg",    caption: "Cocina — vista 2" },
        { type: "img", src: "img/san-andres/habitacion.jpg",  caption: "Habitación principal" },
        { type: "img", src: "img/san-andres/bano.jpg",        caption: "Baño" },
        { type: "img", src: "img/san-andres/lavanderia.jpg",  caption: "Zona de ropas" },
        { type: "img", src: "img/san-andres/pasillo.jpg",     caption: "Pasillo" },
      ],
    },
    {
      id: "casa-contemporanea",
      title: "Casa Contemporánea",
      type: "residencial",
      status: "obra",
      location: "Barranquilla",
      year: "",
      cover: "video/casa-contemporanea/portada.jpg",
      summary: "Transformación de una vivienda de dos niveles: de la obra a una fachada contemporánea.",
      description:
        "Proyecto residencial acompañado de principio a fin. En la galería puedes recorrer el proceso en video: " +
        "fachada, sala, cocina y baño. Cada etapa se trabajó junto al cliente, revisando decisiones y avances en obra.",
      media: [
        { type: "video", src: "video/casa-contemporanea/fachada.mp4", poster: "video/casa-contemporanea/fachada.jpg", caption: "Fachada" },
        { type: "video", src: "video/casa-contemporanea/sala.mp4",    poster: "video/casa-contemporanea/sala.jpg",    caption: "Sala" },
        { type: "video", src: "video/casa-contemporanea/cocina.mp4",  poster: "video/casa-contemporanea/cocina.jpg",  caption: "Cocina" },
        { type: "video", src: "video/casa-contemporanea/bano.mp4",    poster: "video/casa-contemporanea/bano.jpg",    caption: "Baño" },
      ],
    },
  ],

  /* ---------------------------------------------------------
     EQUIPO
     photo     → ruta de la foto (ej. "img/equipo/yullian.jpg", vertical 4:5). Vacío = iniciales.
     Todo lo que dice "Por completar" es un espacio para la información real.
     --------------------------------------------------------- */
  team: [
    {
      name: "Yullian Prada Beltrán",
      role: "Arquitecto",
      photo: "",
      short: "Diseño arquitectónico y dirección de proyectos.",
      bio: "Lidera el diseño de cada proyecto, desde la primera idea con el cliente hasta los planos para obra, y acompaña la ejecución para que lo construido sea fiel a lo diseñado.",
      focus: ["Diseño arquitectónico", "Dirección de proyectos", "Acompañamiento al cliente"],
      education: "Por completar",
      experience: "Por completar",
      email: "kronosconstructorasas@gmail.com",
      phone: "304 395 3991",
    },
    {
      name: "Nombre del integrante",
      role: "Ingeniería civil",
      photo: "",
      short: "Cálculo, estructura y obras civiles.",
      bio: "Por completar: describe su perfil, en qué proyectos participa y cómo acompaña al cliente.",
      focus: ["Estructuras", "Obras civiles", "Presupuestos"],
      education: "Por completar",
      experience: "Por completar",
      email: "",
      phone: "",
    },
    {
      name: "Nombre del integrante",
      role: "Dirección de obra",
      photo: "",
      short: "Control de calidad, tiempos y seguridad en obra.",
      bio: "Por completar: describe su perfil, en qué proyectos participa y cómo acompaña al cliente.",
      focus: ["Supervisión de obra", "Cronogramas", "Seguridad industrial"],
      education: "Por completar",
      experience: "Por completar",
      email: "",
      phone: "",
    },
  ],

  /* ---------------------------------------------------------
     TESTIMONIOS
     ⚠ Textos de EJEMPLO. Reemplázalos por testimonios reales
       (con autorización del cliente) antes de publicar.
     --------------------------------------------------------- */
  testimonials: [
    { quote: "Nos explicaron cada paso con palabras claras. Nunca sentimos que estábamos solos en el proceso.", name: "Cliente residencial", role: "Construcción de vivienda · Barranquilla" },
    { quote: "Cumplieron lo acordado en tiempo y presupuesto. Las visitas de obra y los reportes nos dieron mucha tranquilidad.", name: "Empresa cliente", role: "Obra civil · Atlántico" },
    { quote: "El diseño quedó exactamente como lo imaginábamos, y al construir con ellos los planos fueron un obsequio.", name: "Familia cliente", role: "Diseño y construcción" },
    { quote: "La remodelación cambió por completo nuestra casa. Se nota el cuidado en los detalles y en los acabados.", name: "Cliente remodelación", role: "Remodelación integral" },
  ],

  /* ---------------------------------------------------------
     PREGUNTAS FRECUENTES
     --------------------------------------------------------- */
  faq: [
    { q: "¿La asesoría inicial tiene algún costo?",
      a: "No. La primera asesoría es sin costo: escuchamos tu idea, revisamos el lote o el espacio y te orientamos sobre los siguientes pasos, sin compromiso." },
    { q: "Si construyo o remodelo con ustedes, ¿tengo que pagar el diseño?",
      a: "No. Si la construcción o remodelación se realiza con nosotros, el diseño es un obsequio de la empresa." },
    { q: "¿Qué servicios ofrecen?",
      a: "Arquitectura (diseño y construcción), obras civiles, remodelaciones, mobiliario arquitectónico y asesoría técnica. También elaboramos planos arquitectónicos, eléctricos, hidrosanitarios, hidráulicos y estructurales." },
    { q: "¿Trabajan con empresas o solo con personas naturales?",
      a: "Con ambos. Atendemos a personas naturales y a entidades públicas o privadas. En el cotizador puedes indicar si cotizas como empresa o como persona natural." },
    { q: "¿Cuánto tiempo tarda una obra?",
      a: "Depende del alcance, el tamaño y el estado del lote. El cronograma se define y se acuerda contigo desde el inicio, y te mantenemos informado de cada avance." },
    { q: "¿Cómo me mantienen al tanto del avance?",
      a: "Te hacemos parte activa del proyecto: revisamos contigo las decisiones importantes y compartimos el avance de obra en cada etapa." },
  ],
};
