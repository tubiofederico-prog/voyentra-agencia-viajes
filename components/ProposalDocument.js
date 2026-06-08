import Icon from "./Icon";
import { AGENCY, fmtUSD } from "@/lib/data";

// Documento de propuesta premium reutilizable (preview interno y público)
export default function ProposalDocument({ data, publico = false }) {
  const d = data;
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-slate-200">
      {/* PORTADA */}
      <div className="relative bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-white p-8 sm:p-12 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-sky2-500/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center"><Icon name="plane" className="w-6 h-6 text-navy-900" fill /></div>
            <div>
              <div className="font-bold text-lg leading-none">{AGENCY.name}</div>
              <div className="text-[10px] text-gold-300/80 uppercase tracking-[0.2em]">{AGENCY.tagline}</div>
            </div>
          </div>
          <span className="chip bg-white/10 text-gold-300 border border-white/10 mb-4">Propuesta de viaje · {d.id}</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">{d.titulo}</h1>
          <p className="text-slate-300 mt-3 text-lg">{d.subtitulo}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-8 text-sm">
            <div><div className="text-slate-400 text-xs">Pasajero/s</div><div className="font-semibold">{d.cliente}</div></div>
            <div><div className="text-slate-400 text-xs">Fechas</div><div className="font-semibold">{d.fechas}</div></div>
            <div><div className="text-slate-400 text-xs">Duración</div><div className="font-semibold">{d.noches} noches</div></div>
            <div><div className="text-slate-400 text-xs">Asesor</div><div className="font-semibold">{d.vendedor}</div></div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-10 space-y-10">
        {/* ITINERARIO */}
        <section>
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-4"><Icon name="compass" className="w-5 h-5 text-violet-500" />Itinerario</h2>
          <div className="space-y-3">
            {d.itinerario.map((it, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-navy-800 text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                  {i < d.itinerario.length - 1 && <div className="w-px flex-1 bg-slate-200 my-1" />}
                </div>
                <div className="pb-3">
                  <div className="font-semibold text-navy-800">{it.titulo}</div>
                  <div className="text-sm text-slate-500">{it.detalle}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VUELOS */}
        <section>
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-4"><Icon name="plane" className="w-5 h-5 text-sky2-500" />Vuelos</h2>
          <div className="space-y-2">
            {d.vuelos.map((v, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-3"><Icon name="plane" className="w-4 h-4 text-slate-400" /><div><div className="text-sm font-medium text-navy-800">{v.ruta}</div><div className="text-xs text-slate-400">{v.aerolinea} · {v.clase}</div></div></div>
                <span className="text-xs text-slate-500">{v.fecha}</span>
              </div>
            ))}
          </div>
        </section>

        {/* HOTELES */}
        <section>
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-4"><Icon name="bed" className="w-5 h-5 text-gold-500" />Hoteles</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {d.hoteles.map((h, i) => (
              <div key={i} className="rounded-xl border border-slate-200 overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${h.img} flex items-end p-3`}><span className="text-white font-semibold drop-shadow">{h.ciudad}</span></div>
                <div className="p-3.5">
                  <div className="font-semibold text-navy-800 text-sm">{h.hotel}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{h.habitacion} · {h.regimen}</div>
                  <div className="text-xs text-slate-500 mt-1">{h.noches} noches</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INCLUIDO / NO INCLUIDO */}
        <section className="grid sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-navy-900 flex items-center gap-2 mb-3"><Icon name="checkCircle" className="w-5 h-5 text-emerald-500" />Servicios incluidos</h3>
            <ul className="space-y-2">
              {d.incluidos.map((s) => <li key={s} className="flex items-start gap-2 text-sm text-slate-600"><Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />{s}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-navy-900 flex items-center gap-2 mb-3"><Icon name="x" className="w-5 h-5 text-rose-400" />No incluido</h3>
            <ul className="space-y-2">
              {d.noIncluidos.map((s) => <li key={s} className="flex items-start gap-2 text-sm text-slate-500"><Icon name="x" className="w-4 h-4 text-rose-300 mt-0.5 shrink-0" />{s}</li>)}
            </ul>
          </div>
        </section>

        {/* PRECIO */}
        <section className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 text-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-slate-300 text-sm">Precio final por persona</div>
              <div className="text-4xl font-extrabold mt-1">{fmtUSD(d.porPersona)}</div>
              <div className="text-xs text-slate-400 mt-1">Base doble · {d.pax} pasajeros · Total {fmtUSD(d.total)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Financiación</div>
              <div className="text-gold-300 font-semibold">Hasta 12 cuotas sin interés</div>
            </div>
          </div>
        </section>

        {/* CONDICIONES */}
        <section>
          <h3 className="font-bold text-navy-900 mb-2">Condiciones</h3>
          <p className="text-xs text-slate-500 leading-relaxed">{d.condiciones}</p>
        </section>

        {/* CTA (solo público) */}
        {publico && (
          <section className="flex flex-col sm:flex-row gap-3 pt-2">
            <a href="#interes" className="btn-gold flex-1 py-3.5 text-base"><Icon name="checkCircle" className="w-5 h-5" />Estoy interesado</a>
            <a href="#whatsapp" className="btn flex-1 py-3.5 text-base bg-emerald-500 text-white hover:bg-emerald-600"><Icon name="whatsapp" className="w-5 h-5" />Consultar por WhatsApp</a>
          </section>
        )}
      </div>

      {/* FOOTER */}
      <div className="border-t border-slate-100 p-6 text-center text-xs text-slate-400">
        {AGENCY.name} · {AGENCY.email} · {AGENCY.phone} · {AGENCY.address}
      </div>
    </div>
  );
}

// Datos demo de propuesta
export const PROPUESTA_DEMO = {
  id: "PRO-2088",
  titulo: "Europa Clásica · 3 Capitales",
  subtitulo: "Madrid · Roma · Venecia — Una luna de miel inolvidable",
  cliente: "Gerardo López",
  fechas: "05 al 17 Oct 2025",
  noches: 12,
  pax: 2,
  vendedor: "Valentina Ruiz",
  porPersona: 3120,
  total: 6240,
  itinerario: [
    { titulo: "Días 1-4 · Madrid", detalle: "Llegada, city tour, Museo del Prado y excursión a Toledo." },
    { titulo: "Días 5-8 · Roma", detalle: "Vaticano, Coliseo y Fontana di Trevi. Cena romántica incluida." },
    { titulo: "Días 9-12 · Venecia", detalle: "Paseo en góndola privado, Plaza San Marcos e islas de Murano." },
  ],
  vuelos: [
    { ruta: "Buenos Aires → Madrid", aerolinea: "Iberia", clase: "Económica", fecha: "05 Oct" },
    { ruta: "Madrid → Roma", aerolinea: "Vueling", clase: "Económica", fecha: "09 Oct" },
    { ruta: "Venecia → Buenos Aires", aerolinea: "Iberia", clase: "Económica", fecha: "17 Oct" },
  ],
  hoteles: [
    { ciudad: "Madrid", hotel: "NH Collection Madrid", habitacion: "Doble Superior", regimen: "Desayuno", noches: 4, img: "from-rose-400 to-orange-300" },
    { ciudad: "Roma", hotel: "Hotel Artemide", habitacion: "Doble Deluxe", regimen: "Desayuno", noches: 4, img: "from-amber-400 to-yellow-300" },
    { ciudad: "Venecia", hotel: "Hotel Papadopoli", habitacion: "Doble Vista Canal", regimen: "Desayuno", noches: 4, img: "from-sky2-400 to-cyan-300" },
  ],
  incluidos: ["Aéreos internacionales y tramos internos", "11 noches de alojamiento con desayuno", "Traslados privados aeropuerto-hotel", "Tour Vaticano + Coliseo", "Paseo en góndola privado", "Asistencia al viajero Plus"],
  noIncluidos: ["Gastos personales y propinas", "Almuerzos y cenas no mencionados", "Excursiones opcionales", "Seguro de cancelación"],
  condiciones: "Tarifas expresadas en dólares estadounidenses por persona en base doble, sujetas a disponibilidad y modificación sin previo aviso hasta el momento de la reserva en firme. Se requiere seña del 30% para confirmar. Saldo hasta 30 días antes de la salida. Documentación: pasaporte con validez mínima de 6 meses.",
};
