import type { DeckPhotoSlide } from "./tagroup-home";

export interface AdnMilestoneItem {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface CorporatePillarItem {
  id: string;
  iconKey:
    | "seguridad"
    | "volumen"
    | "tecnologia"
    | "equipo"
    | "bases"
    | "cumplimiento";
  title: string;
  description: string;
}

export interface CorporateValueItem {
  id: string;
  column: "left" | "right";
  title: string;
  description: string;
}

export const NOSOTROS_HERO = {
  title: "NOSOTROS",
  subtitle:
    "Transporte terrestre especializado de combustibles líquidos y carga pesada con respaldo homologado en todo el Perú.",
  imageSrc: "/images/nosotros/nosotros-hero-equipo.webp",
  imageAlt:
    "Líderes operativos y supervisores HSEQ de TAGROUP S.A.C. con EPP frente a unidades cisterna de acero inoxidable",
} as const;

export const NUESTRO_ADN_CONTENT = {
  leadParagraph:
    "Dirigida desde su fundación el 31 de marzo de 2023 por nuestra gerente general Pilar Zelmira Puma Chile junto a la gerencia de operaciones de Jeny Ticlavilca Arce, desarrollamos operaciones de transporte terrestre de combustibles líquidos (MATPEL) y carga pesada para los sectores energía, hidrocarburos, gran minería e industria.",
  secondParagraph:
    "Operamos desde 2,700 m² de infraestructura propia entre nuestra Sede Principal en Lima (1,500 m² en Ate) y nuestra Sucursal Macro Sur en Arequipa (1,200 m² en Cerro Colorado), integrando parqueo propio, surtidor interno, sala de instrucción y central de monitoreo satelital GPS 24/7.",
  orienteGroup: {
    badge: "Presencia en el Oriente Peruano",
    name: "TAGROUP ORIENTE S.A.C.",
    ruc: "20613198173",
    location: "Callería, Coronel Portillo — Ucayali",
    description:
      "Empresa vinculada dedicada al transporte de carga por carretera que fortalece nuestra capacidad operativa y continuidad logística en las rutas del corredor amazónico y la selva peruana.",
  },
} as const;

export const NOSOTROS_DECK_SLIDES: DeckPhotoSlide[] = [
  {
    id: "adn-deck-1",
    tag: "Equipo Humano",
    caption: "Liderazgo operativo y conductores certificados con EPP",
    spec: "01",
    imageSrc: "/images/home/historia-equipo-humano.webp",
    imageAlt:
      "Equipo de supervisores y conductores certificados de TAGROUP S.A.C. frente a flota cisterna",
  },
  {
    id: "adn-deck-2",
    tag: "Sede Lima (1,500 m²)",
    caption: "Base principal en Ate con parqueo, capacitación y grifo propio",
    spec: "02",
    imageSrc: "/images/home/historia-sede-lima.webp",
    imageAlt:
      "Instalaciones operativas de 1,500 metros cuadrados de TAGROUP S.A.C. en Ate, Lima",
  },
  {
    id: "adn-deck-3",
    tag: "Sucursal Arequipa (1,200 m²)",
    caption: "Base Macro Sur en Cerro Colorado para corredores mineros y costeros",
    spec: "03",
    imageSrc: "/images/nosotros/nosotros-sucursal-arequipa.webp",
    imageAlt:
      "Sucursal operativa de 1,200 metros cuadrados de TAGROUP S.A.C. en Cerro Colorado, Arequipa",
  },
  {
    id: "adn-deck-4",
    tag: "Corredor Oriente",
    caption: "Operación articulada en selva junto a TAGROUP ORIENTE S.A.C.",
    spec: "04",
    imageSrc: "/images/nosotros/nosotros-corredor-oriente.webp",
    imageAlt:
      "Unidad cisterna operando en carretera asfaltada del corredor amazónico peruano",
  },
];

export const ADN_MILESTONES: readonly AdnMilestoneItem[] = [
  {
    id: "hito-2023-fundacion",
    period: "Marzo 2023",
    title: "Fundación e inicio de operación nacional",
    description:
      "Constitución de TAGROUP S.A.C. (31 de marzo de 2023), habilitación en el Registro Nacional de Proveedores (RNP) e inicio del transporte especializado de hidrocarburos y carga pesada.",
  },
  {
    id: "hito-2023-bases",
    period: "2023 – 2024",
    title: "Homologación corporativa e infraestructura propia",
    description:
      "Primera homologación empresarial HODELPE (89.00 pts) y consolidación de 2,700 m² de bases operativas en Lima (1,500 m²) y Arequipa (1,200 m²) con surtidor interno.",
  },
  {
    id: "hito-2024-telemetria",
    period: "2024 – 2025",
    title: "Telemetría 24/7, gestión SIG y corredor oriente",
    description:
      "Implementación de central GPS Tracklog 24/7 con 6 dispositivos de seguridad por unidad, Sistema Integrado de Gestión y presencia amazónica junto a TAGROUP ORIENTE S.A.C.",
  },
  {
    id: "hito-2026-riesgo-a",
    period: "2026 – 2027",
    title: "Nivel de Riesgo A (91.00 / 100 — Grupo Romero)",
    description:
      "Certificación vigente emitida por Corporación HODELPE (GROM-7391-V2) con puntaje 100 / 100 en Compliance y Prevención LAFT, conectando 9 polos estratégicos del Perú.",
  },
];

export const NOSOTROS_MISSION_VISION = {
  mission:
    "Brindar soluciones integrales en el transporte terrestre de combustibles líquidos y carga en general, ofreciendo un servicio enfocado en la mejora continua para satisfacer a nuestros clientes en tiempo de entrega y volumen exacto, conforme a la normativa vigente y fomentando una sólida cultura de seguridad.",
  vision:
    "Ser una empresa líder a nivel nacional en el transporte terrestre de combustibles y carga en general, reconocida por su calidad de servicio y como el aliado estratégico más confiable para nuestros clientes, actuando con eficiencia, seguridad y responsabilidad ambiental y social.",
} as const;

export const CORPORATE_PILLARS: readonly CorporatePillarItem[] = [
  {
    id: "pilar-seguridad",
    iconKey: "seguridad",
    title: "Seguridad HSEQ",
    description:
      "Prevención activa con alcotest Lifeloc, control de sueño y plan anual de 8 módulos HAZMAT niveles I al III.",
  },
  {
    id: "pilar-volumen",
    iconKey: "volumen",
    title: "Volumen exacto",
    description:
      "Resguardo físico en manhole, sensores electrónicos de apertura en válvulas y precinto hermético certificado.",
  },
  {
    id: "pilar-tecnologia",
    iconKey: "tecnologia",
    title: "Monitoreo 24/7",
    description:
      "Central propia con GPS Tracklog, telefonía satelital, cámaras en cabina y alertas sonoras de velocidad por tramo.",
  },
  {
    id: "pilar-equipo",
    iconKey: "equipo",
    title: "Equipo certificado",
    description:
      "Conductores rigurosamente seleccionados, entrenados en sala propia y respaldados con programas de incentivos.",
  },
  {
    id: "pilar-bases",
    iconKey: "bases",
    title: "Bases propias",
    description:
      "2,700 m² operativos entre Lima (Ate) y Arequipa (Cerro Colorado) equipados con parqueo y grifo interno.",
  },
  {
    id: "pilar-cumplimiento",
    iconKey: "cumplimiento",
    title: "Cumplimiento auditado",
    description:
      "Homologados con Nivel de Riesgo A (91.00 / 100) por HODELPE y alineados a OSINERGMIN, MTC, SUTRAN y Ley 29783.",
  },
];

export const CORPORATE_VALUES: readonly CorporateValueItem[] = [
  {
    id: "valor-integridad",
    column: "left",
    title: "Integridad y transparencia",
    description:
      "Actuamos con ética verificable y cumplimiento estricto de la ley, respaldados con calificación perfecta de 100 / 100 en Compliance y Prevención LAFT.",
  },
  {
    id: "valor-seguridad",
    column: "left",
    title: "Seguridad y respeto por la vida",
    description:
      "Priorizamos la integridad de nuestros conductores, clientes y comunidades en ruta mediante controles pre-operacionales, monitoreo de fatiga y respuesta HAZMAT.",
  },
  {
    id: "valor-exactitud",
    column: "left",
    title: "Excelencia y exactitud",
    description:
      "Cumplimos cada despacho en el plazo comprometido y con volumen exacto, protegiendo cada galón de combustible y tonelada de carga de origen a destino.",
  },
  {
    id: "valor-ambiental",
    column: "right",
    title: "Responsabilidad ambiental",
    description:
      "Prevenimos la contaminación en cada corredor nacional con mantenimiento preventivo, renovación anual de unidades y simulacros periódicos de control de derrames.",
  },
  {
    id: "valor-equipo",
    column: "right",
    title: "Trabajo en equipo",
    description:
      "Articulamos conductores, supervisores HSEQ, central de monitoreo 24/7 y sedes de Lima, Arequipa y Oriente bajo un mismo estándar operativo.",
  },
  {
    id: "valor-vocacion",
    column: "right",
    title: "Vocación de servicio",
    description:
      "Nos adaptamos a la exigencia operativa de cada proyecto minero, energético e industrial con comunicación directa y planes de contingencia por ruta.",
  },
];
