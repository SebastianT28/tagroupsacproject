export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

export interface HeroSlide {
  id: string;
  headline: string;
  headlineLead: string;
  headlineAccent: string;
  timelineLabel: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: "quote" | "link";
  ctaHref?: string;
  photoTitle: string;
  photoSpec: string;
  imageSrc: string;
  imageAlt: string;
}

export interface DeckPhotoSlide {
  id: string;
  caption: string;
  spec: string;
  tag: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface ServicePanelItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  kicker: string;
  summary: string;
  href: string;
  iconKey: "combustibles" | "carga" | "convoy" | "monitoreo";
  imageSrc?: string;
  imageAlt: string;
}

export interface CoveragePole {
  id: string;
  name: string;
  region: string;
  role: string;
  isHeadquarters: boolean;
  address?: string;
  area?: string;
  x: number;
  y: number;
}

export interface HodelpeMetric {
  area: string;
  score: number;
}

export interface ClientBrand {
  name: string;
  sector: string;
  logoSrc: string;
  width: number;
  height: number;
}

export interface CertificationCardItem {
  id: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  logoFormat: "seal" | "wide";
}

export interface RouteBannerSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaAction: "quote" | "link" | "apply";
  photoTitle: string;
  imageSrc: string;
  imageAlt: string;
}

export interface HistoryMetricItem {
  label: string;
  value: string;
  numericValue: number;
  decimals: number;
  suffix: string;
  highlighted: boolean;
}

export interface OperationalHighlightCard {
  id: string;
  iconKey: "gps" | "cabina" | "valvulas" | "fatiga" | "hazmat" | "sedes";
  category: string;
  title: string;
  detail: string;
  photoSpec: string;
  imageSrc: string;
  imageAlt: string;
}

export const COMPANY_INFO = {
  name: "TAGROUP S.A.C.",
  ruc: "20610894331",
  slogan: "Gestión excelente en transporte y logística",
  phoneDisplay: "+51 959 652 955",
  phoneRaw: "51959652955",
  whatsappGreeting:
    "Buen día, necesito más información de su servicio de transporte.",
  whatsappUrl:
    "https://wa.me/51959652955?text=Buen%20d%C3%ADa%2C%20necesito%20m%C3%A1s%20informaci%C3%B3n%20de%20su%20servicio%20de%20transporte.",
  emails: ["gerencia@tagroup.pe", "administracion@tagroup.pe"],
  foundedLabel: "31 de marzo de 2023",
  generalManager: "Pilar Zelmira Puma Chile",
  operationsManager: "Jeny Ticlavilca Arce",
  history:
    "Fundada el 31 de marzo de 2023 bajo la gerencia general de Pilar Zelmira Puma Chile. Operamos transporte terrestre de combustibles líquidos y carga pesada en el Perú con control satelital 24/7.",
  mission:
    "Brindar transporte seguro de combustibles y carga general con entregas puntuales, volumen exacto y estricto cumplimiento normativo.",
  vision:
    "Consolidarnos como el aliado logístico referente en el Perú por excelencia operativa, seguridad en ruta y responsabilidad ambiental.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Nosotros",
    href: "/nosotros",
    children: [
      {
        label: "Quiénes somos",
        href: "/nosotros",
        description: "Historia desde 2023, misión, visión y presencia corporativa.",
      },
      {
        label: "Certificaciones",
        href: "/nosotros/certificaciones",
        description: "Homologación HODELPE 91.00/100 Riesgo A y respaldo normativo.",
      },
      {
        label: "Seguridad HSEQ y Política SIG",
        href: "/seguridad-hseq",
        description: "Prevención MATPEL, 8 módulos HAZMAT y gestión SST.",
      },
      {
        label: "Integridad y Prevención LAFT",
        href: "/nosotros/certificaciones#compliance",
        description: "Ética empresarial con puntaje 100/100 en Compliance y LAFT.",
      },
    ],
  },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      {
        label: "Portafolio de servicios",
        href: "/servicios",
        description: "Soluciones integrales de transporte terrestre y logística B2B.",
      },
      {
        label: "Transporte de Combustibles Líquidos",
        href: "/servicios/combustibles-liquidos",
        description: "Hidrocarburos MATPEL con sensores y entrega de volumen exacto.",
      },
      {
        label: "Transporte de Carga Pesada",
        href: "/servicios/carga-pesada",
        description: "Operación nacional supervisada en Costa, Sierra y Selva.",
      },
      {
        label: "Operación en Convoy y Minería",
        href: "/servicios/operacion-en-convoy",
        description: "Abastecimiento escoltado en corredores críticos con contingencia.",
      },
      {
        label: "Monitoreo Satelital GPS 24/7",
        href: "/servicios/monitoreo-satelital",
        description: "Control satelital Tracklog, cámaras y 6 dispositivos en flota.",
      },
      {
        label: "Cobertura y Sedes Propias",
        href: "/cobertura",
        description: "Bases en Lima y Arequipa conectadas a 9 polos estratégicos.",
      },
    ],
  },
  {
    label: "Noticias",
    href: "/noticias",
  },
  {
    label: "Portal del Empleo",
    href: "/portal-del-empleo",
  },
  {
    label: "Contáctenos",
    href: "/contactenos",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-1",
    headline: "GESTIÓN EXCELENTE EN TRANSPORTE Y LOGÍSTICA",
    headlineLead: "GESTIÓN EXCELENTE EN",
    headlineAccent: "TRANSPORTE Y LOGÍSTICA",
    timelineLabel: "Ruta Nacional",
    subtitle: "Combustibles líquidos y carga pesada en todo el Perú.",
    ctaLabel: "Solicitar Cotización",
    ctaAction: "quote",
    photoTitle: "Cisterna de combustibles líquidos en corredor nacional",
    photoSpec: "Ruta Nacional",
    imageSrc: "/images/home/hero-cisterna-carretera.webp",
    imageAlt:
      "Camión cisterna de combustibles líquidos circulando en carretera nacional del Perú",
  },
  {
    id: "hero-2",
    headline: "HOMOLOGADOS NIVEL DE RIESGO A",
    headlineLead: "HOMOLOGADOS",
    headlineAccent: "NIVEL DE RIESGO A",
    timelineLabel: "Riesgo A HODELPE",
    subtitle: "Calificación 91.00 / 100 por HODELPE para Grupo Romero.",
    ctaLabel: "Ver respaldo",
    ctaAction: "link",
    ctaHref: "/nosotros/certificaciones",
    photoTitle: "Inspección pre-operacional de flota bajo estándares HSEQ",
    photoSpec: "Riesgo A",
    imageSrc: "/images/home/hero-flota-hseq.webp",
    imageAlt:
      "Ingeniero HSEQ inspeccionando flota de camiones cisterna en patio de operaciones",
  },
  {
    id: "hero-3",
    headline: "MONITOREO SATELITAL 24/7 EN RUTA",
    headlineLead: "MONITOREO SATELITAL",
    headlineAccent: "24/7 EN RUTA",
    timelineLabel: "Monitoreo 24/7",
    subtitle: "Control en vivo con Tracklog, sensores y telefonía satelital.",
    ctaLabel: "Ver seguridad",
    ctaAction: "link",
    ctaHref: "/seguridad-hseq",
    photoTitle: "Central propia de monitoreo satelital GPS 24/7",
    photoSpec: "Tracklog 24/7",
    imageSrc: "/images/home/hero-central-monitoreo.webp",
    imageAlt:
      "Especialistas supervisando rutas nacionales en central de monitoreo satelital GPS 24/7",
  },
];

export const SERVICE_PANELS: readonly ServicePanelItem[] = [
  {
    id: "combustibles-liquidos",
    number: "01",
    shortTitle: "Combustibles Líquidos",
    title: "Transporte de Combustibles Líquidos",
    kicker: "MATPEL con volumen exacto",
    summary:
      "Abastecimiento seguro de gasolinas, diésel, biodiésel y nafta para minería, energía e industria con precinto hermético.",
    href: "/servicios/combustibles-liquidos",
    iconKey: "combustibles",
    imageSrc: "/images/home/svc-combustibles-liquidos.webp",
    imageAlt: "Cisterna TAGROUP de combustibles líquidos en corredor nacional",
  },
  {
    id: "carga-pesada",
    number: "02",
    shortTitle: "Carga Pesada y Logística",
    title: "Transporte Logístico de Carga Pesada",
    kicker: "Costa, Sierra y Selva",
    summary:
      "Operación nacional de carga pesada con unidades modernas, renovación anual de flota y supervisión continua en carretera.",
    href: "/servicios/carga-pesada",
    iconKey: "carga",
    imageSrc: "/images/home/svc-carga-pesada.webp",
    imageAlt: "Tractocamión TAGROUP de carga pesada en ruta nacional",
  },
  {
    id: "operacion-convoy",
    number: "03",
    shortTitle: "Operación en Convoy",
    title: "Operación en Convoy y Gran Minería",
    kicker: "Rutas críticas escoltadas",
    summary:
      "Despliegue coordinado en corredores estratégicos con escolta, control de velocidades por tramo y planes de contingencia.",
    href: "/servicios/operacion-en-convoy",
    iconKey: "convoy",
    imageSrc: "/images/home/svc-convoy-mineria.webp",
    imageAlt: "Convoy escoltado de unidades TAGROUP en corredor minero",
  },
  {
    id: "monitoreo-satelital",
    number: "04",
    shortTitle: "Monitoreo Satelital 24/7",
    title: "Monitoreo Satelital y Control 24/7",
    kicker: "Central Tracklog y 6 sensores",
    summary:
      "Seguimiento en vivo minuto a minuto, telefonía satelital, cámaras en cabina y sensores de apertura en válvulas y manhole.",
    href: "/servicios/monitoreo-satelital",
    iconKey: "monitoreo",
    imageSrc: "/images/home/svc-monitoreo-satelital.webp",
    imageAlt: "Central propia de monitoreo satelital GPS 24/7 de TAGROUP",
  },
];

export const SERVICES = [
  {
    id: "combustibles",
    shortLabel: "COMBUSTIBLES LÍQUIDOS",
    title: "Transporte de Combustibles Líquidos",
    summary:
      "Transporte especializado de hidrocarburos líquidos (MATPEL) para minería, energía e industria con entrega a tiempo y volumen exacto.",
    highlights: [
      "Gasolinas, biodiésel, nafta y diésel*",
      "Sensores de apertura en válvulas y manhole",
      "Resguardo con precinto hermético",
    ],
    href: "/servicios#combustibles",
    slotLabel: "Espacio fotográfico",
    slotSubject: "Camión cisterna TAGROUP en operación",
  },
  {
    id: "carga-pesada",
    shortLabel: "CARGA PESADA Y LOGÍSTICA",
    title: "Transporte Logístico de Carga Pesada",
    summary:
      "Operación logística de carga pesada en Costa, Sierra y Selva con unidades modernas y supervisión permanente en carretera.",
    highlights: [
      "Corredores nacionales Costa, Sierra y Selva",
      "Renovación anual de flota y escolta",
      "Planes de contingencia por ruta",
    ],
    href: "/servicios#carga-pesada",
    slotLabel: "Espacio fotográfico",
    slotSubject: "Tractocamión de carga pesada TAGROUP",
  },
] as const;

export const SERVICE_DECK_SLIDES: DeckPhotoSlide[] = [
  {
    id: "deck-svc-1",
    tag: "Combustibles Líquidos",
    caption: "Cisterna TAGROUP en corredor nacional",
    spec: "01",
  },
  {
    id: "deck-svc-2",
    tag: "Operación en Convoy",
    caption: "Convoy escoltado en ruta estratégica",
    spec: "02",
  },
  {
    id: "deck-svc-3",
    tag: "Carga Pesada",
    caption: "Tractocamión de carga pesada nacional",
    spec: "03",
  },
  {
    id: "deck-svc-4",
    tag: "Volumen Exacto",
    caption: "Control de válvulas, sensores y manhole",
    spec: "04",
  },
];

export const OPERATIONAL_EXCELLENCE_PILLARS = [
  {
    id: "seguridad",
    title: "Seguridad MATPEL",
    metric: "8 módulos HAZMAT",
    description:
      "Alcotest Lifeloc, control de fatiga con pulseras inteligentes y entrenamiento HAZMAT I–III.",
    ctaHref: "/seguridad-hseq",
    ctaLabel: "Protocolos HSEQ",
  },
  {
    id: "tecnologia",
    title: "Tecnología 24/7",
    metric: "6 dispositivos / unidad",
    description:
      "Central GPS con Tracklog, telefonía satelital, cámaras en cabina y sensores de apertura.",
    ctaHref: "/seguridad-hseq",
    ctaLabel: "Control en flota",
  },
  {
    id: "infraestructura",
    title: "Bases Propias",
    metric: "2,700 m² propios",
    description:
      "Sedes en Lima (1,500 m²) y Arequipa (1,200 m²) con parqueo, sala de capacitación y grifo interno.",
    ctaHref: "/cobertura",
    ctaLabel: "Sedes y cobertura",
  },
  {
    id: "cumplimiento",
    title: "Cumplimiento",
    metric: "91.00 / 100 Riesgo A",
    description:
      "Proveedor homologado por HODELPE y alineado a OSINERGMIN, MTC, SUTRAN y Ley 29783.",
    ctaHref: "/nosotros/certificaciones",
    ctaLabel: "Certificaciones",
  },
] as const;

export const HISTORY_METRICS: readonly HistoryMetricItem[] = [
  {
    label: "Homologación HODELPE (Riesgo A)",
    value: "91.00 / 100",
    numericValue: 91,
    decimals: 2,
    suffix: " / 100",
    highlighted: true,
  },
  {
    label: "Infraestructura propia (Lima y Arequipa)",
    value: "2,700 m²",
    numericValue: 2700,
    decimals: 0,
    suffix: " m²",
    highlighted: false,
  },
  {
    label: "Cobertura operativa nacional",
    value: "9 polos",
    numericValue: 9,
    decimals: 0,
    suffix: " polos",
    highlighted: false,
  },
];

export const HISTORY_DECK_SLIDES: DeckPhotoSlide[] = [
  {
    id: "deck-his-1",
    tag: "Equipo Humano",
    caption: "Conductores certificados con EPP frente a flota",
    spec: "01",
    imageSrc: "/images/home/historia-equipo-humano.webp",
    imageAlt:
      "Supervisora y conductores certificados de transporte con casco y chaleco reflectivo frente a camiones cisterna",
  },
  {
    id: "deck-his-2",
    tag: "Sede Lima (1,500 m²)",
    caption: "Base operativa principal en Ate con grifo propio",
    spec: "02",
    imageSrc: "/images/home/historia-sede-lima.webp",
    imageAlt:
      "Patio de maniobras de 1,500 metros cuadrados con tractocamiones, oficinas y grifo interno propio",
  },
  {
    id: "deck-his-3",
    tag: "Entrenamiento HSEQ",
    caption: "Sala propia de capacitación y prevención MATPEL",
    spec: "03",
    imageSrc: "/images/home/historia-entrenamiento-hseq.webp",
    imageAlt:
      "Conductores en sala de capacitación HSEQ con equipos de respuesta ante emergencias",
  },
];

export const CERTIFICATION_CARDS: CertificationCardItem[] = [
  {
    id: "hodelpe",
    name: "Corporación HODELPE S.A.C.",
    logoSrc: "/images/certifications/cert-hodelpe.webp",
    logoAlt:
      "Logo oficial de Corporación HODELPE S.A.C. Homologaciones del Perú (Nivel de Riesgo A 91.00/100)",
    logoWidth: 760,
    logoHeight: 457,
    logoFormat: "seal",
  },
  {
    id: "iso-9001",
    name: "ISO 9001:2015",
    logoSrc: "/images/certifications/cert-iso-9001.webp",
    logoAlt: "Sello de certificación ISO 9001:2015 Sistema de Gestión de Calidad",
    logoWidth: 720,
    logoHeight: 720,
    logoFormat: "seal",
  },
  {
    id: "osinergmin",
    name: "Osinergmin",
    logoSrc: "/images/certifications/cert-osinergmin.webp",
    logoAlt:
      "Logo oficial de Osinergmin - Registro de Hidrocarburos para Transporte de Combustibles Líquidos",
    logoWidth: 820,
    logoHeight: 254,
    logoFormat: "wide",
  },
  {
    id: "iso-14001",
    name: "ISO 14001:2015",
    logoSrc: "/images/certifications/cert-iso-14001.webp",
    logoAlt: "Sello de certificación ISO 14001:2015 Sistema de Gestión Ambiental",
    logoWidth: 720,
    logoHeight: 720,
    logoFormat: "seal",
  },
  {
    id: "mtc",
    name: "Ministerio de Transportes y Comunicaciones",
    logoSrc: "/images/certifications/cert-mtc.webp",
    logoAlt:
      "Logo oficial del Ministerio de Transportes y Comunicaciones del Perú (Habilitación MATPEL)",
    logoWidth: 900,
    logoHeight: 167,
    logoFormat: "wide",
  },
  {
    id: "iso-45001",
    name: "ISO 45001:2018",
    logoSrc: "/images/certifications/cert-iso-45001.webp",
    logoAlt:
      "Sello de certificación ISO 45001:2018 Seguridad y Salud en el Trabajo",
    logoWidth: 720,
    logoHeight: 720,
    logoFormat: "seal",
  },
  {
    id: "sutran",
    name: "SUTRAN",
    logoSrc: "/images/certifications/cert-sutran.webp",
    logoAlt:
      "Logo oficial de SUTRAN - Superintendencia de Transporte Terrestre de Personas, Carga y Mercancías",
    logoWidth: 760,
    logoHeight: 188,
    logoFormat: "wide",
  },
  {
    id: "oece-rnp",
    name: "OECE - Registro Nacional de Proveedores",
    logoSrc: "/images/certifications/cert-oece-rnp.webp",
    logoAlt:
      "Logo oficial del OECE - Registro Nacional de Proveedores del Estado Peruano",
    logoWidth: 880,
    logoHeight: 183,
    logoFormat: "wide",
  },
];

export const ROUTE_BANNER_SLIDES: RouteBannerSlide[] = [
  {
    id: "route-1",
    kicker: "Monitoreo 24/7",
    title: "CENTRAL GPS TRACKLOG",
    subtitle: "Seguimiento minuto a minuto, geocercas y telefonía satelital en zonas sin cobertura.",
    ctaLabel: "Protocolos HSEQ",
    ctaAction: "link",
    ctaHref: "/seguridad-hseq",
    photoTitle: "Centro de monitoreo satelital 24/7",
    imageSrc: "/images/home/hero-central-monitoreo.webp",
    imageAlt:
      "Especialistas monitoreando flota nacional en tiempo real mediante GPS satelital",
  },
  {
    id: "route-2",
    kicker: "Cisternas",
    title: "6 DISPOSITIVOS EN FLOTA",
    subtitle: "Tablet de velocidad, cámaras en cabina, sensores de válvulas y precinto hermético.",
    ctaLabel: "Solicitar Cotización",
    ctaAction: "quote",
    photoTitle: "Cabina con tablet de velocidades y cámaras",
    imageSrc: "/images/home/ops-cabina-tablet-camara.webp",
    imageAlt:
      "Interior de cabina de tractocamión en ruta costera con tablet de telemetría y cámara de seguridad",
  },
  {
    id: "route-3",
    kicker: "Conductores",
    title: "PREVENCIÓN Y HAZMAT",
    subtitle: "Pulseras de control de sueño, alcotest Lifeloc y 8 módulos anuales de respuesta.",
    ctaLabel: "Ver formación",
    ctaAction: "link",
    ctaHref: "/seguridad-hseq",
    photoTitle: "Inspección pre-operacional de conductores",
    imageSrc: "/images/home/ops-alcotest-pulsera.webp",
    imageAlt:
      "Supervisor HSEQ realizando control de alcotest digital y verificación de pulsera de fatiga",
  },
  {
    id: "route-4",
    kicker: "Convocatoria",
    title: "CONDUCTORES CERTIFICADOS MATPEL",
    subtitle: "Intégrate a nuestra operación nacional con licencia A3C o A4 y experiencia en ruta.",
    ctaLabel: "Postular por WhatsApp",
    ctaAction: "apply",
    ctaHref:
      "https://wa.me/51959652955?text=Hola%20TAGROUP%20S.A.C.%2C%20deseo%20postular%20a%20la%20convocatoria%20de%20conductores%20MATPEL.",
    photoTitle: "Convocatoria abierta de conductores de ruta TAGROUP",
    imageSrc: "/images/home/route-convocatoria-conductor.webp",
    imageAlt:
      "Conductor profesional certificado junto a cabina de tractocamión en patio de operaciones",
  },
];

export const OPERATIONAL_HIGHLIGHT_CARDS: OperationalHighlightCard[] = [
  {
    id: "op-1",
    iconKey: "gps",
    category: "Tracklog 24/7",
    title: "Control Satelital Continuo",
    detail: "Monitoreo de velocidades, paradas técnicas y comunicación satelital en ruta.",
    photoSpec: "01",
    imageSrc: "/images/home/svc-monitoreo-satelital.webp",
    imageAlt:
      "Operador frente a monitor curvo con mapa satelital de corredores logísticos del Perú",
  },
  {
    id: "op-2",
    iconKey: "cabina",
    category: "Cabina Segura",
    title: "Tablet y Cámaras a Bordo",
    detail: "Alertas sonoras por tramo en tiempo real y supervisión activa en cabina.",
    photoSpec: "02",
    imageSrc: "/images/home/ops-cabina-tablet-camara.webp",
    imageAlt:
      "Cabina de tractocamión con tablet rugerizada de control de ruta y cámara frontal",
  },
  {
    id: "op-3",
    iconKey: "valvulas",
    category: "Volumen Exacto",
    title: "Sensores y Precinto Hermético",
    detail: "Cajas de resguardo en manhole y válvulas con detección inmediata de apertura.",
    photoSpec: "03",
    imageSrc: "/images/home/ops-valvulas-precinto.webp",
    imageAlt:
      "Gabinete de acero inoxidable de válvulas de cisterna asegurado con precinto hermético y sensor magnético",
  },
  {
    id: "op-4",
    iconKey: "fatiga",
    category: "Prevención",
    title: "Pulseras de Sueño y Alcotest",
    detail: "Verificación de descanso y pruebas Lifeloc obligatorias antes de cada salida.",
    photoSpec: "04",
    imageSrc: "/images/home/ops-alcotest-pulsera.webp",
    imageAlt:
      "Control pre-despacho de alcotest digital y pulsera inteligente de monitoreo de sueño",
  },
  {
    id: "op-5",
    iconKey: "hazmat",
    category: "Formación HSEQ",
    title: "Entrenamiento HAZMAT I, II y III",
    detail: "Simulacros anuales de derrames, lucha contra incendios, convoy e IPERC.",
    photoSpec: "05",
    imageSrc: "/images/home/ops-simulacro-hazmat.webp",
    imageAlt:
      "Brigada con trajes de protección desplegando barreras absorbentes en simulacro HAZMAT junto a cisterna",
  },
  {
    id: "op-6",
    iconKey: "sedes",
    category: "Infraestructura",
    title: "Sedes Lima y Arequipa (2,700 m²)",
    detail: "Bases propias acondicionadas con parqueo, sala de instrucción y grifo interno.",
    photoSpec: "06",
    imageSrc: "/images/home/historia-sede-lima.webp",
    imageAlt:
      "Base operativa propia con patio de concreto, tractocamiones estacionados y surtidor interno",
  },
];

export const SAFETY_DEVICES = [
  {
    id: "radio",
    title: "Radio y telefonía satelital",
    detail: "Comunicación continua entre convoy y central incluso sin señal celular.",
  },
  {
    id: "tablet",
    title: "Tablet de control de velocidades",
    detail: "Alerta visual y sonora por tramo autorizado en carretera.",
  },
  {
    id: "camaras",
    title: "Cámaras de video en cabina",
    detail: "Verificación de conducción segura y prevención de somnolencia.",
  },
  {
    id: "sensores",
    title: "Sensores en válvulas y manhole",
    detail: "Detección inmediata ante apertura no autorizada.",
  },
  {
    id: "manhole",
    title: "Caja de resguardo de manhole",
    detail: "Protección física superior que asegura integridad y volumen.",
  },
  {
    id: "precinto",
    title: "Caja de válvula con precinto",
    detail: "Resguardo hermético certificado en carga y descarga.",
  },
] as const;

export const TRAINING_MODULES = [
  "Manejo de Convoy, hojas de ruta y velocidades",
  "Manejo Defensivo",
  "HAZMAT Nivel I, II y III",
  "IPERC",
  "Primeros Auxilios",
  "Fatiga y Somnolencia",
  "Uso de Extintores y Lucha Contra Incendios",
  "Simulacros de Derrames en ruta Nivel I y II",
] as const;

export const HODELPE_DATA = {
  issuer: "Corporación HODELPE S.A.C.",
  clientRequest: "Grupo Romero",
  code: "GROM - 7391 - V2",
  status: "HABILITADO",
  totalScore: "91.00",
  riskLevel: "A",
  issueDate: "24/11/2026",
  expiryDate: "24/11/2027",
  metrics: [
    { area: "Información General", score: 100 },
    { area: "Compliance", score: 100 },
    { area: "Prevención LAFT", score: 100 },
    { area: "Legal y Recursos Humanos", score: 95 },
    { area: "Comercial", score: 91 },
    { area: "Capacidad Operacional", score: 82 },
    { area: "Financiero (N)", score: 77 },
  ] as HodelpeMetric[],
} as const;

export const COVERAGE_POLES: CoveragePole[] = [
  {
    id: "tarapoto",
    name: "Tarapoto",
    region: "San Martín",
    role: "Distribución de combustibles y carga en corredor selva norte.",
    isHeadquarters: false,
    x: 158,
    y: 162,
  },
  {
    id: "pucallpa",
    name: "Pucallpa",
    region: "Ucayali",
    role: "Ruta estratégica Conchán (Lima) – Carretera Central – Pucallpa.",
    isHeadquarters: false,
    x: 205,
    y: 238,
  },
  {
    id: "lima",
    name: "Sede Lima",
    region: "Ate, Lima",
    role: "Base principal de 1,500 m² con oficinas, parqueo, capacitación y grifo propio.",
    isHeadquarters: true,
    address: "Av. Nicolás Ayllón N° 4751, Lte. 5A, Urb. Fundo Pariachi, Ate, Lima",
    area: "1,500 m²",
    x: 140,
    y: 312,
  },
  {
    id: "cusco",
    name: "Cusco",
    region: "Cusco",
    role: "Abastecimiento para el corredor minero y energético del sur.",
    isHeadquarters: false,
    x: 256,
    y: 356,
  },
  {
    id: "juliaca",
    name: "Juliaca",
    region: "Puno",
    role: "Nodo altiplánico de distribución energética y carga pesada.",
    isHeadquarters: false,
    x: 294,
    y: 400,
  },
  {
    id: "arequipa",
    name: "Sucursal Arequipa",
    region: "Cerro Colorado, Arequipa",
    role: "Base Macro Sur de 1,200 m² con parqueo, sala de instrucción y grifo propio.",
    isHeadquarters: true,
    address: "Av. Lima N° 503, Semi-Rural Pachacútec, Cerro Colorado, Arequipa",
    area: "1,200 m²",
    x: 252,
    y: 422,
  },
  {
    id: "mollendo",
    name: "Mollendo",
    region: "Arequipa",
    role: "Terminal costero de carga y despacho de combustibles del sur.",
    isHeadquarters: false,
    x: 234,
    y: 444,
  },
  {
    id: "ilo",
    name: "Ilo",
    region: "Moquegua",
    role: "Terminal portuario y energético del corredor costero sur.",
    isHeadquarters: false,
    x: 263,
    y: 462,
  },
  {
    id: "tacna",
    name: "Tacna",
    region: "Tacna",
    role: "Cobertura logística en el extremo sur del país.",
    isHeadquarters: false,
    x: 288,
    y: 478,
  },
];

export const CLIENTS: ClientBrand[] = [
  {
    name: "Petroperú",
    sector: "Hidrocarburos y Energía",
    logoSrc: "/images/clients/petroperu.png",
    width: 189,
    height: 124,
  },
  {
    name: "Repsol",
    sector: "Energía y Combustibles",
    logoSrc: "/images/clients/repsol.png",
    width: 161,
    height: 155,
  },
  {
    name: "Minera Las Bambas",
    sector: "Gran Minería",
    logoSrc: "/images/clients/las-bambas.png",
    width: 158,
    height: 158,
  },
  {
    name: "Southern Copper",
    sector: "Gran Minería",
    logoSrc: "/images/clients/southern-copper.png",
    width: 195,
    height: 113,
  },
  {
    name: "Grupo Palmas",
    sector: "Agroindustria y Energía",
    logoSrc: "/images/clients/palmas.png",
    width: 149,
    height: 155,
  },
  {
    name: "Numay",
    sector: "Distribución y Servicios",
    logoSrc: "/images/clients/numay.png",
    width: 542,
    height: 353,
  },
];
