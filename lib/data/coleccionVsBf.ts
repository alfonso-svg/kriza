// Nueva colección vs Black Friday — noviembre 2026. Fuente: Meta API vía MCP, nivel anuncio (consultado 8 dic 2026).
// Nueva colección: anuncios creados el 6 nov en adelante sobre la colección nueva
//   Ad 101 (Catálogo NC), Ad 102 (NC Kool), Ad 103 (Kool Girl), Ad 104 Kool Girl V2, Ad 105 Video Kool Girl.
// Black Friday: Ad 104 - Colección - Black Friday y Ad 105 - Catálogo - Black Friday (modelos anteriores).
// Catálogo general: Ad 93 - Catálogo - All/Nuevo (todo el catálogo; no se puede separar qué productos vendió).
// Otros: Ad 99, Ad 100, Ad 97, Ad 105 Catálogo Carteras y publicaciones de IG impulsadas.
// Los períodos diarios salen de dailyData (kriza.ts). Octubre: 185 compras · $6.339,28.

export const CVB_TITULAR =
  "El salto de noviembre vino de la nueva colección: el Black Friday aportó el 8% de las compras."

export const CVB_BAJADA =
  "La nueva colección salió el 7 de noviembre y ese mismo día cambió la cuenta: de 7 compras diarias se pasó a 19, con el ROAS de 6,7× a 19,3×. Eso pasó 16 días antes del Black Friday. Los anuncios de BF, que mostraban modelos anteriores, sumaron 45 compras en el mes. Durante la semana de BF, el resto de la cuenta siguió en 17,5 compras por día, prácticamente el mismo nivel que ya tenía con la colección."

// Compras y ventas de noviembre por grupo de anuncios
export type CvbGrupo = {
  grupo:   string
  detalle: string
  color:   string
  spend:   number
  compras: number
  valor:   number
}

export const CVB_GRUPOS: CvbGrupo[] = [
  { grupo: "Nueva colección",   detalle: "Ad 101, 102, 103 y variantes Kool Girl", color: "#8B5CF6", spend: 755.69, compras: 335, valor: 14503.76 },
  { grupo: "Catálogo general",  detalle: "Ad 93 · todo el catálogo",              color: "#c4b5fd", spend: 299.61, compras: 134, valor:  5185.00 },
  { grupo: "Black Friday",      detalle: "Ad 104 y Ad 105 BF · modelos anteriores", color: "#18181B", spend:  93.99, compras:  45, valor:  1982.54 },
  { grupo: "Otros",             detalle: "Ad 99, 100, 97, Carteras, IG",          color: "#d1d5db", spend: 113.54, compras:  19, valor:   959.07 },
]

// Tres momentos del mes (cuenta completa, por día)
export type CvbEtapa = {
  etapa:     string
  fechas:    string
  comprasDia: string
  ventasDia: string
  roas:      string
  cpa:       string
  nota?:     string
  destacado?: boolean
}

export const CVB_ETAPAS: CvbEtapa[] = [
  { etapa: "Antes de la colección", fechas: "1–6 nov",   comprasDia: "6,8",  ventasDia: "$257",   roas: "6,7×",  cpa: "$5,59", nota: "Igual que octubre (6,0 compras/día)" },
  { etapa: "Nueva colección",       fechas: "7–22 nov",  comprasDia: "19,2", ventasDia: "$815",   roas: "19,3×", cpa: "$2,21", nota: "Sin Black Friday todavía", destacado: true },
  { etapa: "Colección + BF",        fechas: "23–30 nov", comprasDia: "23,1", ventasDia: "$1.005", roas: "22,6×", cpa: "$1,92", nota: "BF: 5,6/día · resto de la cuenta: 17,5/día" },
]

export const CVB_OCTUBRE = { compras: 185, valor: 6339.28 }
export const CVB_NOVIEMBRE = { compras: 533, valor: 22630.37 }
