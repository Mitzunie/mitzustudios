export const es = {
  nav: {
    blog: 'Blog',
    hero: 'Inicio',
    about: 'Sobre Mí',
    services: 'Servicios',
    projects: 'Proyectos',
    contact: 'Contacto',
    admin: 'Panel Admin',
    login: 'Iniciar Sesión',
    logout: 'Cerrar Sesión',
  },
  hero: {
    title: 'De tu idea a',
    titleHighlight: 'tu próxima web',
    subtitle:
      'Desarrollo aplicaciones web profesionales para negocios que buscan crecer. Landing pages, tiendas online o plataformas a medida — todo con tecnología moderna y bien hecho.',
    cta: 'Cotiza tu Proyecto',
    secondaryCta: 'Ver Proyectos',
  },
  about: {
    title: 'Sobre Mí',
    content:
      'Soy estudiante de Ingeniería en Desarrollo de Software y desarrollo proyectos web con Next.js, React y Node.js. Me interesa transformar ideas en productos funcionales, rápidos y con diseño cuidado mientras sigo creciendo como profesional.',
  },
  msProducts: {
    title: 'Descubre el universo MS',
    subtitle: 'Un parque para explorar. Más razones para volver a tu comercio favorito.',
    experience: {
      description:
        'Entra al juego y recorre un parque donde nuestros socios y proyectos son parte de la aventura. Descubre el universo de MitzuStudios mientras exploras.',
      cta: 'Explorar MS Experience',
    },
    rewards: {
      description:
        'Haz que tus clientes vuelvan. Ayudamos a comercios en Chile a ofrecer programas de recompensas con puntos o sellos, para que cada visita cuente.',
      cta: 'Conocer MS Rewards',
    },
  },
  services: {
    title: 'Servicios',
    subtitle: 'Lo que puedo hacer por ti y tu negocio',
    items: [
      {
        title: 'Landing Pages',
        description:
          'Páginas profesionales de una sola página, diseñadas para causar una buena impresión y convertir visitantes en clientes. Ideal para presentar tu negocio o lanzar un producto.',
      },
      {
        title: 'Tiendas E‑commerce',
        description:
          'Tu tienda online lista para vender. Con carrito de compras, pasarela de pago y un panel para que administres productos y pedidos sin complicaciones.',
      },
      {
        title: 'Aplicaciones Web',
        description:
          'Plataformas web interactivas con todo lo que tu negocio necesita: panel de administración, gestión de usuarios y funciones hechas a tu medida.',
      },
      {
        title: 'APIs y Backend',
        description:
          'APIs robustas y escalables para conectar tus aplicaciones con bases de datos y servicios externos. Tu lógica de negocio funcionando como debe.',
      },
      {
        title: 'Rediseño Web',
        description:
          'Tu sitio actual merece una segunda oportunidad. Lo renovamos con diseño moderno, mejor rendimiento y una experiencia impecable en cualquier dispositivo.',
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    subtitle: 'Algunos de los proyectos en los que he trabajado',
    viewMore: 'Ver detalle',
    viewProject: 'Ver Proyecto',
    noProjects: 'No hay proyectos publicados todavía.',
    noImage: 'Sin imagen',
    backToProjects: 'Volver a proyectos',
    viewAll: 'Ver todos los proyectos',
    page: {
      title: 'Todos los Proyectos',
      description: 'Explora todos los proyectos en los que he trabajado',
      previous: 'Anterior',
      next: 'Siguiente',
      page: 'Página',
      of: 'de',
    },
  },
  blog: {
    title: 'Blog',
    subtitle: 'Artículos sobre desarrollo web, tecnología y proyectos',
    noPosts: 'No hay artículos publicados todavía.',
    readMore: 'Leer más',
    backToBlog: 'Volver al blog',
    viewAll: 'Ver todos los artículos',
    by: 'por',
    publishedOn: 'Publicado el',
  },
  contact: {
    title: 'Contáctame',
    subtitle:
      'Cuéntame sobre tu proyecto y te enviaré una cotización personalizada en menos de 48 horas.',
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'tu@email.com',
      phone: 'Teléfono',
      phonePlaceholder: '+56 9 1234 5678',
      projectType: 'Tipo de Proyecto',
      projectTypePlaceholder: 'Selecciona un tipo',
      otherType: 'Describe tu tipo de proyecto',
      otherTypePlaceholder: 'Escribe el tipo de proyecto...',
      description: 'Descripción del Proyecto',
      descriptionPlaceholder: 'Cuéntame sobre tu proyecto, objetivos y requerimientos...',
      submit: 'Enviar Solicitud',
      submitting: 'Enviando...',
      success:
        '¡Solicitud enviada con éxito! Recibirás una cotización por WhatsApp o email en los próximos días.',
      error: 'Ocurrió un error al enviar la solicitud. Intenta nuevamente.',
      quoteMessage: 'Recibirás una cotización por WhatsApp o email en los próximos días.',
    },
    projectTypes: {
      landing: 'Landing Page',
      ecommerce: 'Tienda / E-commerce',
      webapp: 'Web App / Aplicación Web',
      api: 'API / Backend',
      redesign: 'Rediseño / Mantenimiento',
      other: 'Otro',
    },
    errors: {
      nameRequired: 'El nombre es requerido',
      emailInvalid: 'Email inválido',
      phoneInvalid: 'Teléfono inválido',
      projectTypeRequired: 'Selecciona un tipo de proyecto',
      otherTypeRequired: 'Describe el tipo de proyecto',
      descriptionMin: 'Describe tu proyecto (mín. 10 caracteres)',
      descriptionMax: 'Máximo 2000 caracteres',
    },
  },
  admin: {
    sidebar: {
      dashboard: 'Dashboard',
      requests: 'Solicitudes',
      projects: 'Proyectos',
      blog: 'Blog',
      pos: 'POS / Cotizaciones',
    },
    login: {
      title: 'Iniciar Sesión',
      email: 'Email',
      emailPlaceholder: 'admin@email.com',
      password: 'Contraseña',
      passwordPlaceholder: 'Tu contraseña',
      submit: 'Ingresar',
      submitting: 'Ingresando...',
      error: 'Credenciales inválidas',
      noAccess: 'No tienes acceso al panel de administración',
    },
    requests: {
      title: 'Solicitudes de Contacto',
      newRequest: 'Nueva Solicitud',
      noRequests: 'No hay solicitudes.',
      filters: {
        all: 'Todas',
        unread: 'No Leídas',
        read: 'Leídas',
        answered: 'Respondidas',
      },
      table: {
        client: 'Cliente',
        email: 'Email',
        phone: 'Teléfono',
        projectType: 'Tipo',
        status: 'Estado',
        date: 'Fecha',
        actions: 'Acciones',
      },
      status: {
        unread: 'No Leída',
        read: 'Leída',
        answered: 'Respondida',
      },
      markAsRead: 'Marcar como Leída',
      markAsUnread: 'Marcar como No Leída',
      deleteConfirm: '¿Eliminar esta solicitud?',
      deleteDescription:
        'Esta acción no se puede deshacer. La solicitud y todas sus respuestas se eliminarán permanentemente.',
      detail: {
        title: 'Detalle de Solicitud',
        clientInfo: 'Información del Cliente',
        projectInfo: 'Información del Proyecto',
        responses: 'Respuestas',
        noResponses: 'Aún no hay respuestas.',
        respond: 'Responder',
        responsePlaceholder: 'Escribe tu respuesta...',
        channel: 'Canal de envío',
        whatsapp: 'WhatsApp',
        email: 'Email',
        sendResponse: 'Enviar Respuesta',
        responseSent: 'Respuesta enviada correctamente',
        responseError: 'Error al enviar la respuesta',
        waLinkOpened: 'WhatsApp abierto en una nueva ventana',
      },
    },
    projects: {
      title: 'Proyectos',
      newProject: 'Nuevo Proyecto',
      editProject: 'Editar Proyecto',
      noProjects: 'No hay proyectos.',
      filters: {
        all: 'Todos',
        published: 'Publicados',
        hidden: 'Ocultos',
        draft: 'Borradores',
      },
      table: {
        title: 'Título',
        status: 'Estado',
        technologies: 'Tecnologías',
        date: 'Fecha',
        actions: 'Acciones',
      },
      status: {
        published: 'Publicado',
        hidden: 'Oculto',
        draft: 'Borrador',
      },
      form: {
        title: 'Título del Proyecto',
        titlePlaceholder: 'Nombre del proyecto',
        description: 'Descripción',
        descriptionPlaceholder: 'Describe el proyecto...',
        content: 'Contenido Detallado',
        contentPlaceholder: 'Escribe una descripción detallada del proyecto en markdown...',
        technologies: 'Tecnologías',
        technologyName: 'Nombre',
        technologyIcon: 'Icono',
        technologyUrl: 'URL (web, GitHub...)',
        addTechnology: 'Agregar Tecnología',
        removeTechnology: 'Eliminar',
        image: 'Imagen del Proyecto',
        imagePlaceholder: 'Selecciona una imagen...',
        currentImage: 'Imagen actual',
        removeImage: 'Eliminar imagen',
        status: 'Estado',
        create: 'Crear Proyecto',
        update: 'Actualizar Proyecto',
        creating: 'Creando...',
        updating: 'Actualizando...',
        success: 'Proyecto guardado exitosamente',
        error: 'Error al guardar el proyecto',
        deleteConfirm: '¿Eliminar este proyecto?',
        deleteDescription:
          'Esta acción no se puede deshacer. El proyecto se eliminará permanentemente.',
        delete: 'Eliminar',
        cancel: 'Cancelar',
      },
    },
    blog: {
      title: 'Blog',
      newPost: 'Nuevo Artículo',
      editPost: 'Editar Artículo',
      noPosts: 'No hay artículos.',
      filters: {
        all: 'Todos',
        published: 'Publicados',
        draft: 'Borradores',
      },
      table: {
        title: 'Título',
        author: 'Autor',
        status: 'Estado',
        date: 'Fecha',
        actions: 'Acciones',
      },
      status: {
        published: 'Publicado',
        draft: 'Borrador',
      },
      form: {
        title: 'Título del Artículo',
        titlePlaceholder: 'Título del artículo',
        excerpt: 'Extracto',
        excerptPlaceholder: 'Breve descripción para la vista previa...',
        content: 'Contenido',
        contentPlaceholder: 'Escribe tu artículo en markdown...',
        image: 'Imagen de Portada',
        imagePlaceholder: 'Selecciona una imagen...',
        currentImage: 'Imagen actual',
        removeImage: 'Eliminar imagen',
        published: 'Publicado',
        create: 'Publicar Artículo',
        update: 'Actualizar Artículo',
        creating: 'Publicando...',
        updating: 'Actualizando...',
        success: 'Artículo guardado exitosamente',
        error: 'Error al guardar el artículo',
        deleteConfirm: '¿Eliminar este artículo?',
        deleteDescription:
          'Esta acción no se puede deshacer. El artículo se eliminará permanentemente.',
        delete: 'Eliminar',
        cancel: 'Cancelar',
      },
    },
    dashboard: {
      title: 'Dashboard',
      welcome: 'Bienvenido al Panel de Administración',
      stats: {
        totalRequests: 'Total Solicitudes',
        unreadRequests: 'No Leídas',
        totalProjects: 'Total Proyectos',
        publishedProjects: 'Publicados',
      },
    },
    quotes: {
      title: 'Cotizaciones',
      newQuote: 'Nueva Cotización',
      editQuote: 'Editar Cotización',
      noQuotes: 'No hay cotizaciones.',
      search: 'Buscar por ID, cliente, email o concepto...',
      clientName: 'Cliente',
      clientEmail: 'Email del Cliente',
      selectClient: 'Seleccionar Cliente',
      existingClient: 'Cliente existente (de solicitudes)',
      newClient: 'Nuevo cliente',
      selectPlaceholder: 'Selecciona un cliente...',
      concept: 'Concepto',
      totalAmount: 'Monto Total',
      status: 'Estado',
      date: 'Fecha',
      actions: 'Acciones',
      splits: 'Reparto',
      collaborator: 'Colaborador',
      percentage: 'Porcentaje',
      amount: 'Monto',
      addSplit: 'Agregar Colaborador',
      removeSplit: 'Eliminar',
      totalAllocated: 'Asignado',
      remaining: 'Restante',
      mustTotal100: 'Los porcentajes deben sumar 100%',
      statuses: {
        PENDING: 'Pendiente',
        APPROVED: 'Aprobada',
        PAID: 'Pagada - Pendiente de desarrollo',
        IN_PROGRESS: 'En Desarrollo',
        COMPLETED: 'Finalizada - Completada',
        CANCELLED: 'Cancelada',
      },
      form: {
        create: 'Crear Cotización',
        update: 'Actualizar Cotización',
        creating: 'Creando...',
        updating: 'Actualizando...',
        success: 'Cotización guardada exitosamente',
        emailSent: 'Correo enviado al cliente',
        emailError: 'Error al enviar el correo',
        error: 'Error al guardar la cotización',
        deleteConfirm: '¿Eliminar esta cotización?',
        deleteDescription:
          'Esta acción no se puede deshacer. La cotización se eliminará permanentemente.',
        completeConfirm: '¿Seguro que quieres marcarla como finalizada?',
        completeDescription:
          'Esta acción no se puede deshacer y no podrás actualizar la cotización nuevamente.',
        paidEmailSent: 'Comprobante enviado al cliente',
      },
    },
    common: {
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      back: 'Volver',
    },
  },
  theme: {
    light: 'Claro',
    dark: 'Oscuro',
  },
  language: {
    es: 'Español',
    en: 'English',
  },
  nfc: {
    name: 'Vicente Valdés',
    role: 'CEO & Fundador',
    tagline: 'Desarrollo web profesional. De tu idea a tu próxima web.',
    servicesTitle: 'Servicios',
    projectsTitle: 'Proyectos',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    website: 'Ir a la Web',
    quote: 'Solicitar Cotización',
    contactEmail: 'Email',
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} MitzuStudios. Todos los derechos reservados.`,
    description: 'Desarrollo web profesional. De tu idea a tu próxima web.',
    rights: 'Todos los derechos reservados.',
    partners: 'Socios',
  },
  mundos: {
    nav: {
      allServices: 'Todos los servicios',
      more: 'Más de',
      vuelpunto: 'Fidelización para comercios',
      experience: 'Un parque para explorar',
    },
    skip: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Menú',
    mainNav: 'Principal',
    changeTheme: 'Cambiar entre modo claro y oscuro',
    quote: 'Cotiza',
    quoteLong: 'Cotiza tu proyecto',
    home: {
      label: 'Los tres mundos de MitzuStudios',
      title: 'De tu idea a tu próxima web',
      intro:
        'Hago landing pages, tiendas y plataformas a medida. Y también construyo mis propios productos: entra a conocerlos.',
      vuelpunto: 'Sellos y puntos para que tus clientes vuelvan. Hecho para comercios de Chile.',
      vuelpuntoCta: 'Conocer VuelPunto',
      store: 'Gratis en Microsoft Store',
      launcherCta: 'Descargar para Windows',
      see: 'Ver',
      taglines: ['El estudio', 'Fidelización para comercios', 'Launcher de Minecraft'],
      launcher: 'Tus instancias, tus mods y tu aspecto de Minecraft en un solo launcher.',
      launcherNote:
        'Producto no oficial de Minecraft. No está aprobado por Mojang ni Microsoft, ni asociado a ellos.',
      servicesTitle: 'Lo que aprendo en mis productos lo uso en el tuyo',
      servicesShort: [
        'Una sola página para presentar tu negocio o lanzar un producto.',
        'Carrito, pasarela de pago y panel de pedidos.',
        'Paneles, usuarios y funciones a tu medida.',
        'Tus sistemas conectados entre sí.',
        'Tu sitio actual, más rápido y bien en el celular.',
      ],
      peekTitle: 'Así es MZ Launcher',
      peekText:
        'Biblioteca, instancias por carpeta y un botón para jugar. Ya puedes descargarlo gratis para Windows.',
      peekAlt: 'Biblioteca de instancias de MZ Launcher',
      others: 'Otros proyectos',
      experience: 'Un parque que se recorre jugando, con los proyectos y socios del estudio.',
    },
    services: {
      title: 'Todo lo que puedo hacer por ti y tu negocio',
      see: 'Ver',
      quoteThis: 'Cotizar este servicio',
      which: '¿Cuál te sirve?',
      quoting: 'Vas a cotizar:',
      quotingNote: 'Si es otro, cámbialo en el formulario. Te respondo en menos de 48 horas.',
    },
    projects: {
      site: 'Ir a',
      next: 'Otro proyecto',
      techs: 'Tecnologías',
      pages: 'Páginas de proyectos',
      shot: 'Captura de',
    },
    blog: { next: 'Sigue leyendo', language: 'Idioma de los artículos' },
    about: {
      title: 'Hola, soy Mitzunie',
      first:
        'Soy estudiante de Ingeniería en Desarrollo de Software y estoy construyendo mi experiencia mediante proyectos web funcionales, rápidos y con diseño cuidado.',
      second:
        'MitzuStudios nace como un espacio para aprender, crear y ayudar a convertir ideas en productos digitales.',
      tech: 'Tecnologías con las que trabajo',
      partners: 'Socios del estudio',
      zeew: 'Plataforma educativa donde aprendes desarrollo construyendo proyectos reales desde la primera clase.',
      kamerrezz:
        'Desarrollador full-stack y fundador de Zeew Space. Enseña lo que aprende mientras lo construye.',
      mextyra:
        'Infraestructura y desarrollo de software a medida para empresas, con Mextyra Cloud y Mextyra Studio.',
    },
    contact: {
      title: '¿Y el tuyo?',
      formTitle: 'Cuéntame tu idea',
      formText: 'No necesitas tenerlo todo claro: con lo básico puedo empezar a orientarte.',
      kind: '¿Qué quieres hacer?',
      kinds: {
        landing: 'Landing page',
        ecommerce: 'Tienda online',
        webapp: 'Aplicación web',
        api: 'API o backend',
        redesign: 'Rediseño',
        other: 'Otra cosa',
      },
      examples: {
        landing:
          'Ej.: tengo una cafetería y quiero una página con el menú, fotos, la ubicación y un botón de WhatsApp.',
        ecommerce:
          'Ej.: vendo ropa por Instagram y quiero una tienda con unos 40 productos, pago en línea y despacho.',
        webapp:
          'Ej.: agendamos las horas en una planilla y quiero un sistema para reservas, clientes y pagos.',
        api: 'Ej.: necesito que mi tienda y mi sistema de inventario compartan el stock.',
        redesign:
          'Ej.: mi sitio es antiguo y se ve mal en el celular. Es www.miempresa.cl y quiero renovarlo.',
        other: 'Ej.: tengo una idea y no sé bien por dónde empezar.',
      },
      nextTitle: 'Qué pasa después',
      next: [
        { title: 'Leo tu mensaje', text: 'Si me falta algún dato, te lo pregunto.' },
        {
          title: 'Te mando la cotización',
          text: 'En menos de 48 horas, con alcance, tiempos y costo.',
        },
        { title: 'Tú decides', text: 'Es sin compromiso. Si seguimos, vas viendo los avances.' },
      ],
      direct: '¿Prefieres escribirme directo?',
      emailLabel: 'Correo',
      successTitle: '¡Listo, me llegó tu mensaje!',
      successText: 'Te respondo en menos de 48 horas, por correo o por WhatsApp.',
      intro: 'Cuéntame qué necesitas y te mando una cotización en menos de 48 horas.',
      phone: 'Teléfono (opcional)',
      phoneHint: 'Solo si prefieres que te responda por WhatsApp.',
      need: 'Qué necesitas',
      needHint: 'No incluyas claves ni datos de tus clientes.',
      privacy:
        'Uso estos datos solo para responderte y cotizar. Puedes pedir verlos o borrarlos cuando quieras en',
      privacyLink: 'Tus datos',
      captcha: 'Completa la verificación de seguridad.',
      tooMany: 'Demasiadas solicitudes. Intenta de nuevo en un minuto.',
      again: 'Enviar otra solicitud',
    },
    footer: {
      tagline: 'MitzuStudios. De tu idea a tu próxima web.',
      products: 'Productos',
      studio: 'Estudio',
      made: 'Hecho en Chile.',
      legal: 'Legal',
      policy: 'Política de datos',
      myData: 'Pedir mis datos',
      cookies: 'Cambiar cookies',
      email: 'Correo',
      note: 'MZ Launcher no es un producto oficial de Minecraft. No está aprobado por Mojang ni Microsoft, ni asociado a ellos.',
    },
    cookies: {
      notice: 'Aviso de cookies',
      title: '¿Me dejas medir tu visita?',
      text: 'Uso Google Analytics para saber qué páginas se leen y Vercel para medir cuánto demoran. No se carga nada hasta que aceptes, y la web funciona igual si dices que no.',
      reject: 'Rechazar',
      accept: 'Aceptar',
      choose: 'Elegir una por una',
      pageTitle: 'Tú decides qué se mide',
      pageText: 'Puedes cambiar esto cuando quieras desde el pie de página.',
      needed: 'Necesarias',
      neededText:
        'Seguridad del formulario (Cloudflare Turnstile), sesión, idioma, modo claro u oscuro y esta misma elección. Sin ellas la web no funciona.',
      always: 'Siempre',
      stats: 'Estadísticas',
      statsText:
        'Google Analytics y Tag Manager: qué páginas se ven y desde qué tipo de equipo. Google puede recibir estos datos fuera de Chile.',
      speed: 'Rendimiento',
      speedText: 'Vercel Speed Insights: cuánto demora en cargar cada página.',
      rejectAll: 'Rechazar todo',
      acceptAll: 'Aceptar todo',
      save: 'Guardar mi elección',
      saved: 'Listo: guardé tu elección.',
    },
  },
  pages: {
    about: {
      title: 'Sobre Mí',
      subtitle: 'Conoce más sobre mi trayectoria y mi forma de trabajar',
      intro:
        'Soy estudiante de Ingeniería en Desarrollo de Software y estoy construyendo mi experiencia mediante proyectos web funcionales, rápidos y con diseño cuidado. MitzuStudios nace como un espacio para aprender, crear y ayudar a convertir ideas en productos digitales.',
      focus: {
        title: 'Mi Enfoque',
        items: [
          'Código limpio y mantenible como base de cada proyecto',
          'Rendimiento y accesibilidad como prioridad, no después',
          'Comunicación constante contigo, sin vueltas',
          'Tecnología moderna que escala cuando tu negocio crece',
        ],
      },
      tech: {
        title: 'Tecnologías',
        items: [
          'Next.js / React',
          'Node.js / Express',
          'PostgreSQL / Prisma',
          'TypeScript',
          'Tailwind CSS',
          'Docker',
        ],
      },
      cta: 'Cotiza tu Proyecto',
    },
    services: {
      title: 'Servicios',
      subtitle: 'Todo lo que puedo hacer por ti y tu negocio',
      intro:
        'Cada proyecto lo abordo con el mismo objetivo: que funcione bien, se vea bien y le aporte valor real a tu negocio.',
      process: {
        title: 'Cómo Trabajo',
        steps: [
          {
            title: '1. Conversación',
            description: 'Hablamos sobre tu idea, objetivos y lo que necesitas. Sin compromiso.',
          },
          {
            title: '2. Propuesta',
            description: 'Te envío una cotización clara con alcance, tiempos y costo.',
          },
          {
            title: '3. Desarrollo',
            description: 'Construyo tu proyecto con entregas periódicas para que veas el avance.',
          },
          {
            title: '4. Entrega',
            description: 'Te entrego todo funcionando, con soporte post-lanzamiento incluido.',
          },
        ],
      },
      cta: 'Cotiza tu Proyecto',
    },
    zeew: {
      title: 'Zeew Space',
      subtitle: 'Aprende creando proyectos reales',
      description:
        'Zeew Space es una plataforma educativa donde aprendes desarrollo construyendo proyectos reales desde la primera clase. Cursos prácticos de JavaScript, TypeScript, React, Lua, Python y más, con una comunidad activa que te acompaña en todo el proceso.',
      features: [
        {
          title: 'Aprende Haciendo',
          description:
            'Nada de teoría vacía. Cada curso termina con un proyecto funcional para tu portafolio.',
        },
        {
          title: 'Comunidad Activa',
          description:
            'Un espacio donde compartir avances, resolver dudas y aprender junto a otros creadores.',
        },
        {
          title: 'Cursos Curados',
          description:
            'Rutas de aprendizaje estructuradas, diseñadas desde la experiencia real del desarrollo.',
        },
        {
          title: 'Acompañamiento Humano',
          description: 'Revisión de proyectos y feedback real de personas, no de automatizaciones.',
        },
      ],
      cta: 'Visitar Zeew Space',
    },
    kamerrezz: {
      title: 'KamerrEzz',
      subtitle: 'Full-stack developer & builder-educator',
      description:
        'KamerrEzz es un desarrollador full-stack, fundador de Zeew Space y emprendedor creativo que enseña lo que aprende mientras lo construye. Creador de herramientas como TeachMode Privacy Shield y MiniObserv, comparte su proceso, proyectos y conocimiento con una comunidad que crece día a día.',
      zeewCta: 'Conoce Zeew Space — la plataforma educativa que fundó',
      features: [
        {
          title: 'Proyectos Reales',
          description:
            'Construye herramientas funcionales con usuarios reales, no ejercicios de manual.',
        },
        {
          title: 'Educación Práctica',
          description:
            'Enseña programación desde la experiencia, con un enfoque 75% autodidacta y aplicado.',
        },
        {
          title: 'Comunidad y Crecimiento',
          description:
            'Lidera una comunidad donde se aprende creando cosas reales y compartiendo el proceso.',
        },
        {
          title: 'Open Source',
          description:
            'Comparte sus herramientas y proyectos en GitHub para que otros puedan aprender y contribuir.',
        },
      ],
      cta: 'Visitar KamerrEzz',
    },
    mextyra: {
      title: 'Mextyra',
      subtitle: 'Ecosistema de desarrollo de software y aplicaciones',
      description:
        'Mextyra es un ecosistema integral para el desarrollo de aplicaciones y software, diseñado para empresas que buscan infraestructura confiable y soluciones de desarrollo a medida. Dividido en Mextyra Cloud y Mextyra Studio.',
      features: [
        {
          title: 'Mextyra Cloud',
          description:
            'Hosting empresarial para juegos y aplicaciones con infraestructura de alto rendimiento, escalable y disponible las 24/7.',
        },
        {
          title: 'Mextyra Studio',
          description:
            'Estudio de desarrollo de aplicaciones y software a medida. Desde plataformas web hasta herramientas internas para tu negocio.',
        },
        {
          title: 'Infraestructura Confiable',
          description:
            'Servidores optimizados con uptime garantizado, soporte técnico activo y arquitectura diseñada para escalar con la demanda.',
        },
        {
          title: 'Enfoque Empresarial',
          description:
            'Soluciones pensadas para negocios serios. SLA, monitoreo continuo y un equipo que entiende que el tiempo de inactividad no es opcional.',
        },
      ],
      cta: 'Visitar Mextyra',
    },
  },
  errors: {
    notFound: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o fue movida.',
      action: 'Volver al inicio',
    },
    serverError: {
      title: 'Error del servidor',
      description: 'Ocurrió un error inesperado. Por favor, intenta nuevamente más tarde.',
      action: 'Volver al inicio',
    },
    dbError: {
      title: 'Error de conexión',
      description: 'No pudimos conectar con la base de datos. Por favor, intenta nuevamente.',
      action: 'Reintentar',
    },
  },
} as const
