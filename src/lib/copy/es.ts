import { siteDefaults } from "@/lib/site";

/**
 * Spanish (es-AR, voseo) UI copy for the store and the admin panel (`admin`).
 * Components read it as
 * `import * as copy from "@/lib/copy/es"`; each section is a named export so a
 * client bundle only carries the sections it reads. Amounts and phone numbers
 * arrive formatted: the catalogue never formats.
 *
 * `eslint-rules/no-literal-text.mjs` keeps literal text out of the JSX it
 * covers (see `eslint.config.mjs`).
 */

const { city, name: brand } = siteDefaults;

/** The word for n (es-AR: singular only for 1). */
export const plural = (n: number, one: string, other: string): string =>
  n === 1 ? one : other;

/** "3 fragancias". */
const countOf = (n: number, one: string, other: string): string =>
  `${n} ${plural(n, one, other)}`;

export const units = {
  /** "1 unidad", "3 unidades". */
  count: (n: number) => countOf(n, "unidad", "unidades"),
  ml: (n: number) => `${n} ml`,
  mlUnit: "ml",
} as const;

export const labels = {
  gender: { WOMEN: "Para ella", MEN: "Para él", UNISEX: "Unisex" },
  concentration: {
    EAU_FRAICHE: "Eau Fraîche",
    EAU_DE_COLOGNE: "Eau de Cologne",
    EAU_DE_TOILETTE: "Eau de Toilette",
    EAU_DE_PARFUM: "Eau de Parfum",
    PARFUM: "Parfum",
    EXTRAIT: "Extrait de Parfum",
  },
  /** Short version for table rows and catalog chips. */
  shortConcentration: {
    EAU_FRAICHE: "Fraîche",
    EAU_DE_COLOGNE: "EDC",
    EAU_DE_TOILETTE: "EDT",
    EAU_DE_PARFUM: "EDP",
    PARFUM: "Parfum",
    EXTRAIT: "Extrait",
  },
  season: {
    spring: "Primavera",
    summer: "Verano",
    fall: "Otoño",
    winter: "Invierno",
  },
  daypart: { day: "Día", night: "Noche" },
  variantKind: {
    FULL_BOTTLE: "Frasco entero",
    TESTER: "Tester",
    DECANT: "Decant",
  },
  productStatus: { DRAFT: "Borrador", PUBLISHED: "Publicado" },
  orderStatus: {
    PENDING: "Pendiente",
    CONFIRMED: "Confirmado",
    DELIVERED: "Entregado",
    CANCELLED: "Cancelado",
  },
  pyramidLevel: {
    TOP: "Notas de salida",
    MIDDLE: "Notas de corazón",
    BASE: "Notas de fondo",
  },
  /** Rounded 1..5 `longevity` characteristic bar. */
  longevity: {
    1: "Muy débil",
    2: "Débil",
    3: "Moderada",
    4: "Duradera",
    5: "Eterna",
  },
  /** Rounded 1..4 `sillage` characteristic bar. */
  sillage: { 1: "Íntima", 2: "Moderada", 3: "Fuerte", 4: "Enorme" },
  /** Rounded 1..5 house `intensity` characteristic bar. */
  intensity: {
    1: "suave",
    2: "liviana",
    3: "equilibrada",
    4: "marcada",
    5: "potente",
  },
} as const;

export const common = {
  close: "Cerrar",
  copy: "Copiar",
  retry: "Reintentar",
  home: "Inicio",
  breadcrumb: "Miga de pan",
  catalog: "Catálogo",
  seeCatalog: "Ver el catálogo",
  seeFragrances: "Ver fragancias",
  askOnWhatsApp: "Consultar por WhatsApp",
  writeOnWhatsApp: "Escribinos por WhatsApp",
  copyFailed: (what: string) =>
    `No pudimos copiar ${what}. Seleccionalo y copialo a mano.`,
  tooManyAttempts: (minutes: number) =>
    `Demasiados intentos. Probá de nuevo en ${countOf(minutes, "minuto", "minutos")}.`,
  decreaseQuantity: "Quitar una unidad",
  increaseQuantity: "Agregar una unidad",
  /** "Inicio · <page>" separator and the like. */
  separator: " · ",
} as const;

/** Prefilled WhatsApp messages. */
export const whatsapp = {
  general: "¡Hola! Quería hacerles una consulta.",
  beforeBuying: "¡Hola! Tengo una consulta antes de comprar.",
  concentrations: "¡Hola! Tengo una duda sobre las concentraciones.",
  presentations: "¡Hola! Tengo una duda sobre frasco o decant.",
  notFound: "¡Hola! No encontré una página en el sitio.",
  product: (product: string, brandName: string) =>
    `¡Hola! Quería consultar por el ${product} de ${brandName}.`,
  search: (query: string) => `Hola, ¿tienen ${query}?`,
  order: (orderNumber: string | null) =>
    `¡Hola! Quería consultar por mi pedido${orderNumber ? ` ${orderNumber}` : ""}.`,
} as const;

/** Store pages: their title doubles as nav label and breadcrumb. */
export const pages = {
  home: { title: `${brand} — ${siteDefaults.category}` },
  presentations: {
    title: "Frasco o decant",
    description:
      "Frasco entero o decant: en qué se diferencian, cuánto llevás con cada uno y cuál te conviene. Es el mismo perfume original.",
  },
  concentrations: {
    title: "Concentraciones",
    description:
      "EDT, EDP, Parfum: qué indica cada sigla, cuánto dura aproximadamente y para qué ocasión conviene cada concentración.",
  },
  howToBuy: {
    title: "Cómo comprar",
    description: `Cómo funciona una compra en ${brand}: elegís la fragancia, la agregás al carrito y coordinamos la entrega por WhatsApp.`,
  },
  contact: {
    title: "Contacto",
    description: `Escribinos por WhatsApp o Instagram. Entregas y retiro en ${city}, a coordinar.`,
  },
  cart: { title: "Carrito" },
  checkout: { title: "Checkout" },
  thanks: { title: "Pedido guardado" },
  notFound: { title: "Página no encontrada" },
} as const;

export const nav = {
  main: "Navegación principal",
  openMenu: "Abrir menú",
  menu: "Menú de navegación",
  homeLink: `Ir al inicio de ${brand}`,
  openCart: (cartLabel: string) => `Abrir el carrito, ${cartLabel}`,
  /** Desktop-only strip above the header. */
  promise: `Originales · Entrega en ${city} o retiro · Pedís por WhatsApp, sin pagar online`,
  fragrances: "Fragancias",
  seeAll: "Ver todas →",
  howYouTakeIt: "Cómo lo llevás",
  beforeChoosing: "Antes de elegir",
  instagramCity: (handle: string) => `@${handle} · ${city}`,
  guide: "En esta guía",
  shortcuts: "Atajos",
  decants: "Decants",
  fullBottles: "Frascos enteros",
  latest: "Novedades",
} as const;

export const footer = {
  tagline: `Perfumes originales en ${city}.`,
  store: "Tienda",
  contact: "Contacto",
  copyright: (year: number) => `© ${year} ${siteDefaults.legalName}`,
} as const;

export const home = {
  heroAlt: "Seis frascos de perfume sobre mármol",
  eyebrow: `Originales · ${city}`,
  pitch:
    "Probalo en decant o llevá el frasco entero. Lo coordinamos por WhatsApp.",
  bottleOrDecant: "¿Frasco o decant?",
  choose: {
    title: "Elegí cómo llevarlo",
    decant: "Unos ml del frasco original. Ideal para probar.",
    fullBottle: "Sellado, en su caja. Para regalar o regalarte.",
    guide: "¿Frasco o decant? Cuál te conviene →",
  },
  howItWorks: {
    title: "Comprás en 3 pasos, sin pagar online",
    steps: [
      "Armás tu carrito con frascos o decants.",
      "Lo mandás por WhatsApp con un número de pedido.",
      `Coordinamos pago y entrega en ${city}, o retirás.`,
    ],
    link: "Cómo comprar →",
  },
} as const;

export const catalog = {
  title: "Catálogo",
  homeTitle: "Fragancias",
  fragrances: (n: number) => countOf(n, "fragancia", "fragancias"),
  seeFragrances: (n: number) => `Ver ${countOf(n, "fragancia", "fragancias")}`,
  sortBy: "Ordenar",
  sort: {
    featured: "Destacados",
    priceAscending: "Menor precio",
    priceDescending: "Mayor precio",
    latest: "Más nuevos",
    name: "Nombre (A-Z)",
  },
  /** Price band label; bounds arrive formatted. */
  priceRange: (min?: string, max?: string) =>
    min === undefined
      ? `Hasta ${max}`
      : max === undefined
        ? `Más de ${min}`
        : `${min} a ${max}`,
  search: {
    label: "Buscar fragancia o marca",
    clear: "Borrar búsqueda",
  },
  filters: {
    title: "Filtros",
    titleCount: (n: number) => `Filtros · ${n}`,
    clear: "Limpiar filtros",
    clearShort: "Limpiar",
    removeChip: (label: string) => `Quitar filtro ${label}`,
    searchChip: (query: string) => `“${query}”`,
    presentation: "Presentación",
    gender: "Para quién",
    accord: "Familia olfativa",
    brand: "Marca",
    note: "Nota",
    withNote: "Con la nota",
    price: "Precio",
    all: "Todos",
    allFeminine: "Todas",
    allBrands: "Todas las marcas",
    allAccords: "Todas las familias",
    allNotes: "Todas las notas",
    allPrices: "Todos los precios",
  },
  empty: {
    searchTitle: (query: string) => `No encontramos “${query}”.`,
    searchBody: "Puede que lo consigamos igual. Preguntanos por WhatsApp.",
    searchCta: "Preguntar por WhatsApp",
    filtered: "No hay fragancias con esos filtros. Probá limpiando alguno.",
    none: "Todavía no hay fragancias publicadas.",
  },
  pagination: { previous: "Anterior", next: "Siguiente" },
  card: { from: "desde", askPrice: "Consultá el precio" },
} as const;

export const product = {
  questions: "¿Dudas?",
  askOnWhatsApp: "Preguntanos por WhatsApp",
  smellsLike: "A qué huele",
  description: "Descripción",
  similar: "Si te gusta, probá también",
  showMore: "Mostrar más",
  photo: (n: number) => `Ver foto ${n}`,
  /** Accessible name of a bar: "Duración: 3 de 5". */
  outOf: (label: string, value: number, max: number) =>
    `${label}: ${value} de ${max}`,
  percent: (label: string, value: number) => `${label}: ${value}%`,
  pyramid: {
    title: "Pirámide olfativa",
    lead: "Cómo evoluciona la fragancia en la piel, de las primeras notas al fondo.",
    flat: "Notas",
    whenPerceived: {
      TOP: "primeros minutos",
      MIDDLE: "1 a 3 horas",
      BASE: "el resto del día",
    },
  },
  traits: {
    title: "Carácter",
    longevity: "Duración",
    sillage: "Estela",
    intensity: "Intensidad",
    source: `Duración y estela según los votos de la comunidad; intensidad, evaluación propia de ${brand}.`,
  },
  facts: {
    idealIn: "Ideal en",
    moment: "Momento",
    dayAndNight: "Día y noche",
  },
  details: {
    title: "Ficha técnica",
    brand: "Marca",
    collection: "Línea",
    perfumers: (n: number) => plural(n, "Perfumista", "Perfumistas"),
    year: "Año",
    concentration: "Concentración",
    gender: "Género",
  },
  votes: {
    title: "Cuándo usarlo",
    seasons: "Estaciones",
    dayparts: "Momento del día",
  },
  purchase: {
    title: "Comprar",
    presentation: "Presentación",
    size: "Tamaño",
    whichOne: "¿Cuál me conviene?",
    addToCart: "Agregar al carrito",
    addVariant: (variant: string) => `Agregar al carrito · ${variant}`,
    noPrice: "Consultanos el precio por WhatsApp",
    variantDescription: {
      FULL_BOTTLE: "Sellado, con estuche.",
      DECANT: "Fraccionado en atomizador.",
    },
    added: "Agregado al carrito",
    addedDetail: (product: string, variant: string, qty: number) =>
      `${product} · ${variant} · ${units.count(qty)}`,
    seeCart: "Ver carrito",
  },
} as const;

export const cart = {
  title: "Tu carrito",
  drawerTitle: "Tu pedido",
  items: "Productos en tu carrito",
  summary: "Resumen",
  /** Accessible cart status: "Carrito: 2 unidades". */
  status: (n: number) => `Carrito: ${units.count(n)}`,
  total: (amount: string) => `Total: ${amount}`,
  subtotal: "Subtotal",
  continue: "Continuar",
  noCharge: `No se cobra acá: acordamos pago y entrega por WhatsApp (${city}, envío o retiro)`,
  empty: "Todavía no agregaste nada al carrito.",
  goToCatalog: "Ir al catálogo",
  keepBrowsing: "Seguir mirando el catálogo",
  remove: (product: string) => `Quitar ${product} del carrito`,
  removed: (product: string) => `Quitaste ${product}`,
  undo: "Deshacer",
  priceChanges: {
    title: "Actualizamos algunos precios",
    now: "ahora",
    dismiss: "Entendido, continuar",
  },
  unavailable: {
    title: (product: string) => `Sacamos "${product}" del carrito`,
    reasons: {
      inactive: "ya no está disponible",
      deleted: "ya no existe",
      unpublished: "ya no está a la venta",
    },
    detail: (variant: string, reason: string) => `${variant} ${reason}.`,
  },
} as const;

export const checkout = {
  title: "Tu pedido",
  stepsLabel: "Pasos",
  steps: ["Carrito", "Tus datos", "WhatsApp"],
  firstDecant: "¿Primera vez con decants?",
  firstDecantLink: "Mirá qué te conviene",
  formTitle: "Mandanos el pedido",
  formLead:
    "Solo necesitamos tu nombre y un teléfono. Pago y entrega los coordinamos en el chat.",
  shipping: "Envío",
  shippingValue: "A coordinar",
  total: "Total",
  checking: "Verificando tu carrito…",
  submitting: "Armando el pedido…",
  submit: "Enviar pedido por WhatsApp",
  submitNote: "No se cobra nada ahora. Se abre WhatsApp con el pedido escrito.",
  promises: {
    noPayment: "No pagás nada ahora.",
    original: "Todos los productos son originales.",
  },
  fields: {
    name: "Nombre y apellido",
    namePlaceholder: "Cómo te llamás",
    phone: "Tu WhatsApp",
    phonePlaceholder: "223 123 4567",
    phoneHelp: "Lo usamos solo para coordinar este pedido.",
    honeypot: "Empresa",
  },
  errors: {
    nameShort: "Poné tu nombre completo.",
    nameLong: "Nombre muy largo.",
    phoneShort: "Ese teléfono no parece completo.",
    phoneInvalid: "Revisá el teléfono: no parece un número argentino válido.",
    emptyCart: "Tu carrito está vacío.",
    generic: "No pudimos procesar el pedido. Probá de nuevo.",
    checkFields: "Revisá los datos marcados.",
    allUnavailable: "Ninguno de los productos de tu carrito sigue disponible.",
    someUnavailable:
      "Algunos productos de tu carrito ya no están disponibles. Los sacamos — revisá y reintentá.",
  },
} as const;

export const thanks = {
  title: "¡Listo! Tu pedido quedó guardado.",
  leadWithLink: "Mandanos el mensaje por WhatsApp y seguimos por ahí.",
  lead: "Escribinos por WhatsApp con el botón de abajo y seguimos por ahí.",
  orderNumber: "Número de pedido",
  numberCopied: "Número copiado",
  theNumber: "el número",
  reopen: "Abrir WhatsApp de nuevo",
  open: "Abrir WhatsApp",
  notOpened: "¿No se abrió? Tocá el botón. El mensaje ya está escrito.",
  next: "Qué sigue",
  steps: {
    saved: ["Pedido guardado", "Quedó registrado con los precios de hoy."],
    confirm: [
      "Te confirmamos por WhatsApp",
      "Revisamos disponibilidad y te respondemos.",
    ],
    payment: "Pago y entrega",
    paymentFallback: "Lo coordinamos por chat.",
  },
  message: "Tu mensaje",
  copyMessage: "Copiar mensaje",
  messageCopied: "Mensaje copiado",
  theMessage: "el mensaje",
  keepBrowsing: "Seguir viendo fragancias",
} as const;

export const errors = {
  title: "Algo salió mal",
  lead: "Tuvimos un problema al cargar esta página. Probá de nuevo y, si sigue pasando, escribinos por WhatsApp.",
  notFound: "No encontramos esta página",
  notFoundLead:
    "Puede que el link haya cambiado o que el producto ya no esté disponible.",
  notFoundCta: "Consultanos por WhatsApp",
} as const;

export const howToBuy = {
  lead: "Sin pagar online: armás el pedido acá y lo cerramos por WhatsApp.",
  steps: [
    {
      title: "Elegís tus fragancias",
      description:
        "Recorré el catálogo y elegí: decant para probar o frasco entero.",
    },
    {
      title: "Las sumás al carrito",
      description:
        "Sumá una o varias fragancias. Podés seguir mirando el catálogo antes de cerrar el pedido.",
    },
    {
      title: "Mandás el pedido por WhatsApp",
      description:
        "Dejás tu nombre y teléfono, guardamos el pedido con un número y se abre WhatsApp con el detalle listo para mandar. No pedimos datos de pago.",
    },
  ],
  /** Its description is the admin-editable shipping info. */
  lastStep: "Coordinamos entrega y pago",
  faqTitle: "Preguntas frecuentes",
  faqs: {
    original: { question: "¿Son originales?", answer: "Sí, todos." },
    decant: {
      question: "¿Qué es un decant?",
      answer:
        "Una porción del perfume original en un atomizador chico. Lo comparamos con el frasco entero en",
    },
    shipping: { question: "¿Hacen envíos?" },
    charge: {
      question: "¿La web cobra?",
      answer: "No. La web no cobra nada: el pago lo coordinamos por WhatsApp.",
    },
    change: {
      question: "¿Puedo cambiar el pedido?",
      answer: "Escribinos con tu número de pedido (por ejemplo, PM-0042).",
    },
  },
} as const;

export const contact = {
  lead: "Si buscás algo en particular o tenés una duda, escribinos.",
  whatsapp: (phone: string) => `WhatsApp · ${phone}`,
  orderTitle: "¿Ya hiciste un pedido?",
  orderBody:
    "Mencioná tu número (por ejemplo PM-0042) y lo encontramos más rápido.",
  howItWorks: "¿Cómo funciona la compra?",
} as const;

export const presentations = {
  title: "¿Frasco entero o decant?",
  lead: "Es el mismo perfume original. Lo que cambia es cuánto llevás y cómo viene.",
  cards: [
    {
      name: "Decant",
      description:
        "Una porción del perfume original pasada a un atomizador chico. Ideal para probar o para tener variedad.",
    },
    {
      name: "Frasco entero",
      description:
        "Tal cual sale de fábrica, sellado y en su caja. Para tu perfume de todos los días o para regalar.",
    },
  ],
  comparisonTitle: "Lado a lado",
  comparisonRow: "Característica",
  comparison: [
    {
      row: "Cantidad",
      decant: "Pocos ml (figura en cada producto)",
      bottle: "El tamaño del frasco (figura en cada producto)",
    },
    { row: "Precio por ml", decant: "Más alto", bottle: "Más bajo" },
    { row: "Cómo viene", decant: "Atomizador", bottle: "Sellado, con su caja" },
    {
      row: "Te sirve si",
      decant: "Querés probar sin gastar de más",
      bottle: "Ya sabés que te encanta, o es un regalo",
    },
  ],
  choicesTitle: "¿Cuál te conviene?",
  choices: [
    {
      situation: "Nunca lo probé",
      pick: "Un decant",
      reason:
        "Lo usás unos días y ves cómo evoluciona en tu piel antes de comprar el frasco.",
    },
    {
      situation: "Quiero varios para rotar",
      pick: "Decants",
      reason: "Probás varios aromas sin comprar un frasco de cada uno.",
    },
    {
      situation: "Ya es mi perfume de siempre",
      pick: "Frasco entero",
      reason: "Te sale más barato por ml.",
    },
    {
      situation: "Es para regalar",
      pick: "Frasco entero",
      reason: "Llega sellado y en su caja.",
    },
  ],
  faqTitle: "Preguntas",
  faqs: [
    {
      question: "¿El decant es original?",
      answer: "Sí, se pasa de un frasco original; no se diluye ni se mezcla.",
    },
    {
      question: "¿Dura lo mismo en la piel?",
      answer:
        "Sí, es el mismo líquido; la duración depende de la concentración, no del envase.",
    },
    {
      question: "Si me gusta, ¿después compro el frasco?",
      answer: "Escribinos por WhatsApp y te contamos si lo tenemos.",
    },
  ],
  next: {
    title: "¿Y qué es EDT, EDP o Parfum?",
    body: "Cuánto dura cada concentración",
  },
} as const;

export const concentrations = {
  title: "EDT, EDP, Parfum: ¿qué cambia?",
  lead: "La sigla indica cuánta esencia tiene el perfume. En general, más esencia = dura más en la piel.",
  tableTitle: "De más suave a más intenso",
  columns: [
    "Concentración",
    "% esencia aprox.",
    "Duración aprox.",
    "Ideal para",
  ],
  levels: [
    {
      name: "Eau Fraîche",
      essence: "1–3 %",
      duration: "1–2 h",
      ideal: "Después de la ducha o en días de calor",
    },
    {
      name: "Eau de Cologne",
      essence: "2–5 %",
      duration: "Unas 2 h",
      ideal: "Calor, deporte",
    },
    {
      name: "Eau de Toilette",
      essence: "5–15 %",
      duration: "3–5 h",
      ideal: "Uso diario",
    },
    {
      name: "Eau de Parfum",
      essence: "15–20 %",
      duration: "6–8 h",
      ideal: "Todo el día, salidas",
    },
    {
      name: "Parfum / Extrait de Parfum",
      essence: "20–30 % o más",
      duration: "8 h o más",
      ideal: "Noches, eventos",
    },
  ],
  tableNote:
    "Son valores aproximados: varían según la marca, la fórmula y tu piel.",
  notes: [
    {
      title: "¿Y Elixir, Intense o Absolu?",
      body: "No son una categoría oficial. Cada marca usa esos nombres para una versión más concentrada o más densa de su perfume, y la cifra exacta depende de la marca.",
    },
    {
      title: "Dura más no es lo mismo que se siente más",
      body: "Un Parfum suele quedarse más pegado a la piel. Para saber cuánto se proyecta, mirá “Duración” y “Estela” en la página de cada producto.",
    },
  ],
  tip: "Rociá en el pulso y el cuello, sin frotar. Con un decant podés ver cuánto dura en tu piel.",
  next: {
    title: "¿Frasco entero o decant?",
    body: "Cuál te conviene según lo que buscás",
  },
} as const;

/** Admin panel. */
const r2NotConfigured = "Cloudflare R2 todavía no está configurado.";

export const admin = {
  panel: "Panel",
  defaultName: "Admin",
  greeting: (name: string) => `Hola, ${name}`,
  justNow: "recién",
  all: "Todos",
  save: "Guardar",
  edit: "Editar",
  choose: "Elegir",
  add: "Agregar",
  /** Badge on a field prefilled from the reference catalogue. */
  auto: "Auto",
  unspecified: "Sin especificar",
  combobox: {
    search: "Buscar…",
    empty: "Sin resultados.",
    searching: "Buscando…",
    create: (name: string) => `Crear «${name}»`,
  },
  /** "3 de 12" rows shown. */
  shownOf: (shown: number, total: number) => `${shown} de ${total}`,
  noMatches: (things: string) =>
    `No hay ${things} que coincidan con la búsqueda.`,
  checkData: "Revisá los datos.",
  checkFields: "Revisá los campos marcados.",
  invalidData: "Datos inválidos.",
  nameRequired: "El nombre es obligatorio.",
  nameTooLong: "El nombre es muy largo.",
  unsaved: "Cambios sin guardar",
  discard: "Descartar",
  saved: "Guardado",
  maxChars: (max: number) => `No puede superar los ${max} caracteres.`,
  /** Plural of an order or product status label: "Pendientes". */
  plural: (label: string) => `${label}s`,
  nav: {
    home: "Inicio",
    orders: "Pedidos",
    products: "Productos",
    brands: "Marcas",
    settings: "Configuración",
    more: "Más",
    viewStore: "Ver la tienda",
    signOut: "Cerrar sesión",
    backToStore: "← Volver a la tienda",
  },
  login: {
    title: "Entrar al panel",
    email: "Email",
    password: "Contraseña",
    show: "Mostrar",
    hide: "Ocultar",
    submit: "Entrar",
    submitting: "Entrando...",
    checkEmail: "Revisá el email.",
    passwordMissing: "Escribí tu contraseña.",
    invalid: "Email o contraseña incorrectos.",
  },
  error: {
    lead: "Tuvimos un problema al cargar esta página. Probá de nuevo.",
    goToPanel: "Ir al panel",
  },
  dashboard: {
    toResolve: "Para resolver",
    pendingOrders: "Pedidos pendientes",
    oldestPending: (when: string) => `El más viejo: ${when}`,
    nothingPending: "Nada esperando confirmación",
    drafts: "Borradores",
    withoutImages: "Publicados sin foto",
    withoutVariants: "Publicados sin presentaciones activas",
    last7Days: "Pedidos de los últimos 7 días",
    last7DaysLead: "Según el estado actual de cada pedido.",
    received: "Pedidos recibidos",
    statusNow: (label: string) => `${label}s ahora`,
    confirmedTotal: "Total de confirmados y entregados (estado actual):",
    recent: "Pedidos recientes",
    recentLead: "Los últimos 5, con su estado actual.",
    columns: ["Pedido", "Cliente", "Items", "Estado", "Total", "Fecha"],
  },
  orders: {
    title: "Pedidos",
    one: "Pedido",
    heading: (number: string) => `Pedido ${number}`,
    summary: (pending: number, confirmed: number, delivered: number) =>
      `${pending} pendientes · ${confirmed} confirmados · ${delivered} entregados`,
    search: "Número o nombre",
    list: "Lista de pedidos",
    detail: "Detalle del pedido",
    things: "pedidos",
    none: "Todavía no entró ningún pedido.",
    back: "← Volver a pedidos",
    notFound: "Ese pedido ya no existe.",
    pick: "Elegí un pedido de la lista",
    cancelled: "Este pedido está cancelado.",
    customer: "Cliente",
    copyPhone: "Copiar teléfono",
    phoneCopied: "Teléfono copiado.",
    phoneCopyFailed: "No se pudo copiar el teléfono.",
    openChat: "Abrir chat",
    items: "Items",
    itemColumns: ["Producto", "Cant.", "Precio al pedir"],
    total: "Total",
    notes: "Notas del admin · solo las ve el panel",
    notesPlaceholder: "Ej: pagó por transferencia, retira el sábado...",
    saveNotes: "Guardar notas",
    notesSaved: "Notas guardadas.",
    statusUpdated: "Estado actualizado.",
    moveTo: (label: string) => `Pasar a ${label}`,
    cancel: "Cancelar pedido",
    invalidTransition: "Ese cambio de estado no está permitido.",
  },
  brands: {
    title: "Marcas",
    lead: "El dataset trae la marca en formato slug (lancome, jean-paul-gaultier): corregí acá el nombre que se muestra en la tienda.",
    search: "Buscar marca o slug",
    uncorrected: (n: number) =>
      `${n} ${plural(n, "marca muestra", "marcas muestran")} el slug en lugar del nombre.`,
    showAll: "Ver todas",
    showOnly: "Ver solo esas",
    things: "marcas",
    none: "Todavía no hay productos con marca asignada.",
    nameOf: (slug: string) => `Nombre de ${slug}`,
    countryOf: (slug: string) => `País de ${slug}`,
    columns: ["Slug", "Nombre", "País", "Productos"],
    updated: "Marca actualizada.",
  },
  settings: {
    title: "Configuración",
    lead: "Número de WhatsApp, textos de la marca y redes.",
    saved: "Configuración guardada.",
    whatsapp: "WhatsApp",
    number: "Número",
    numberHint: "Con código de país y de área, ej. +54 9 223 616 3910.",
    template: "Plantilla del mensaje",
    templateMissing: "Escribí la plantilla del mensaje.",
    templateLong: "La plantilla es muy larga.",
    placeholdersTitle: "Variables disponibles (tocá una para agregarla)",
    placeholders: {
      brand: "Nombre de la marca",
      items: "Cada producto del pedido, uno por línea",
      total: "Total del pedido",
      name: "Nombre del cliente",
      number: "Número de pedido, ej. PM-0001",
    },
    missingDetail: (items: string, total: string) =>
      `La plantilla no tiene ${items} ni ${total}`,
    missingDetailBody:
      "El pedido se crea igual, pero el mensaje de WhatsApp no va a mostrar el detalle. Si fue sin querer, agregalos de nuevo.",
    social: "Redes sociales",
    instagram: "Instagram",
    instagramHint: "Sin arroba, ej. parfam_mdq",
    store: "Tienda",
    shipping: "Info de envío",
    shippingHint:
      "Se muestra en el checkout, Cómo comprar, Contacto y la pantalla de gracias.",
    seo: "SEO",
    seoTitle: "Título por defecto",
    seoTitleHint: (length: number) =>
      `${length}/70 · El que usan Google y las redes en cualquier página que no defina uno propio.`,
    seoDescription: "Descripción por defecto",
    noTitle: "Sin título",
    noDescription: "Sin descripción",
    preview: "Vista previa del mensaje",
    previewTitle: "Así lo recibís",
    previewTo: (number: string) => `a wa.me/${number}`,
    /** Made-up order for the message preview. */
    sample: {
      brand: "Casa Ejemplo",
      customer: "Lucía Pérez",
      items: [
        { productName: "Eau de Prueba", variantLabel: "Decant 10 ml" },
        { productName: "Noche Clara", variantLabel: "Frasco entero" },
      ],
    },
  },
  products: {
    title: "Productos",
    one: "Producto",
    new: "Nuevo producto",
    newCrumb: "Nuevo",
    summary: (published: number, drafts: number) =>
      `${published} publicados · ${drafts} en borrador`,
    search: "Buscar producto o marca",
    things: "productos",
    none: "Todavía no cargaste ningún producto.",
    tapPrice: "Tocá un precio para cambiarlo.",
    columns: ["Producto", "Presentaciones", "Ficha", "Estado", "Visible"],
    noActiveVariants: "Sin presentaciones activas",
    /** "Decant 5 · 10 ml". */
    decantSizes: (sizes: string) => `Decant ${sizes} ml`,
    sheet: (done: number, total: number) => `Ficha: ${done} de ${total}`,
    sheetParts: {
      variant: "presentación",
      description: "descripción",
      photo: "foto",
    },
    missing: (parts: string) => `Falta ${parts}`,
    complete: "Completa",
    publishRule:
      "Para publicar un producto hace falta al menos una presentación activa y la descripción. La foto es recomendada, no obligatoria.",
    visible: (name: string) => `Visible en la tienda: ${name}`,
    editNamed: (name: string) => `Editar ${name}`,
    moreActions: (name: string) => `Más acciones para ${name}`,
    duplicate: "Duplicar",
    duplicated: "Producto duplicado.",
    delete: "Eliminar",
    deleted: "Producto eliminado.",
    deleteTitle: (name: string) => `¿Eliminar “${name}”?`,
    deleteBody:
      "Esta acción no se puede deshacer. El producto se va a borrar del catálogo; los pedidos ya hechos con él no se ven afectados.",
    cancel: "Cancelar",
    ok: "OK",
    price: (product: string, variant: string) =>
      `Precio: ${product} ${variant}`,
    changePrice: (product: string, variant: string) =>
      `Cambiar precio: ${product} ${variant}`,
    variantActive: (product: string, variant: string) =>
      `Presentación activa: ${product} ${variant}`,
    checkPrice: "Revisá el precio.",
    preview: "Vista previa",
    toDraft: "Pasar a borrador",
    publish: "Publicar",
    published: "Producto publicado.",
    draftSaved: "Borrador guardado.",
    start: "Buscá la fragancia arriba para arrancar, o cargala a mano.",
    reference: {
      title: "Buscar en el catálogo de referencia",
      description:
        "Más de 140.000 fragancias. Al elegir una se precargan notas, acordes y perfil.",
      unlink: "Desvincular",
      adopted:
        "Ficha precargada desde el catálogo de referencia. Revisá y corregí lo que haga falta.",
      viewOnFragrantica: "Ver en Fragrantica",
      modeLabel: "Cómo cargar el producto",
      modes: {
        reference: [
          "Buscar en la referencia",
          "Precarga notas, acordes y perfil.",
        ],
        blank: ["Empezar de cero", "Cargás todos los datos a mano."],
      },
      search: "Escribí el nombre o la marca",
      /** "8 coincidencias", or "8+ coincidencias" when the list is capped. */
      matches: (n: number, capped: boolean) =>
        `${n}${capped ? "+" : ""} ${plural(n, "coincidencia", "coincidencias")}`,
      alreadyHave: "Ya lo tenés",
      noNotes: "Sin notas",
      notFound: (query: string) => `No encontramos «${query}» en el catálogo`,
      notFoundBody:
        "Buscala en Fragrantica para ver sus notas y cargala a mano acá abajo.",
      searchFragrantica: "Buscar en Fragrantica",
      manual: "Cargar a mano",
      notInCatalog: "¿No está en el catálogo?",
      manualLink: "Cargalo a mano",
      notes: (names: string) => `Notas: ${names}`,
      useData: "Usar estos datos",
      prefilled: (name: string) => `Precargamos la ficha desde «${name}».`,
      existing: (name: string) => `Ya lo tenés cargado como «${name}».`,
      openExisting: "Abrir el existente",
      unlinked:
        "Desvinculamos la referencia y limpiamos los datos de la comunidad.",
      pictureFailed:
        "No pudimos traer la foto de referencia; podés subirla a mano.",
    },
    fragrance: {
      title: "Ficha de la fragancia",
      prefilledFrom: (name: string) =>
        `Precargada desde «${name}». Revisá y corregí lo que haga falta.`,
      blank: "Cargala a mano: ningún campo viene precargado.",
      name: "Nombre",
      namePlaceholder: "Sauvage Elixir",
      year: "Año",
      concentration: "Concentración",
      concentrationHint: "El dataset no la trae: va a mano.",
      gender: "Género",
      description: "Descripción para el cliente",
      descriptionHint:
        "Escribila vos: el texto del catálogo de referencia está en inglés y no se publica.",
      descriptionPlaceholder: "Cómo huele, cuánto dura, cuándo usarlo…",
      referenceText:
        "Ver el texto en inglés de la referencia (interno, no se publica)",
      accords: "Acordes",
      accordIntensity: (name: string) => `Intensidad del acorde ${name}`,
      removeAccord: (name: string) => `Quitar el acorde ${name}`,
      accordSearch: "Buscar acorde…",
      accordEmpty: "No hay ningún acorde con ese nombre.",
      brand: "Marca",
      newBrand: (name: string) => `Se va a crear la marca «${name}».`,
      brandSearch: "Buscar o escribir la marca",
      brandEmpty:
        "Ninguna marca con ese nombre. Escribila entera para crearla.",
      perfumer: "Perfumista",
      removePerfumer: (name = "este perfumista") => `Quitar a ${name}`,
      perfumerSearch: "Buscar perfumista…",
      perfumerEmpty: "Ninguno con ese nombre.",
    },
    pyramid: {
      alreadyIn: (note: string, level: string) =>
        `«${note}» ya está en ${level.toLowerCase()}.`,
      alreadyListed: (note: string) => `«${note}» ya está en la lista.`,
      intensity: (note: string) => `Intensidad de ${note}`,
      remove: (note: string) => `Quitar ${note}`,
      pyramid: "Pirámide",
      flat: "Lista sin niveles",
      notes: "Notas",
      search: "Buscar nota…",
      empty: "No hay ninguna nota con ese nombre.",
    },
    profile: {
      title: "Perfil",
      votes: (n: number) => `Votos de la comunidad: ${n}`,
      collection: "Colección",
      collectionPlaceholder: "Sauvage",
      longevity: "Duración (longevidad)",
      sillage: "Estela (sillage)",
      intensity: "Intensidad",
    },
    seo: {
      title: "SEO y enlace",
      description:
        "Si los dejás vacíos, la tienda usa el nombre y la descripción del producto.",
      slug: "Dirección del producto",
      slugHint: "Se arma sola con la marca y el nombre si la dejás vacía.",
      slugPlaceholder: "dior-sauvage-elixir",
      sourceUrl: "Link de Fragrantica",
      sourceUrlHint:
        "Referencia interna, por si hay que volver a mirar la ficha original.",
      sourceUrlPlaceholder: "https://www.fragrantica.com/perfume/…",
      seoTitle: "Título SEO",
      seoDescription: "Descripción SEO",
    },
    variants: {
      title: "Presentaciones y precios",
      description:
        "No hay stock: si algo no está disponible, lo desactivás y deja de verse en la tienda.",
      columns: ["Tipo", "Tamaño", "Precio (ARS)", "SKU", "Disponible"],
      add: "Agregar presentación",
      size: "Tamaño en mililitros",
      price: "Precio en pesos",
      skuPlaceholder: "SKU (opcional)",
      sku: "SKU de esta presentación",
      active: "Activa",
      hidden: "Oculta",
      remove: "Eliminar esta presentación",
    },
    images: {
      title: "Fotos",
      description:
        "Fotos propias. Las imágenes de Fragrantica son referencia interna y no se publican.",
      r2Missing:
        "La subida de fotos se habilita cuando estén las credenciales de Cloudflare R2.",
      drop: "Arrastrá las fotos acá o hacé click para elegirlas",
      /** "JPG, PNG, WEBP o AVIF · hasta 8 MB por foto". */
      formats: (formats: string, mb: number) =>
        `${formats} · hasta ${mb} MB por foto`,
      importing: "Importando foto de referencia…",
      main: "Principal",
      moveLeft: "Mover a la izquierda",
      markMain: "Marcar como principal",
      remove: "Eliminar imagen",
      moveRight: "Mover a la derecha",
      uploadFailed: (file: string) =>
        `No pudimos subir "${file}". Probá de nuevo.`,
      rejected: (file: string, reason = "archivo inválido") =>
        `"${file}" no se pudo agregar: ${reason}`,
      r2NotConfigured,
      r2NotConfiguredAsk: `${r2NotConfigured} Avisale al equipo para cargar las credenciales.`,
      invalid: "Esa imagen no es válida.",
      formatNotAllowed: "Ese formato de imagen no está permitido.",
      tooLarge: (mb: number) => `La imagen no puede pesar más de ${mb} MB.`,
      alreadySaved: "Esa imagen ya está guardada en un producto.",
      invalidReference: "Esa referencia no es válida.",
      referenceTooLarge: "La foto de referencia pesa más de lo permitido.",
      referenceNotImage: "La foto de referencia no es una imagen válida.",
      fragranticaUnreachable:
        "No pudimos conectarnos con Fragrantica. Probá de nuevo.",
      fragranticaNoPhoto: "Fragrantica no tiene esa foto disponible.",
      downloadFailed:
        "No pudimos descargar la foto de referencia. Probá de nuevo.",
    },
    errors: {
      productGone: "Ese producto ya no existe.",
      referenceGone: "Esa fragancia ya no está en el catálogo de referencia.",
      referenceMissing: "La fragancia de referencia ya no existe.",
      alreadyLoaded: (name: string) =>
        `Esa fragancia ya está cargada en «${name}».`,
      noteTooShort: "El nombre de la nota es muy corto.",
      noteInvalid: "Ese nombre no sirve como nota.",
      perfumerTooShort: "El nombre del perfumista es muy corto.",
      perfumerInvalid: "Ese nombre no sirve como perfumista.",
      notesGone: "Alguna de las notas ya no existe.",
      accordsGone: "Alguno de los acordes ya no existe.",
      perfumersGone: "Alguno de los perfumistas ya no existe.",
      variantGone: "Esa presentación ya no existe.",
      noActiveVariant:
        "No tiene ninguna presentación activa: no se puede publicar.",
      noDescription: "Le falta la descripción: no se puede publicar.",
      lastActiveVariant:
        "Es la única presentación activa de un producto publicado: pasalo a borrador primero.",
    },
    validation: {
      enterPrice: "Poné un precio.",
      priceFormat: "Usá sólo números, con hasta dos decimales.",
      pricePositive: "El precio tiene que ser mayor a cero.",
      longevityRange: "La longevidad va de 1 a 5.",
      sillageRange: "La estela va de 1 a 4.",
      twoDecimals: "Hasta dos decimales.",
      wholeMl: "Los mililitros van sin decimales.",
      minMl: `Tiene que ser al menos ${units.ml(1)}.`,
      maxMl: "¿Más de un litro? Revisá el dato.",
      brandRequired: "La marca es obligatoria.",
      fullUrl: "Pegá un link completo (https://…).",
      yearTooOld: "Año demasiado antiguo.",
      yearTooNew: (max: number) => `El año no puede pasar de ${max}.`,
      slugFormat: "Sólo minúsculas, números y guiones.",
      notePositions:
        "Todas las notas necesitan una posición (salida, corazón, fondo) o ninguna.",
      duplicateAccord: "Ese acorde ya está cargado.",
      testerRetired:
        "Los testers ya no se venden: elegí frasco entero o decant.",
      duplicateVariant: (kind: string, sizeMl: number | null) =>
        `Ya cargaste ${kind}${sizeMl ? ` de ${units.ml(sizeMl)}` : ""}.`,
      publishNeedsVariant:
        "Para publicarlo necesitás al menos una presentación activa con precio.",
      publishNeedsDescription: "Escribí la descripción antes de publicarlo.",
      onePrimaryImage: "Marcá una (y sólo una) foto como principal.",
    },
    publishPanel: {
      title: "Para publicar",
      requirements: (done: number, total: number) =>
        `Requisitos: ${done} de ${total}`,
      checklist: {
        nameAndBrand: "Nombre y marca",
        activeVariant: "Una presentación activa",
        description: "Descripción",
      },
      descriptionLength: (n: number) => `${n} caracteres de descripción`,
      noVariants: "Todavía no cargaste presentaciones.",
      visibleVariants: (active: number, total: number) =>
        `${active} de ${total} ${plural(total, "presentación se va", "presentaciones se van")} a ver en la tienda`,
      importingPicture: "Trayendo la foto de referencia…",
      viewReference: "Ver la referencia en Fragrantica",
      featured: "Destacado",
      sectionsLabel: "Secciones",
      sections: {
        "#basicos": "Datos básicos",
        "#fotos": "Fotos",
        "#precios": "Precios",
        "#descripcion": "Descripción",
        "#perfil": "Perfil",
        "#mas-datos": "Más datos",
      },
    },
  },
} as const;
