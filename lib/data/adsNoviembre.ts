// Resultados de Noviembre 2026 obtenidos via Meta API/MCP (1/11–30/11 · actualizado 7 dic 2026)
// Visitas y carritos no disponibles a nivel de ad en la API
// Ads con mismo nombre corriendo en varias campañas se consolidan (spend/compras/valor sumados, ctr ponderado por impresiones).
// "Ad 102 - Imagen - NC Kool - Copia" (Tráfico Caliente, $1,60, sin compras) se suma a Ad 102.
// No se incluyen "Yule" ni "Ridícula" (publicaciones de IG impulsadas en "STP - Tráfico IG", sin compras).

import type { AdResult } from "./adsJulio"
export type { AdResult }

export const adsNoviembre: AdResult[] = [
  {
    name:    "Ad 101 · Catálogo · Nueva Colección",
    image:   "/Ads Kriza/Catálogo 101.png",
    spend:    651.81,
    ctr:        7.08,
    compras:     296,
    valor:   12608.55,
    roas:      19.34,
  },
  {
    name:    "Ad 93 · Catálogo · All/Nuevo",
    image:   "/Ads Kriza/Ad 93 - Catálogo - All.png",
    spend:    299.61,
    ctr:        5.76,
    compras:     134,
    valor:   5185.00,
    roas:      17.31,
  },
  {
    name:    "Ad 104 · Colección · Black Friday",
    image:   "/Ads Kriza/BF Colección.png",
    spend:     85.12,
    ctr:        7.74,
    compras:      40,
    valor:   1720.49,
    roas:      20.21,
  },
  {
    name:    "Ad 103 · Imagen · Kool Girl Colección",
    image:   "/Ads Kriza/Ad 103.png",
    spend:     51.01,
    ctr:        4.91,
    compras:      22,
    valor:   1054.27,
    roas:      20.67,
  },
  {
    name:    "Ad 99 · Catálogo · Octubre",
    image:   "/Ads Kriza/Ad 99 - Catálogo Octubre.png",
    spend:     44.37,
    ctr:        3.12,
    compras:       4,
    valor:    264.22,
    roas:       5.95,
  },
  {
    name:    "Ad 102 · Imagen · NC Kool",
    image:   "/Ads Kriza/Ad 102.png",
    spend:     38.46,
    ctr:        5.81,
    compras:      14,
    valor:    661.01,
    roas:      17.19,
  },
]
