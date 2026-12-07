// Black Friday 2026 — Kriza. Fuente: Meta API vía MCP, nivel anuncio, diario (actualizado 7 dic 2026).
// Período: 23 nov – 1 dic 2026 (días con gasto de los anuncios BF).
// Anuncios BF unificados: "Ad 104 - Colección - Black Friday" (Advantage+, Tráfico Caliente,
// Tráfico Frío - Test Ads) y "Ad 105 - Catálogo - Black Friday" (Tráfico Caliente).
// No incluye compras atribuidas después del 1 dic sin gasto (2 compras / $134,33 el 6 dic en Ad 104).
// Cuenta completa en el mismo período: $403,12 · 212 compras · $9.531,59 (ROAS 23,64×).

export const BF_PERIODO = "23 nov – 1 dic 2026"

export const BF_TITULAR =
  "Black Friday: 45 compras y $1.982,54 en ventas con $96,68 de inversión (ROAS 20,51×)."

export const BF_BAJADA =
  "Los anuncios de Black Friday corrieron en las tres campañas de conversión: Ad 104 (Colección) en Advantage+, Tráfico Caliente y Tráfico Frío, y Ad 105 (Catálogo) en Tráfico Caliente. En esos 9 días se llevaron el 24% de la inversión de la cuenta y trajeron el 21% de las compras, a $2,15 por compra. El resto de la cuenta, empujado por la nueva colección, rindió algo más en los mismos días (ROAS 24,63×). Advantage+ le dio presupuesto a Ad 104 los dos primeros días y después lo movió a otros anuncios; el mayor volumen vino de Tráfico Caliente (24 compras, ROAS 23,27×)."

export type BfKpi = { label: string; value: string; sub?: string }

export const BF_KPIS: BfKpi[] = [
  { label: "Inversión",       value: "$96,68",    sub: "24% de la cuenta en el período" },
  { label: "Compras",         value: "45",        sub: "21% de la cuenta" },
  { label: "Ventas",          value: "$1.982,54" },
  { label: "ROAS",            value: "20,51×",    sub: "Resto de la cuenta: 24,63×" },
  { label: "Costo por compra", value: "$2,15" },
  { label: "CTR",             value: "7,35%" },
]

export const BF_EMBUDO: { paso: string; valor: string; tasa?: string }[] = [
  { paso: "Clics salientes",  valor: "3.271" },
  { paso: "Visitas a la web", valor: "2.993" },
  { paso: "Fichas vistas",    valor: "4.643" },
  { paso: "Carritos",         valor: "559",   tasa: "12,0% de las fichas" },
  { paso: "Pagos iniciados",  valor: "237",   tasa: "42,4% de los carritos" },
  { paso: "Compras",          valor: "45",    tasa: "19,0% de los pagos" },
]

export type BfRow = {
  nombre:  string
  detalle: string
  spend:   string
  compras: string
  valor:   string
  roas:    string
  cpa:     string
  ctr:     string
}

export const BF_POR_CAMPANA: BfRow[] = [
  { nombre: "Tráfico Caliente",      detalle: "Ad 104 + Ad 105", spend: "$48,76", compras: "24", valor: "$1.134,73", roas: "23,27×", cpa: "$2,03", ctr: "6,40%" },
  { nombre: "Advantage+",            detalle: "Ad 104",          spend: "$37,69", compras: "14", valor: "$592,47",   roas: "15,72×", cpa: "$2,69", ctr: "8,96%" },
  { nombre: "Tráfico Frío · Test Ads", detalle: "Ad 104",        spend: "$10,23", compras: "7",  valor: "$255,34",   roas: "24,96×", cpa: "$1,46", ctr: "7,26%" },
]

export const BF_POR_ANUNCIO: BfRow[] = [
  { nombre: "Ad 104 · Colección · Black Friday", detalle: "3 campañas",       spend: "$87,50", compras: "40", valor: "$1.720,49", roas: "19,66×", cpa: "$2,19", ctr: "7,67%" },
  { nombre: "Ad 105 · Catálogo · Black Friday",  detalle: "Tráfico Caliente", spend: "$9,18",  compras: "5",  valor: "$262,05",   roas: "28,55×", cpa: "$1,84", ctr: "4,99%" },
]

export const BF_TOTAL: BfRow = {
  nombre: "Total Black Friday", detalle: "", spend: "$96,68", compras: "45", valor: "$1.982,54", roas: "20,51×", cpa: "$2,15", ctr: "7,35%",
}

export const BF_CREATIVOS: { src: string; label: string }[] = [
  { src: "/Ads Kriza/BF1.png",          label: "Ad 104 · Feed Facebook" },
  { src: "/Ads Kriza/BF Colección.png", label: "Ad 104 · Colección Instagram" },
  { src: "/Ads Kriza/BF Catálogo.png",  label: "Ad 105 · Catálogo" },
]
