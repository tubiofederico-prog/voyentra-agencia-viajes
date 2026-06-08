# Voyentra · Plataforma B2B para Agencias de Viajes

Prototipo visual **ultra premium** de una suite comercial integral para agencias de viajes.
100% frontend, datos mockeados, sin backend ni APIs reales.

## Stack
- **Next.js 14** (App Router) · **React 18** · **TailwindCSS 3**
- Íconos SVG inline propios (sin dependencias externas)
- Gráficos mockeados en SVG/CSS puro (sin librerías de charts)

## Cómo correr

```bash
npm install
npm run dev      # desarrollo → http://localhost:3000
# o
npm run build && npm run start   # producción
```

## Estructura

- `app/` — rutas (App Router). Grupo `(app)` usa el shell con sidebar/topbar.
- `components/` — componentes reutilizables (Sidebar, Topbar, KPI, Charts, Modal, Kanban, QuoteBuilder, ProposalDocument…)
- `lib/data.js` — toda la capa de datos mock (clientes, vendedores, oportunidades, cotizaciones, ofertas…)

## Módulos / Rutas

| Módulo | Ruta |
|---|---|
| Landing comercial | `/` |
| Dashboard ejecutivo | `/dashboard` |
| Omnicanal (bandeja) | `/omnicanal`, `/omnicanal/[id]`, `/omnicanal/cerradas` |
| CRM Kanban | `/crm`, `/crm/oportunidad/[id]` |
| Cotizador | `/cotizador`, `/cotizador/nueva`, `/cotizador/multidestino`, `/cotizador/multiopcion` |
| Base de cotizaciones | `/cotizaciones` |
| Propuestas | `/propuestas`, `/propuestas/[id]`, `/propuesta-publica/[id]` |
| Ofertas & vidriera | `/ofertas`, `/ofertas/nueva`, `/ofertas-publicas`, `/ofertas-publicas/[id]` |
| Clientes | `/clientes`, `/clientes/[id]` |
| Vendedores | `/vendedores`, `/vendedores/[id]` |
| Reportes | `/reportes` |
| Administración | `/admin` |
| Inteligencia Artificial | `/ia` |

## Flujo completo demostrable
WhatsApp → IA recopila datos → crear oportunidad → CRM Kanban → cotización →
cálculo de precio → propuesta profesional (PDF/link público) → venta → métricas → publicar como oferta.

> Todos los botones navegan a vistas reales o abren modales funcionales. Sin botones muertos.
