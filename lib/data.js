// ============================================================================
//  CAPA DE DATOS MOCK · Voyentra
//  Prototipo visual. Sin backend. Datos realistas de agencia de viajes.
// ============================================================================

export const AGENCY = {
  name: "Voyentra",
  tagline: "Travel Experiences",
  email: "comercial@voyentra.com",
  phone: "+54 11 5555-2020",
  address: "Av. del Libertador 4500, Buenos Aires",
};

export const CURRENT_USER = {
  name: "Lucía Méndez",
  role: "Gerente Comercial",
  email: "lucia.mendez@voyentra.com",
  initials: "LM",
};

export const VENDEDORES = [
  { id: "v1", nombre: "Sofía Bianchi", iniciales: "SB", color: "bg-sky2-500", rol: "Senior Advisor", email: "sofia@voyentra.com", oportunidades: 24, cotizaciones: 41, ventas: 17, conversion: 41, respuesta: "8 min", ingresos: 96400 },
  { id: "v2", nombre: "Valentina Ruiz", iniciales: "VR", color: "bg-gold-500", rol: "Travel Advisor", email: "valentina@voyentra.com", oportunidades: 19, cotizaciones: 33, ventas: 14, conversion: 42, respuesta: "11 min", ingresos: 81200 },
  { id: "v3", nombre: "Martina Sosa", iniciales: "MS", color: "bg-emerald-500", rol: "Travel Advisor", email: "martina@voyentra.com", oportunidades: 21, cotizaciones: 28, ventas: 11, conversion: 39, respuesta: "14 min", ingresos: 64500 },
  { id: "v4", nombre: "Carla Domínguez", iniciales: "CD", color: "bg-violet-500", rol: "Junior Advisor", email: "carla@voyentra.com", oportunidades: 16, cotizaciones: 22, ventas: 8, conversion: 36, respuesta: "19 min", ingresos: 42300 },
  { id: "v5", nombre: "Matías Herrera", iniciales: "MH", color: "bg-rose-500", rol: "Travel Advisor", email: "matias@voyentra.com", oportunidades: 18, cotizaciones: 26, ventas: 12, conversion: 46, respuesta: "9 min", ingresos: 70100 },
];

export const DESTINOS = [
  { id: "d1", nombre: "Punta Cana", pais: "Rep. Dominicana", region: "Caribe", emoji: "🏝️", cotizadas: 38, vendidas: 16, precioDesde: 1290 },
  { id: "d2", nombre: "Río de Janeiro", pais: "Brasil", region: "Brasil", emoji: "🌅", cotizadas: 31, vendidas: 14, precioDesde: 890 },
  { id: "d3", nombre: "Búzios", pais: "Brasil", region: "Brasil", emoji: "⛵", cotizadas: 18, vendidas: 7, precioDesde: 760 },
  { id: "d4", nombre: "Angra dos Reis", pais: "Brasil", region: "Brasil", emoji: "🐠", cotizadas: 12, vendidas: 4, precioDesde: 820 },
  { id: "d5", nombre: "Cancún", pais: "México", region: "Caribe", emoji: "🌊", cotizadas: 27, vendidas: 11, precioDesde: 1390 },
  { id: "d6", nombre: "Madrid", pais: "España", region: "Europa", emoji: "🏛️", cotizadas: 22, vendidas: 9, precioDesde: 1650 },
  { id: "d7", nombre: "Europa Clásica", pais: "Multidestino", region: "Europa", emoji: "🗼", cotizadas: 19, vendidas: 6, precioDesde: 2480 },
  { id: "d8", nombre: "Bariloche", pais: "Argentina", region: "Nacionales", emoji: "🏔️", cotizadas: 24, vendidas: 13, precioDesde: 540 },
  { id: "d9", nombre: "Caribe Premium", pais: "Multidestino", region: "Caribe", emoji: "🍹", cotizadas: 15, vendidas: 5, precioDesde: 1890 },
];

export const CLIENTES = [
  {
    id: "c1", nombre: "Evelyn Rodríguez", iniciales: "ER", telefono: "+54 9 11 6123-4501", email: "evelyn.rodriguez@gmail.com",
    canal: "WhatsApp", ultimoDestino: "Punta Cana", cotizaciones: 4, totalComprado: 5380, estado: "Cliente activo",
    ciudad: "Buenos Aires", desde: "Mar 2024", vendedor: "v1", etiquetas: ["Familia", "All Inclusive"],
    notas: "Viaja en familia (4 pax). Prefiere all inclusive y vuelos directos. Cumpleaños en septiembre.",
  },
  {
    id: "c2", nombre: "Gerardo López", iniciales: "GL", telefono: "+54 9 11 6200-7788", email: "gerardo.lopez@outlook.com",
    canal: "Instagram", ultimoDestino: "Europa Clásica", cotizaciones: 2, totalComprado: 0, estado: "En seguimiento",
    ciudad: "Córdoba", desde: "Ene 2025", vendedor: "v2", etiquetas: ["Luna de miel"],
    notas: "Luna de miel para octubre. Presupuesto flexible, busca experiencias premium.",
  },
  {
    id: "c3", nombre: "Sebastián Morales", iniciales: "SM", telefono: "+54 9 11 6342-1190", email: "seba.morales@gmail.com",
    canal: "WhatsApp", ultimoDestino: "Cancún", cotizaciones: 3, totalComprado: 2790, estado: "Cliente activo",
    ciudad: "Rosario", desde: "Nov 2024", vendedor: "v5", etiquetas: ["Pareja", "Caribe"],
    notas: "Le interesa Caribe en general. Sensible al precio, busca buenas promos.",
  },
  {
    id: "c4", nombre: "Camila Fernández", iniciales: "CF", telefono: "+54 9 11 6411-9032", email: "camifernandez@gmail.com",
    canal: "Facebook", ultimoDestino: "Río de Janeiro", cotizaciones: 5, totalComprado: 4120, estado: "Cliente VIP",
    ciudad: "Buenos Aires", desde: "Jul 2023", vendedor: "v1", etiquetas: ["VIP", "Frecuente"],
    notas: "Clienta frecuente. Viaja 2-3 veces por año. Alta fidelidad, recomienda mucho.",
  },
  {
    id: "c5", nombre: "Martín Acosta", iniciales: "MA", telefono: "+54 9 11 6588-3344", email: "martin.acosta@empresa.com",
    canal: "Web", ultimoDestino: "Madrid", cotizaciones: 1, totalComprado: 0, estado: "Nuevo lead",
    ciudad: "Mendoza", desde: "May 2025", vendedor: "v3", etiquetas: ["Corporativo"],
    notas: "Viaje de negocios + extensión de placer. Necesita factura A. Primer contacto.",
  },
  {
    id: "c6", nombre: "Florencia Vega", iniciales: "FV", telefono: "+54 9 11 6712-5566", email: "flor.vega@gmail.com",
    canal: "Instagram", ultimoDestino: "Bariloche", cotizaciones: 2, totalComprado: 1620, estado: "Cliente activo",
    ciudad: "La Plata", desde: "Feb 2025", vendedor: "v4", etiquetas: ["Nacionales", "Ski"],
    notas: "Le interesa la temporada de ski. Grupo de amigos (6 pax).",
  },
  {
    id: "c7", nombre: "Diego Paredes", iniciales: "DP", telefono: "+54 9 11 6834-7711", email: "diego.paredes@gmail.com",
    canal: "WhatsApp", ultimoDestino: "Búzios", cotizaciones: 1, totalComprado: 0, estado: "En seguimiento",
    ciudad: "Buenos Aires", desde: "Abr 2025", vendedor: "v2", etiquetas: ["Pareja"],
    notas: "Escapada romántica de fin de semana largo.",
  },
];

export const ETAPAS = [
  { id: "nuevo", nombre: "Nuevo lead", color: "bg-slate-400", soft: "bg-slate-50 text-slate-600 border-slate-200" },
  { id: "contactado", nombre: "Contactado", color: "bg-sky2-400", soft: "bg-sky2-50 text-sky2-700 border-sky2-200" },
  { id: "cotizacion", nombre: "Cotización pendiente", color: "bg-amber-400", soft: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "propuesta", nombre: "Propuesta enviada", color: "bg-violet-400", soft: "bg-violet-50 text-violet-700 border-violet-200" },
  { id: "seguimiento", nombre: "Seguimiento", color: "bg-gold-400", soft: "bg-gold-50 text-gold-700 border-gold-200" },
  { id: "vendido", nombre: "Vendido", color: "bg-emerald-500", soft: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: "perdido", nombre: "Perdido", color: "bg-rose-400", soft: "bg-rose-50 text-rose-700 border-rose-200" },
];

export const OPORTUNIDADES = [
  { id: "o1", cliente: "c1", clienteNombre: "Evelyn Rodríguez", destino: "Punta Cana", fechaViaje: "12 Sep 2025", vendedor: "v1", monto: 5380, etapa: "vendido", pax: 4, canal: "WhatsApp", ultimaActividad: "Hace 2 días", creada: "28 Ago 2025", prioridad: "alta" },
  { id: "o2", cliente: "c2", clienteNombre: "Gerardo López", destino: "Europa Clásica", fechaViaje: "05 Oct 2025", vendedor: "v2", monto: 6240, etapa: "propuesta", pax: 2, canal: "Instagram", ultimaActividad: "Hace 5 horas", creada: "01 Sep 2025", prioridad: "alta" },
  { id: "o3", cliente: "c3", clienteNombre: "Sebastián Morales", destino: "Cancún", fechaViaje: "20 Nov 2025", vendedor: "v5", monto: 2790, etapa: "seguimiento", pax: 2, canal: "WhatsApp", ultimaActividad: "Hace 1 día", creada: "30 Ago 2025", prioridad: "media" },
  { id: "o4", cliente: "c5", clienteNombre: "Martín Acosta", destino: "Madrid", fechaViaje: "15 Nov 2025", vendedor: "v3", monto: 3450, etapa: "nuevo", pax: 1, canal: "Web", ultimaActividad: "Hace 30 min", creada: "06 Sep 2025", prioridad: "media" },
  { id: "o5", cliente: "c4", clienteNombre: "Camila Fernández", destino: "Río de Janeiro", fechaViaje: "28 Dic 2025", vendedor: "v1", monto: 4120, etapa: "vendido", pax: 3, canal: "Facebook", ultimaActividad: "Hace 3 días", creada: "22 Ago 2025", prioridad: "alta" },
  { id: "o6", cliente: "c6", clienteNombre: "Florencia Vega", destino: "Bariloche", fechaViaje: "10 Jul 2025", vendedor: "v4", monto: 1620, etapa: "contactado", pax: 6, canal: "Instagram", ultimaActividad: "Hace 4 horas", creada: "04 Sep 2025", prioridad: "media" },
  { id: "o7", cliente: "c7", clienteNombre: "Diego Paredes", destino: "Búzios", fechaViaje: "18 Oct 2025", vendedor: "v2", monto: 1480, etapa: "cotizacion", pax: 2, canal: "WhatsApp", ultimaActividad: "Hace 6 horas", creada: "05 Sep 2025", prioridad: "baja" },
  { id: "o8", cliente: "c3", clienteNombre: "Sebastián Morales", destino: "Punta Cana", fechaViaje: "02 Feb 2026", vendedor: "v5", monto: 3120, etapa: "cotizacion", pax: 2, canal: "WhatsApp", ultimaActividad: "Hace 2 horas", creada: "06 Sep 2025", prioridad: "media" },
  { id: "o9", cliente: "c2", clienteNombre: "Gerardo López", destino: "Cancún", fechaViaje: "12 Ene 2026", vendedor: "v2", monto: 2950, etapa: "perdido", pax: 2, canal: "Instagram", ultimaActividad: "Hace 8 días", creada: "20 Ago 2025", prioridad: "baja", motivoPerdida: "Eligió otra agencia" },
  { id: "o10", cliente: "c4", clienteNombre: "Camila Fernández", destino: "Caribe Premium", fechaViaje: "14 Mar 2026", vendedor: "v1", monto: 5640, etapa: "seguimiento", pax: 2, canal: "Facebook", ultimaActividad: "Hace 1 día", creada: "03 Sep 2025", prioridad: "alta" },
  { id: "o11", cliente: "c6", clienteNombre: "Florencia Vega", destino: "Bariloche", fechaViaje: "22 Ago 2025", vendedor: "v4", monto: 1340, etapa: "propuesta", pax: 4, canal: "Instagram", ultimaActividad: "Hace 7 horas", creada: "02 Sep 2025", prioridad: "media" },
  { id: "o12", cliente: "c1", clienteNombre: "Evelyn Rodríguez", destino: "Cancún", fechaViaje: "05 Abr 2026", vendedor: "v1", monto: 3890, etapa: "nuevo", pax: 4, canal: "WhatsApp", ultimaActividad: "Hace 1 hora", creada: "06 Sep 2025", prioridad: "media" },
];

export const PRIORIDADES = {
  alta: { label: "Alta", clase: "bg-rose-50 text-rose-600 border-rose-200" },
  media: { label: "Media", clase: "bg-amber-50 text-amber-600 border-amber-200" },
  baja: { label: "Baja", clase: "bg-slate-50 text-slate-500 border-slate-200" },
};

export const CANALES = {
  WhatsApp: { icon: "whatsapp", color: "text-emerald-600", bg: "bg-emerald-50", dot: "bg-emerald-500" },
  Facebook: { icon: "facebook", color: "text-sky2-700", bg: "bg-sky2-50", dot: "bg-sky2-600" },
  Instagram: { icon: "instagram", color: "text-rose-600", bg: "bg-rose-50", dot: "bg-rose-500" },
  Web: { icon: "globe", color: "text-violet-600", bg: "bg-violet-50", dot: "bg-violet-500" },
};

export const CONVERSACIONES = [
  {
    id: "cv1", cliente: "Evelyn Rodríguez", iniciales: "ER", canal: "WhatsApp", estado: "ia",
    ultimoMensaje: "Perfecto, seríamos 4 personas y queremos all inclusive 🏖️", hora: "10:42", noLeidos: 0, vendedor: null,
    destino: "Punta Cana", clienteId: "c1",
    mensajes: [
      { de: "cliente", texto: "Hola! Quería consultar por un paquete a Punta Cana para septiembre", hora: "10:30" },
      { de: "ia", texto: "¡Hola Evelyn! 👋 Soy la asistente de Voyentra. Con gusto te ayudo. ¿Para cuántas personas sería el viaje?", hora: "10:31" },
      { de: "cliente", texto: "Seríamos 4, dos adultos y dos niños", hora: "10:33" },
      { de: "ia", texto: "¡Genial! ¿Tenés fechas tentativas de salida y cuántas noches te gustaría quedarte?", hora: "10:34" },
      { de: "cliente", texto: "Del 12 al 19 de septiembre, 7 noches", hora: "10:38" },
      { de: "ia", texto: "Perfecto. ¿Preferís régimen all inclusive y vuelo directo? Así te armo la mejor opción.", hora: "10:40" },
      { de: "cliente", texto: "Perfecto, seríamos 4 personas y queremos all inclusive 🏖️", hora: "10:42" },
    ],
  },
  {
    id: "cv2", cliente: "Gerardo López", iniciales: "GL", canal: "Instagram", estado: "vendedor",
    ultimoMensaje: "Me encantó la opción premium, ¿incluye los traslados?", hora: "09:18", noLeidos: 2, vendedor: "v2",
    destino: "Europa Clásica", clienteId: "c2",
    mensajes: [
      { de: "cliente", texto: "Hola, vi su publicación de Europa. Estamos planeando la luna de miel", hora: "08:50" },
      { de: "ia", texto: "¡Felicitaciones! 🥂 Te derivo con Valentina, nuestra especialista en Europa.", hora: "08:51" },
      { de: "vendedor", texto: "Hola Gerardo! Soy Valentina. ¿Qué fechas tienen pensadas y cuántos días?", hora: "08:55", autor: "Valentina Ruiz" },
      { de: "cliente", texto: "Octubre, unos 12 días. París, Roma y Venecia idealmente", hora: "09:05" },
      { de: "vendedor", texto: "Excelente combinación 😍 Te preparo una propuesta premium con hoteles 4★ céntricos.", hora: "09:10", autor: "Valentina Ruiz" },
      { de: "cliente", texto: "Me encantó la opción premium, ¿incluye los traslados?", hora: "09:18" },
    ],
  },
  {
    id: "cv3", cliente: "Sebastián Morales", iniciales: "SM", canal: "WhatsApp", estado: "nuevo",
    ultimoMensaje: "Hola, tienen algo para Cancún en noviembre?", hora: "11:05", noLeidos: 1, vendedor: null,
    destino: "Cancún", clienteId: "c3",
    mensajes: [
      { de: "cliente", texto: "Hola, tienen algo para Cancún en noviembre?", hora: "11:05" },
    ],
  },
  {
    id: "cv4", cliente: "Martín Acosta", iniciales: "MA", canal: "Web", estado: "vendedor",
    ultimoMensaje: "Necesito factura A y salida desde Mendoza", hora: "Ayer", noLeidos: 0, vendedor: "v3",
    destino: "Madrid", clienteId: "c5",
    mensajes: [
      { de: "cliente", texto: "Buenas, consulto por un viaje a Madrid combinando negocios y unos días de placer", hora: "Ayer 16:20" },
      { de: "vendedor", texto: "Hola Martín, soy Martina. Con gusto. ¿Salís desde Mendoza?", hora: "Ayer 16:35", autor: "Martina Sosa" },
      { de: "cliente", texto: "Necesito factura A y salida desde Mendoza", hora: "Ayer 16:40" },
    ],
  },
  {
    id: "cv5", cliente: "Camila Fernández", iniciales: "CF", canal: "Facebook", estado: "cerrado",
    ultimoMensaje: "¡Gracias! Quedó todo perfecto, nos vemos en diciembre ✨", hora: "Lun", noLeidos: 0, vendedor: "v1",
    destino: "Río de Janeiro", clienteId: "c4",
    mensajes: [
      { de: "cliente", texto: "Hola Sofi! Confirmamos Río para fin de año 🎉", hora: "Lun 12:00" },
      { de: "vendedor", texto: "¡Buenísimo Cami! Ya te envío la confirmación y los vouchers.", hora: "Lun 12:15", autor: "Sofía Bianchi" },
      { de: "cliente", texto: "¡Gracias! Quedó todo perfecto, nos vemos en diciembre ✨", hora: "Lun 12:30" },
    ],
  },
  {
    id: "cv6", cliente: "Florencia Vega", iniciales: "FV", canal: "Instagram", estado: "ia",
    ultimoMensaje: "Seríamos 6 amigos para la semana de ski", hora: "10:55", noLeidos: 0, vendedor: null,
    destino: "Bariloche", clienteId: "c6",
    mensajes: [
      { de: "cliente", texto: "Hola! Buscamos paquete a Bariloche para julio, temporada de ski", hora: "10:48" },
      { de: "ia", texto: "¡Hola Florencia! Ideal para esta época ⛷️ ¿Cuántas personas viajan?", hora: "10:49" },
      { de: "cliente", texto: "Seríamos 6 amigos para la semana de ski", hora: "10:55" },
    ],
  },
];

export const ESTADOS_CONVERSACION = {
  nuevo: { label: "Nuevo", clase: "bg-sky2-50 text-sky2-700 border-sky2-200", dot: "bg-sky2-500" },
  ia: { label: "Atendido por IA", clase: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500" },
  vendedor: { label: "Derivado a vendedor", clase: "bg-gold-50 text-gold-700 border-gold-200", dot: "bg-gold-500" },
  cerrado: { label: "Cerrado", clase: "bg-slate-100 text-slate-500 border-slate-200", dot: "bg-slate-400" },
};

export const COTIZACIONES = [
  { id: "COT-1042", cliente: "Evelyn Rodríguez", clienteId: "c1", destino: "Punta Cana", salida: "12 Sep 2025", noches: 7, pax: 4, monto: 5380, vendedor: "v1", estado: "vendida", creada: "29 Ago 2025", tipo: "Familiar", moneda: "USD", margen: 18 },
  { id: "COT-1051", cliente: "Gerardo López", clienteId: "c2", destino: "Europa Clásica", salida: "05 Oct 2025", noches: 12, pax: 2, monto: 6240, vendedor: "v2", estado: "enviada", creada: "02 Sep 2025", tipo: "Luna de miel", moneda: "USD", margen: 22 },
  { id: "COT-1053", cliente: "Sebastián Morales", clienteId: "c3", destino: "Cancún", salida: "20 Nov 2025", noches: 6, pax: 2, monto: 2790, vendedor: "v5", estado: "enviada", creada: "31 Ago 2025", tipo: "Pareja", moneda: "USD", margen: 16 },
  { id: "COT-1058", cliente: "Camila Fernández", clienteId: "c4", destino: "Río de Janeiro", salida: "28 Dic 2025", noches: 5, pax: 3, monto: 4120, vendedor: "v1", estado: "vendida", creada: "23 Ago 2025", tipo: "Familiar", moneda: "USD", margen: 20 },
  { id: "COT-1061", cliente: "Diego Paredes", clienteId: "c7", destino: "Búzios", salida: "18 Oct 2025", noches: 4, pax: 2, monto: 1480, vendedor: "v2", estado: "borrador", creada: "05 Sep 2025", tipo: "Escapada", moneda: "USD", margen: 15 },
  { id: "COT-1063", cliente: "Sebastián Morales", clienteId: "c3", destino: "Punta Cana", salida: "02 Feb 2026", noches: 7, pax: 2, monto: 3120, vendedor: "v5", estado: "borrador", creada: "06 Sep 2025", tipo: "Pareja", moneda: "USD", margen: 17 },
  { id: "COT-1064", cliente: "Camila Fernández", clienteId: "c4", destino: "Caribe Premium", salida: "14 Mar 2026", noches: 9, pax: 2, monto: 5640, vendedor: "v1", estado: "enviada", creada: "03 Sep 2025", tipo: "Multidestino", moneda: "USD", margen: 24 },
  { id: "COT-1066", cliente: "Florencia Vega", clienteId: "c6", destino: "Bariloche", salida: "22 Ago 2025", noches: 5, pax: 4, monto: 1340, vendedor: "v4", estado: "vencida", creada: "02 Sep 2025", tipo: "Grupo", moneda: "USD", margen: 14 },
  { id: "COT-1070", cliente: "Martín Acosta", clienteId: "c5", destino: "Madrid", salida: "15 Nov 2025", noches: 8, pax: 1, monto: 3450, vendedor: "v3", estado: "borrador", creada: "06 Sep 2025", tipo: "Corporativo", moneda: "USD", margen: 19 },
];

export const ESTADOS_COTIZACION = {
  borrador: { label: "Borrador", clase: "bg-slate-100 text-slate-600 border-slate-200" },
  enviada: { label: "Enviada", clase: "bg-sky2-50 text-sky2-700 border-sky2-200" },
  vendida: { label: "Vendida", clase: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  vencida: { label: "Vencida", clase: "bg-rose-50 text-rose-600 border-rose-200" },
};

export const PROPUESTAS = [
  { id: "PRO-2088", cliente: "Gerardo López", clienteId: "c2", destino: "Europa Clásica", monto: 6240, creada: "02 Sep 2025", vendedor: "v2", estado: "vista", vistas: 3, tipo: "Luna de miel", pax: 2 },
  { id: "PRO-2090", cliente: "Sebastián Morales", clienteId: "c3", destino: "Cancún", monto: 2790, creada: "31 Ago 2025", vendedor: "v5", estado: "enviada", vistas: 0, tipo: "Pareja", pax: 2 },
  { id: "PRO-2091", cliente: "Evelyn Rodríguez", clienteId: "c1", destino: "Punta Cana", monto: 5380, creada: "29 Ago 2025", vendedor: "v1", estado: "aceptada", vistas: 5, tipo: "Familiar", pax: 4 },
  { id: "PRO-2094", cliente: "Camila Fernández", clienteId: "c4", destino: "Caribe Premium", monto: 5640, creada: "03 Sep 2025", vendedor: "v1", estado: "vista", vistas: 2, tipo: "Multidestino", pax: 2 },
  { id: "PRO-2096", cliente: "Florencia Vega", clienteId: "c6", destino: "Bariloche", monto: 1340, creada: "02 Sep 2025", vendedor: "v4", estado: "vencida", vistas: 1, tipo: "Grupo", pax: 4 },
  { id: "PRO-2098", cliente: "Diego Paredes", clienteId: "c7", destino: "Búzios", monto: 1480, creada: "05 Sep 2025", vendedor: "v2", estado: "borrador", vistas: 0, tipo: "Escapada", pax: 2 },
];

export const ESTADOS_PROPUESTA = {
  borrador: { label: "Borrador", clase: "bg-slate-100 text-slate-600 border-slate-200" },
  enviada: { label: "Enviada", clase: "bg-sky2-50 text-sky2-700 border-sky2-200" },
  vista: { label: "Vista por cliente", clase: "bg-violet-50 text-violet-700 border-violet-200" },
  aceptada: { label: "Aceptada", clase: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  vencida: { label: "Vencida", clase: "bg-rose-50 text-rose-600 border-rose-200" },
};

export const OFERTAS = [
  { id: "of1", titulo: "Punta Cana All Inclusive", destino: "Punta Cana", categoria: "Caribe", precio: 1290, precioAnterior: 1590, noches: 7, estado: "activa", destacada: true, vistas: 1240, consultas: 38, salida: "Septiembre 2025", regimen: "All Inclusive", hotel: "Riu Palace Bavaro 5★", img: "from-sky2-400 to-cyan-300", emoji: "🏝️" },
  { id: "of2", titulo: "Río de Janeiro Carnaval", destino: "Río de Janeiro", categoria: "Brasil", precio: 890, precioAnterior: 1100, noches: 5, estado: "activa", destacada: true, vistas: 980, consultas: 27, salida: "Diciembre 2025", regimen: "Desayuno", hotel: "Windsor Copacabana 4★", img: "from-amber-400 to-orange-300", emoji: "🌅" },
  { id: "of3", titulo: "Europa Clásica 3 Capitales", destino: "Europa Clásica", categoria: "Europa", precio: 2480, precioAnterior: 2890, noches: 12, estado: "activa", destacada: false, vistas: 740, consultas: 19, salida: "Octubre 2025", regimen: "Desayuno", hotel: "Hoteles 4★ céntricos", img: "from-violet-400 to-indigo-300", emoji: "🗼" },
  { id: "of4", titulo: "Cancún Escapada Premium", destino: "Cancún", categoria: "Caribe", precio: 1390, precioAnterior: 1690, noches: 6, estado: "activa", destacada: false, vistas: 620, consultas: 21, salida: "Noviembre 2025", regimen: "All Inclusive", hotel: "Hard Rock Cancún 5★", img: "from-teal-400 to-emerald-300", emoji: "🌊" },
  { id: "of5", titulo: "Bariloche Semana de Ski", destino: "Bariloche", categoria: "Nacionales", precio: 540, precioAnterior: 680, noches: 5, estado: "pausada", destacada: false, vistas: 410, consultas: 13, salida: "Julio 2025", regimen: "Media pensión", hotel: "Llao Llao Resort 5★", img: "from-slate-400 to-blue-300", emoji: "🏔️" },
  { id: "of6", titulo: "Búzios Fin de Semana Largo", destino: "Búzios", categoria: "Escapadas", precio: 760, precioAnterior: 920, noches: 4, estado: "activa", destacada: false, vistas: 350, consultas: 9, salida: "Octubre 2025", regimen: "Desayuno", hotel: "Insólito Boutique 4★", img: "from-rose-400 to-pink-300", emoji: "⛵" },
  { id: "of7", titulo: "Madrid Último Momento", destino: "Madrid", categoria: "Último momento", precio: 1490, precioAnterior: 1850, noches: 7, estado: "vencida", destacada: false, vistas: 280, consultas: 6, salida: "Agosto 2025", regimen: "Solo alojamiento", hotel: "NH Collection 4★", img: "from-gold-400 to-amber-300", emoji: "🏛️" },
];

export const CATEGORIAS_OFERTA = ["Todas", "Caribe", "Brasil", "Europa", "Nacionales", "Escapadas", "Último momento"];

export const ACTIVIDAD_RECIENTE = [
  { id: 1, tipo: "venta", texto: "Sofía Bianchi cerró la venta de", destacado: "Punta Cana · Evelyn Rodríguez", monto: "USD 5.380", hora: "Hace 2 h", icon: "checkCircle", color: "text-emerald-600 bg-emerald-50" },
  { id: 2, tipo: "propuesta", texto: "Valentina Ruiz envió una propuesta de", destacado: "Europa Clásica · Gerardo López", monto: "USD 6.240", hora: "Hace 5 h", icon: "doc", color: "text-violet-600 bg-violet-50" },
  { id: 3, tipo: "lead", texto: "Nuevo lead ingresó por WhatsApp:", destacado: "Cancún · Sebastián Morales", monto: null, hora: "Hace 6 h", icon: "inbox", color: "text-sky2-600 bg-sky2-50" },
  { id: 4, tipo: "ia", texto: "La IA recopiló datos del pasajero de", destacado: "Bariloche · Florencia Vega", monto: null, hora: "Hace 7 h", icon: "sparkles", color: "text-gold-600 bg-gold-50" },
  { id: 5, tipo: "cotizacion", texto: "Matías Herrera generó la cotización", destacado: "COT-1063 · Punta Cana", monto: "USD 3.120", hora: "Hace 9 h", icon: "calculator", color: "text-navy-600 bg-navy-50" },
  { id: 6, tipo: "perdida", texto: "Oportunidad marcada como perdida:", destacado: "Cancún · Gerardo López", monto: null, hora: "Hace 1 día", icon: "x", color: "text-rose-600 bg-rose-50" },
];

export const NOTIFICACIONES = [
  { id: 1, titulo: "Propuesta aceptada", texto: "Evelyn Rodríguez aceptó la propuesta PRO-2091", hora: "Hace 12 min", leida: false, icon: "checkCircle", color: "text-emerald-600" },
  { id: 2, titulo: "Cliente vio tu propuesta", texto: "Gerardo López abrió PRO-2088 por 3ª vez", hora: "Hace 1 h", leida: false, icon: "eye", color: "text-violet-600" },
  { id: 3, titulo: "Nuevo lead asignado", texto: "Se te asignó la conversación de Cancún", hora: "Hace 2 h", leida: false, icon: "inbox", color: "text-sky2-600" },
  { id: 4, titulo: "Cotización por vencer", texto: "COT-1066 vence en 24 horas", hora: "Hace 4 h", leida: true, icon: "clock", color: "text-amber-600" },
];

// --- Detalle de cotización (para builder y propuestas) ---
export const COTIZACION_DEMO = {
  id: "COT-1051",
  cliente: "Gerardo López",
  destino: "Europa Clásica",
  salida: "05 Oct 2025",
  regreso: "17 Oct 2025",
  pax: 2,
  noches: 12,
  tipo: "Luna de miel",
  moneda: "USD",
  margen: 22,
  vendedor: "Valentina Ruiz",
  aereos: [
    { id: "a1", desc: "EZE → MAD · Iberia", clase: "Económica", fecha: "05 Oct", costo: 1180 },
    { id: "a2", desc: "MAD → FCO · Vueling", clase: "Económica", fecha: "09 Oct", costo: 140 },
    { id: "a3", desc: "VCE → EZE · Iberia", clase: "Económica", fecha: "17 Oct", costo: 1240 },
  ],
  hoteles: [
    { id: "h1", ciudad: "Madrid", hotel: "NH Collection Madrid", habitacion: "Doble Superior", regimen: "Desayuno", noches: 4, costo: 720 },
    { id: "h2", ciudad: "Roma", hotel: "Hotel Artemide", habitacion: "Doble Deluxe", regimen: "Desayuno", noches: 4, costo: 840 },
    { id: "h3", ciudad: "Venecia", hotel: "Hotel Papadopoli", habitacion: "Doble Vista Canal", regimen: "Desayuno", noches: 4, costo: 960 },
  ],
  transfers: [
    { id: "t1", desc: "Aeropuerto Madrid · In/Out", tipo: "Privado", costo: 90 },
    { id: "t2", desc: "Aeropuerto Roma · In/Out", tipo: "Privado", costo: 110 },
  ],
  asistencias: [
    { id: "as1", desc: "Asistencia Universal Plus", cobertura: "USD 100.000", dias: 12, costo: 96 },
  ],
  excursiones: [
    { id: "e1", desc: "Tour Vaticano + Coliseo", ciudad: "Roma", costo: 180 },
    { id: "e2", desc: "Paseo en góndola privado", ciudad: "Venecia", costo: 140 },
  ],
};

// --- Helpers ---
export const fmtUSD = (n) =>
  "USD " + new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(n);

export const fmtNum = (n) =>
  new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(n);

export const getVendedor = (id) => VENDEDORES.find((v) => v.id === id);
export const getCliente = (id) => CLIENTES.find((c) => c.id === id);
export const getEtapa = (id) => ETAPAS.find((e) => e.id === id);
export const getOportunidad = (id) => OPORTUNIDADES.find((o) => o.id === id);
export const getConversacion = (id) => CONVERSACIONES.find((c) => c.id === id);
export const getPropuesta = (id) => PROPUESTAS.find((p) => p.id === id);
export const getCotizacion = (id) => COTIZACIONES.find((c) => c.id === id);
export const getOferta = (id) => OFERTAS.find((o) => o.id === id);

// KPIs del dashboard
export const DASHBOARD_KPIS = {
  consultas: 142,
  oportunidades: 38,
  cotizaciones: 86,
  ventas: 31,
  conversion: 21.8,
  ingresos: 354500,
};

// Datos para gráficos
export const OPORTUNIDADES_POR_ETAPA = [
  { etapa: "Nuevo", valor: 12, color: "#94a3b8" },
  { etapa: "Contactado", valor: 18, color: "#60b3fa" },
  { etapa: "Cotización", valor: 22, color: "#fbbf24" },
  { etapa: "Propuesta", valor: 15, color: "#a78bfa" },
  { etapa: "Seguimiento", valor: 11, color: "#e7b537" },
  { etapa: "Vendido", valor: 31, color: "#10b981" },
];

export const COTIZACIONES_POR_DESTINO = [
  { destino: "Punta Cana", valor: 38 },
  { destino: "Río de Janeiro", valor: 31 },
  { destino: "Cancún", valor: 27 },
  { destino: "Bariloche", valor: 24 },
  { destino: "Madrid", valor: 22 },
  { destino: "Búzios", valor: 18 },
];

export const VENTAS_MENSUALES = [
  { mes: "Ene", ventas: 18, cotizaciones: 52 },
  { mes: "Feb", ventas: 22, cotizaciones: 61 },
  { mes: "Mar", ventas: 19, cotizaciones: 58 },
  { mes: "Abr", ventas: 26, cotizaciones: 70 },
  { mes: "May", ventas: 24, cotizaciones: 66 },
  { mes: "Jun", ventas: 29, cotizaciones: 78 },
  { mes: "Jul", ventas: 31, cotizaciones: 86 },
];

export const CONSULTAS_POR_CANAL = [
  { canal: "WhatsApp", valor: 68, color: "#10b981" },
  { canal: "Instagram", valor: 34, color: "#f43f5e" },
  { canal: "Facebook", valor: 22, color: "#2576eb" },
  { canal: "Web", valor: 18, color: "#8b5cf6" },
];

export const MOTIVOS_PERDIDA = [
  { motivo: "Precio elevado", valor: 34 },
  { motivo: "Eligió otra agencia", valor: 28 },
  { motivo: "Postergó el viaje", valor: 19 },
  { motivo: "Sin respuesta", valor: 12 },
  { motivo: "Otros", valor: 7 },
];

export const TAREAS_SEGUIMIENTO = [
  { id: "ta1", texto: "Llamar a Gerardo López para confirmar fechas", vence: "Hoy 16:00", prioridad: "alta", hecha: false },
  { id: "ta2", texto: "Enviar comparativo de hoteles a Camila", vence: "Mañana 10:00", prioridad: "media", hecha: false },
  { id: "ta3", texto: "Recordatorio: vence cotización COT-1066", vence: "Mañana 18:00", prioridad: "alta", hecha: false },
  { id: "ta4", texto: "Pedir documentación a Martín Acosta", vence: "08 Sep", prioridad: "baja", hecha: true },
];
