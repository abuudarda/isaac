import type { GalleryFilter } from './gallery-utils';
import type { ServiceOption } from './site-data';

export type Locale = 'en' | 'es';

export interface SiteTranslations {
  htmlLang: Locale;
  languageToggleLabel: string;
  header: {
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    callNow: string;
    callShort: string;
    callAriaPrefix: string;
    nav: {
      services: string;
      gallery: string;
      serviceAreas: string;
      freeInspection: string;
    };
  };
  hero: {
    trustFreeInspection: string;
    trustWarranty: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCtaPrefix: string;
    servingLine: string;
    fallbackSubtitle: string;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    cardCta: string;
    cardAriaPrefix: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  whyChooseUs: {
    sectionAriaLabel: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  gallery: {
    kicker: string;
    heading: string;
    tablistAriaLabel: string;
    filters: Record<GalleryFilter, string>;
    categories: {
      Roofing: string;
      Siding: string;
    };
    openFullscreenPrefix: string;
    closeLightboxLabel: string;
    prevLabel: string;
    nextLabel: string;
    prevShort: string;
    nextShort: string;
    projects: Record<
      string,
      {
        title: string;
        serviceType: string;
      }
    >;
  };
  serviceAreas: {
    kicker: string;
    heading: string;
    subheading: string;
    groupAriaLabel: string;
    nearbyNote: string;
  };
  inspection: {
    kicker: string;
    heading: string;
    intro: string;
    callBlockLabel: string;
    emailBlockLabel: string;
    warrantyNote: string;
    fields: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      cityLabel: string;
      cityOtherLabel: string;
      serviceLabel: string;
      detailsLabel: string;
      optionalTag: string;
      detailsPlaceholder: string;
    };
    serviceOptionLabels: Record<ServiceOption, string>;
    submitButton: string;
    privacyNote: string;
    validation: {
      nameRequired: string;
      nameTooShort: string;
      phoneRequired: string;
      phoneInvalid: string;
      cityRequired: string;
      serviceRequired: string;
      detailsTooLong: string;
    };
    confirmation: {
      heading: string;
      referencePrefix: string;
      thankYouPrefix: string;
      requestForMiddle: string;
      inCityMiddle: string;
      reachOutMiddle: string;
      confirmSuffix: string;
      projectNotesLabel: string;
      fallbackPrompt: string;
      callButtonPrefix: string;
      emailButtonLabel: string;
      emailButtonAriaPrefix: string;
      submitAnotherButton: string;
      mailtoSubjectPrefix: string;
      mailtoGreeting: string;
      mailtoIntro: string;
      mailtoNameLabel: string;
      mailtoPhoneLabel: string;
      mailtoCityLabel: string;
      mailtoServiceLabel: string;
      mailtoReferenceLabel: string;
      mailtoDetailsLabel: string;
      mailtoClosing: string;
    };
  };
  footer: {
    tagline: string;
    warrantyNote: string;
    navigationHeading: string;
    contactHeading: string;
    rightsReserved: string;
  };
  mobileStickyBar: {
    callNow: string;
    freeInspection: string;
    callAriaPrefix: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteTranslations> = {
  en: {
    htmlLang: 'en',
    languageToggleLabel: 'Select language',
    header: {
      navAriaLabel: 'Primary Navigation',
      mobileNavAriaLabel: 'Mobile Navigation',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      callNow: 'Call Now',
      callShort: 'Call',
      callAriaPrefix: 'Call',
      nav: {
        services: 'Services',
        gallery: 'Gallery',
        serviceAreas: 'Service Areas',
        freeInspection: 'Free Inspection',
      },
    },
    hero: {
      trustFreeInspection: 'Free Inspection',
      trustWarranty: '5-Year Warranty',
      headline: 'Reliable Roofing & Siding Built for Metro Detroit.',
      subheadline:
        'Complete roof replacements, weather-ready new shingles, and clean exterior siding installed by a local crew—every project backed by our 5-year workmanship warranty.',
      primaryCta: 'Get a Free Inspection',
      secondaryCtaPrefix: 'Call',
      servingLine:
        'Serving Detroit, Dearborn, Livonia, Warren & surrounding communities.',
      fallbackSubtitle:
        'Complete Roof Replacement & Exterior Siding — Metro Detroit',
    },
    services: {
      kicker: 'Our Services',
      heading: 'Focused exterior work done right the first time.',
      subheading:
        'Straightforward roofing and siding solutions built to protect Metro Detroit homes through harsh winters and summer storms.',
      cardCta: 'Request Free Inspection',
      cardAriaPrefix: 'Request free inspection for',
      items: {
        'complete-roof-replacement': {
          title: 'Complete Roof Replacement',
          description:
            'Full tear-off, deck inspection, and complete roof replacement built for long-term structural protection.',
        },
        'new-shingle-installation': {
          title: 'New Shingle Installation',
          description:
            'Durable, weather-ready architectural shingles engineered to handle Michigan wind, snow, and freeze-thaw cycles.',
        },
        'siding-services': {
          title: 'Siding Installation & Repair',
          description:
            'Clean exterior protection, crisp trim work, and lasting curb appeal tailored to Metro Detroit homes.',
        },
      },
    },
    whyChooseUs: {
      sectionAriaLabel: 'Why Choose Innovation Builder Construction',
      items: {
        'free-inspections': {
          title: 'Free No-Obligation Inspections',
          description:
            'Honest roof and siding evaluations with clear, upfront written estimates and zero sales pressure.',
        },
        'five-year-warranty': {
          title: '5-Year Workmanship Warranty',
          description:
            'Written 5-year workmanship coverage on every replacement and siding installation we complete.',
        },
        'local-metro-detroit': {
          title: 'Local Metro Detroit Crew',
          description:
            'Dedicated local installers who know Michigan building codes, drainage, and four-season durability.',
        },
      },
    },
    gallery: {
      kicker: 'Recent Work',
      heading: 'Roofing & siding completed across Metro Detroit.',
      tablistAriaLabel: 'Filter project photos by service category',
      filters: {
        All: 'All',
        Roofing: 'Roofing',
        Siding: 'Siding',
      },
      categories: {
        Roofing: 'Roofing',
        Siding: 'Siding',
      },
      openFullscreenPrefix: 'Open full-screen view:',
      closeLightboxLabel: 'Close full-screen photo viewer',
      prevLabel: 'Previous project photo',
      nextLabel: 'Next project photo',
      prevShort: 'Prev',
      nextShort: 'Next',
      projects: {
        'dearborn-shingles': {
          title: 'Shingle Replacement',
          serviceType: 'New Shingle Installation',
        },
        'livonia-roof-replacement': {
          title: 'Full Roof Tear-Off',
          serviceType: 'Complete Roof Replacement',
        },
        'taylor-siding-install': {
          title: 'Vinyl Siding & Trim',
          serviceType: 'Siding Installation & Repair',
        },
        'southfield-roof-detail': {
          title: 'Shingles & Flashing',
          serviceType: 'New Shingle Installation',
        },
        'warren-exterior-siding': {
          title: 'Siding & Exterior Update',
          serviceType: 'Siding Installation & Repair',
        },
        'detroit-full-roof': {
          title: 'Complete Roof Refresh',
          serviceType: 'Complete Roof Replacement',
        },
      },
    },
    serviceAreas: {
      kicker: 'Service Areas',
      heading: 'Proudly serving homeowners across Metro Detroit.',
      subheading:
        'Select your city to pre-fill your free inspection request, or call us directly if you live in a nearby Metro Detroit neighborhood.',
      groupAriaLabel: 'Metro Detroit Service Area Cities',
      nearbyNote:
        'Outside these cities? We frequently take projects in nearby Metro Detroit areas—give us a quick call to check availability.',
    },
    inspection: {
      kicker: 'Free Inspection',
      heading: 'Schedule your free roof or siding inspection.',
      intro:
        'Call us directly for the fastest response, or send your details and our Metro Detroit team will follow up promptly with a free, no-obligation estimate.',
      callBlockLabel: 'Call or Text Directly',
      emailBlockLabel: 'Email Our Team',
      warrantyNote:
        'Free on-site inspection with clear pricing—every installation is backed by our 5-year workmanship warranty.',
      fields: {
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'Your full name',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '(313) 555-0192',
        cityLabel: 'City',
        cityOtherLabel: 'Other',
        serviceLabel: 'Service Needed',
        detailsLabel: 'Brief Details',
        optionalTag: '(Optional)',
        detailsPlaceholder:
          'Tell us about your roof or siding (age, storm damage, missing shingles, preferred callback time)...',
      },
      serviceOptionLabels: {
        'Complete Roof Replacement': 'Complete Roof Replacement',
        'New Shingles': 'New Shingles',
        Siding: 'Siding',
        'Free Inspection': 'Free Inspection',
      },
      submitButton: 'Request Free Inspection',
      privacyNote:
        'No obligation. We respect your privacy and never share your contact info.',
      validation: {
        nameRequired: 'Please enter your full name.',
        nameTooShort: 'Name must be at least 2 characters.',
        phoneRequired: 'Please enter a valid 10-digit phone number.',
        phoneInvalid: 'Enter a 10-digit phone number (e.g., (313) 555-0192).',
        cityRequired: 'Please select your city.',
        serviceRequired: 'Please choose the service you need.',
        detailsTooLong: 'Please keep project details under 1,000 characters.',
      },
      confirmation: {
        heading: 'Free Inspection Request Received',
        referencePrefix: 'Reference #',
        thankYouPrefix: 'Thank you,',
        requestForMiddle: 'We have your request for',
        inCityMiddle: 'in',
        reachOutMiddle: 'and will reach out at',
        confirmSuffix: 'to confirm your inspection time.',
        projectNotesLabel: 'Project Notes:',
        fallbackPrompt:
          'Want faster confirmation? Send this pre-filled request straight to our inbox or call us directly now.',
        callButtonPrefix: 'Call',
        emailButtonLabel: 'Open Pre-Filled Email',
        emailButtonAriaPrefix: 'Open pre-filled email to',
        submitAnotherButton: 'Submit Another Request',
        mailtoSubjectPrefix: 'Free Inspection Request',
        mailtoGreeting: 'Hello Innovation Builder Construction,',
        mailtoIntro:
          'I would like to schedule a free inspection. Here are my details:',
        mailtoNameLabel: 'Name',
        mailtoPhoneLabel: 'Phone',
        mailtoCityLabel: 'City',
        mailtoServiceLabel: 'Service Needed',
        mailtoReferenceLabel: 'Reference ID',
        mailtoDetailsLabel: 'Project Details',
        mailtoClosing: 'Thank you!',
      },
    },
    footer: {
      tagline:
        'Roofing and siding specialists serving homeowners across Metro Detroit.',
      warrantyNote:
        'Every complete roof replacement, shingle installation, and siding project is backed by our 5-year workmanship warranty.',
      navigationHeading: 'Navigation',
      contactHeading: 'Contact',
      rightsReserved: 'All rights reserved.',
    },
    mobileStickyBar: {
      callNow: 'Call Now',
      freeInspection: 'Free Inspection',
      callAriaPrefix: 'Call',
    },
  },

  es: {
    htmlLang: 'es',
    languageToggleLabel: 'Seleccionar idioma',
    header: {
      navAriaLabel: 'Navegación principal',
      mobileNavAriaLabel: 'Navegación móvil',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      callNow: 'Llamar Ahora',
      callShort: 'Llamar',
      callAriaPrefix: 'Llamar a',
      nav: {
        services: 'Servicios',
        gallery: 'Galería',
        serviceAreas: 'Áreas de Servicio',
        freeInspection: 'Inspección Gratis',
      },
    },
    hero: {
      trustFreeInspection: 'Inspección Gratis',
      trustWarranty: 'Garantía de 5 Años',
      headline: 'Techos y Revestimiento Confiables en Metro Detroit.',
      subheadline:
        'Reemplazos completos de techo, tejas nuevas resistentes al clima y siding exterior instalados por un equipo local—cada proyecto respaldado por nuestra garantía de 5 años en mano de obra.',
      primaryCta: 'Solicitar Inspección Gratis',
      secondaryCtaPrefix: 'Llamar al',
      servingLine:
        'Sirviendo a Detroit, Dearborn, Livonia, Warren y comunidades cercanas.',
      fallbackSubtitle:
        'Reemplazo Completo de Techo y Siding Exterior — Metro Detroit',
    },
    services: {
      kicker: 'Nuestros Servicios',
      heading: 'Trabajo exterior bien hecho desde la primera vez.',
      subheading:
        'Soluciones claras de techos y siding diseñadas para proteger hogares en Metro Detroit frente a inviernos severos y tormentas de verano.',
      cardCta: 'Solicitar Inspección Gratis',
      cardAriaPrefix: 'Solicitar inspección gratis para',
      items: {
        'complete-roof-replacement': {
          title: 'Reemplazo Completo de Techo',
          description:
            'Retiro total del techo anterior, inspección de estructura y reemplazo completo para una protección duradera.',
        },
        'new-shingle-installation': {
          title: 'Instalación de Tejas Nuevas',
          description:
            'Tejas arquitectónicas resistentes y listas para el clima, fabricadas para soportar viento, nieve y frío de Michigan.',
        },
        'siding-services': {
          title: 'Instalación y Reparación de Siding',
          description:
            'Protección exterior limpia, terminaciones precisas y una fachada renovada para hogares en Metro Detroit.',
        },
      },
    },
    whyChooseUs: {
      sectionAriaLabel: 'Por qué elegir a Innovation Builder Construction',
      items: {
        'free-inspections': {
          title: 'Inspecciones Gratis Sin Compromiso',
          description:
            'Evaluaciones honestas de techo y siding con presupuestos claros por escrito y sin presión de venta.',
        },
        'five-year-warranty': {
          title: 'Garantía de 5 Años en Mano de Obra',
          description:
            'Garantía por escrito de 5 años en mano de obra en cada reemplazo de techo e instalación de siding.',
        },
        'local-metro-detroit': {
          title: 'Equipo Local de Metro Detroit',
          description:
            'Instaladores locales con experiencia que conocen los códigos de Michigan, el drenaje y la durabilidad todo el año.',
        },
      },
    },
    gallery: {
      kicker: 'Trabajos Recientes',
      heading: 'Proyectos de techos y siding en Metro Detroit.',
      tablistAriaLabel: 'Filtrar fotos de proyectos por categoría de servicio',
      filters: {
        All: 'Todos',
        Roofing: 'Techos',
        Siding: 'Siding',
      },
      categories: {
        Roofing: 'Techos',
        Siding: 'Siding',
      },
      openFullscreenPrefix: 'Ver en pantalla completa:',
      closeLightboxLabel: 'Cerrar visor de fotos en pantalla completa',
      prevLabel: 'Foto anterior del proyecto',
      nextLabel: 'Siguiente foto del proyecto',
      prevShort: 'Anterior',
      nextShort: 'Siguiente',
      projects: {
        'dearborn-shingles': {
          title: 'Reemplazo de Tejas',
          serviceType: 'Instalación de Tejas Nuevas',
        },
        'livonia-roof-replacement': {
          title: 'Reemplazo Completo de Techo',
          serviceType: 'Reemplazo Completo de Techo',
        },
        'taylor-siding-install': {
          title: 'Siding de Vinilo y Molduras',
          serviceType: 'Instalación y Reparación de Siding',
        },
        'southfield-roof-detail': {
          title: 'Tejas y Tapajuntas',
          serviceType: 'Instalación de Tejas Nuevas',
        },
        'warren-exterior-siding': {
          title: 'Renovación de Siding y Exterior',
          serviceType: 'Instalación y Reparación de Siding',
        },
        'detroit-full-roof': {
          title: 'Renovación Completa de Techo',
          serviceType: 'Reemplazo Completo de Techo',
        },
      },
    },
    serviceAreas: {
      kicker: 'Áreas de Servicio',
      heading: 'Sirviendo con orgullo a hogares en todo Metro Detroit.',
      subheading:
        'Seleccione su ciudad para prellenar su solicitud de inspección gratis, o llámenos directamente si vive en una zona cercana.',
      groupAriaLabel: 'Ciudades de servicio en Metro Detroit',
      nearbyNote:
        '¿Vive fuera de estas ciudades? También realizamos trabajos en zonas cercanas de Metro Detroit—llámenos para confirmar disponibilidad.',
    },
    inspection: {
      kicker: 'Inspección Gratis',
      heading: 'Programe su inspección gratis de techo o siding.',
      intro:
        'Llámenos directamente para una respuesta más rápida, o envíenos sus datos y nuestro equipo en Metro Detroit le responderá pronto con un presupuesto gratis.',
      callBlockLabel: 'Llamar o Enviar Mensaje',
      emailBlockLabel: 'Enviar Correo al Equipo',
      warrantyNote:
        'Inspección gratis en su propiedad con precios claros—cada instalación cuenta con nuestra garantía de 5 años en mano de obra.',
      fields: {
        fullNameLabel: 'Nombre Completo',
        fullNamePlaceholder: 'Su nombre completo',
        phoneLabel: 'Número de Teléfono',
        phonePlaceholder: '(313) 555-0192',
        cityLabel: 'Ciudad',
        cityOtherLabel: 'Otra ciudad',
        serviceLabel: 'Servicio Necesitado',
        detailsLabel: 'Detalles Breves',
        optionalTag: '(Opcional)',
        detailsPlaceholder:
          'Cuéntenos sobre su techo o siding (antigüedad, daños por tormenta, tejas faltantes, horario preferido para llamarle)...',
      },
      serviceOptionLabels: {
        'Complete Roof Replacement': 'Reemplazo Completo de Techo',
        'New Shingles': 'Tejas Nuevas',
        Siding: 'Siding / Revestimiento',
        'Free Inspection': 'Inspección Gratis',
      },
      submitButton: 'Solicitar Inspección Gratis',
      privacyNote:
        'Sin compromiso. Respetamos su privacidad y nunca compartimos su información.',
      validation: {
        nameRequired: 'Por favor ingrese su nombre completo.',
        nameTooShort: 'El nombre debe tener al menos 2 caracteres.',
        phoneRequired: 'Por favor ingrese un número de teléfono válido de 10 dígitos.',
        phoneInvalid: 'Ingrese un número de 10 dígitos (ej., (313) 555-0192).',
        cityRequired: 'Por favor seleccione su ciudad.',
        serviceRequired: 'Por favor elija el servicio que necesita.',
        detailsTooLong: 'Por favor mantenga los detalles por debajo de 1,000 caracteres.',
      },
      confirmation: {
        heading: 'Solicitud de Inspección Gratis Recibida',
        referencePrefix: 'Referencia #',
        thankYouPrefix: 'Gracias,',
        requestForMiddle: 'Recibimos su solicitud de',
        inCityMiddle: 'en',
        reachOutMiddle: 'y nos comunicaremos al',
        confirmSuffix: 'para confirmar el horario de su inspección.',
        projectNotesLabel: 'Notas del Proyecto:',
        fallbackPrompt:
          '¿Desea una confirmación más rápida? Envíe esta solicitud lista a nuestro correo o llámenos directamente ahora.',
        callButtonPrefix: 'Llamar al',
        emailButtonLabel: 'Abrir Correo Prellenado',
        emailButtonAriaPrefix: 'Abrir correo prellenado para',
        submitAnotherButton: 'Enviar Otra Solicitud',
        mailtoSubjectPrefix: 'Solicitud de Inspección Gratis',
        mailtoGreeting: 'Hola Innovation Builder Construction,',
        mailtoIntro:
          'Me gustaría programar una inspección gratis. Aquí están mis datos:',
        mailtoNameLabel: 'Nombre',
        mailtoPhoneLabel: 'Teléfono',
        mailtoCityLabel: 'Ciudad',
        mailtoServiceLabel: 'Servicio Necesitado',
        mailtoReferenceLabel: 'Número de Referencia',
        mailtoDetailsLabel: 'Detalles del Proyecto',
        mailtoClosing: '¡Muchas gracias!',
      },
    },
    footer: {
      tagline:
        'Especialistas en techos y siding sirviendo a propietarios en todo Metro Detroit.',
      warrantyNote:
        'Cada reemplazo completo de techo, instalación de tejas y trabajo de siding está respaldado por nuestra garantía de 5 años en mano de obra.',
      navigationHeading: 'Navegación',
      contactHeading: 'Contacto',
      rightsReserved: 'Todos los derechos reservados.',
    },
    mobileStickyBar: {
      callNow: 'Llamar Ahora',
      freeInspection: 'Inspección Gratis',
      callAriaPrefix: 'Llamar al',
    },
  },
};
