// Gráficos mockeados con SVG/CSS puro. Sin librerías.

// ---------- Bar Chart (vertical) ----------
export function BarChart({ data, valueKey = "valor", labelKey = "destino", color = "#1f3a66", height = 200 }) {
  const max = Math.max(...data.map((d) => d[valueKey])) * 1.15;
  return (
    <div className="flex items-end justify-between gap-3" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2 group">
          <span className="text-xs font-semibold text-navy-700 opacity-0 group-hover:opacity-100 transition-opacity">
            {d[valueKey]}
          </span>
          <div
            className="w-full rounded-t-lg transition-all duration-500 group-hover:opacity-80"
            style={{
              height: `${(d[valueKey] / max) * 100}%`,
              background: d.color || `linear-gradient(180deg, ${color}, ${color}cc)`,
              minHeight: 6,
            }}
          />
          <span className="text-[10px] text-slate-400 text-center leading-tight truncate w-full">
            {d[labelKey]}
          </span>
        </div>
      ))}
    </div>
  );
}

// ---------- Horizontal Bars ----------
export function HBarChart({ data, valueKey = "valor", labelKey = "destino", color = "bg-navy-700", suffix = "" }) {
  const max = Math.max(...data.map((d) => d[valueKey]));
  return (
    <div className="space-y-3">
      {data.map((d, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-slate-600">{d[labelKey]}</span>
            <span className="text-sm font-semibold text-navy-800">{d[valueKey]}{suffix}</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full ${d.colorClass || color} transition-all duration-700`}
              style={{ width: `${(d[valueKey] / max) * 100}%`, background: d.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------- Line Chart ----------
export function LineChart({ data, keys = [{ key: "ventas", color: "#1f3a66" }], labelKey = "mes", height = 220 }) {
  const allVals = data.flatMap((d) => keys.map((k) => d[k.key]));
  const max = Math.max(...allVals) * 1.1;
  const min = 0;
  const w = 100;
  const h = 100;
  const pts = (key) =>
    data
      .map((d, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - ((d[key] - min) / (max - min)) * h;
        return `${x},${y}`;
      })
      .join(" ");
  const area = (key) => `0,${h} ${pts(key)} ${w},${h}`;

  return (
    <div>
      <div className="relative" style={{ height }}>
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-full overflow-visible">
          {[0, 25, 50, 75, 100].map((g) => (
            <line key={g} x1="0" y1={g} x2={w} y2={g} stroke="#eef1f6" strokeWidth="0.5" />
          ))}
          {keys.map((k, ki) => (
            <g key={ki}>
              <defs>
                <linearGradient id={`grad-${ki}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={k.color} stopOpacity="0.18" />
                  <stop offset="100%" stopColor={k.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={area(k.key)} fill={`url(#grad-${ki})`} />
              <polyline
                points={pts(k.key)}
                fill="none"
                stroke={k.color}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {data.map((d, i) => {
                const x = (i / (data.length - 1)) * w;
                const y = h - ((d[k.key] - min) / (max - min)) * h;
                return <circle key={i} cx={x} cy={y} r="1.4" fill="#fff" stroke={k.color} strokeWidth="1" vectorEffect="non-scaling-stroke" />;
              })}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex justify-between mt-2">
        {data.map((d, i) => (
          <span key={i} className="text-[10px] text-slate-400">{d[labelKey]}</span>
        ))}
      </div>
      {keys.length > 1 && (
        <div className="flex items-center gap-4 mt-3 justify-center">
          {keys.map((k, i) => (
            <span key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: k.color }} />
              {k.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Donut Chart ----------
export function DonutChart({ data, valueKey = "valor", labelKey = "canal", size = 160 }) {
  const total = data.reduce((s, d) => s + d[valueKey], 0);
  let offset = 0;
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#eef1f6" strokeWidth="14" />
          {data.map((d, i) => {
            const frac = d[valueKey] / total;
            const dash = frac * c;
            const seg = (
              <circle
                key={i}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
            offset += dash;
            return seg;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-navy-900">{total}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wide">Total</span>
        </div>
      </div>
      <div className="space-y-2 flex-1">
        {data.map((d, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-sm text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
              {d[labelKey]}
            </span>
            <span className="text-sm font-semibold text-navy-800">{d[valueKey]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Funnel ----------
export function Funnel({ data }) {
  const max = Math.max(...data.map((d) => d.valor));
  return (
    <div className="space-y-2">
      {data.map((d, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="text-xs text-slate-500 w-24 shrink-0 text-right">{d.etapa}</span>
          <div className="flex-1 h-8 rounded-lg bg-slate-50 overflow-hidden relative">
            <div
              className="h-full rounded-lg flex items-center px-3 transition-all duration-700"
              style={{ width: `${(d.valor / max) * 100}%`, background: d.color }}
            >
              <span className="text-xs font-semibold text-white drop-shadow">{d.valor}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------- Sparkline ----------
export function Sparkline({ points = [4, 7, 5, 9, 8, 12, 11], color = "#1f3a66", w = 80, h = 28 }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - ((p - min) / (max - min || 1)) * h;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
