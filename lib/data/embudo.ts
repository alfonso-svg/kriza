// Datos del módulo "Embudo de conversión" — jun-nov 2026.
// Fuente: Meta API/MCP a nivel cuenta (outbound clicks, landing page views, view content,
// add to cart, initiated checkout, purchase ROAS) · actualizado 7 dic 2026.
// Los porcentajes de la Tabla 2 se corresponden con los conteos de la Tabla 1
// (ej: 4.263 carritos / 61.200 fichas = 6,97% en noviembre).

export type EmbudoMensualRow = {
  metrica:   string
  jun:       string
  jul:       string
  ago:       string
  sep:       string
  oct:       string
  nov:       string
  vsPrev:    string
  highlight: "up" | "down" | "neutral"
}

export const EMBUDO_MENSUAL: EmbudoMensualRow[] = [
  { metrica: "Inversión",                  jun: "$969,27",   jul: "$1.116,58", ago: "$1.132,81", sep: "$1.183,34", oct: "$1.110,96", nov: "$1.262,83",  vsPrev: "+13,7%",  highlight: "neutral" },
  { metrica: "Impresiones",                jun: "1.001.731", jul: "966.385",   ago: "976.748",   sep: "1.058.928", oct: "947.839",   nov: "891.158",    vsPrev: "−6,0%",   highlight: "neutral" },
  { metrica: "Clics salientes",            jun: "22.022",    jul: "23.908",    ago: "29.329",    sep: "25.710",    oct: "24.303",    nov: "42.022",     vsPrev: "+72,9%",  highlight: "up"      },
  { metrica: "Visitas a la web",           jun: "15.729",    jul: "17.855",    ago: "23.365",    sep: "21.215",    oct: "20.153",    nov: "38.389",     vsPrev: "+90,5%",  highlight: "up"      },
  { metrica: "Fichas de producto vistas",  jun: "28.145",    jul: "29.118",    ago: "34.443",    sep: "30.477",    oct: "26.739",    nov: "61.200",     vsPrev: "+128,9%", highlight: "up"      },
  { metrica: "Carritos",                   jun: "1.671",     jul: "1.915",     ago: "1.545",     sep: "1.202",     oct: "1.230",     nov: "4.263",      vsPrev: "+246,6%", highlight: "up"      },
  { metrica: "Pagos iniciados",            jun: "871",       jul: "1.147",     ago: "884",       sep: "708",       oct: "616",       nov: "1.978",      vsPrev: "+221,1%", highlight: "up"      },
  { metrica: "Compras",                    jun: "276",       jul: "343",       ago: "280",       sep: "206",       oct: "185",       nov: "533",        vsPrev: "+188,1%", highlight: "up"      },
  { metrica: "Costo por carrito",          jun: "$0,58",     jul: "$0,58",     ago: "$0,73",     sep: "$0,98",     oct: "$0,90",     nov: "$0,30",      vsPrev: "−67,2%",  highlight: "up"      },
  { metrica: "ROAS",                       jun: "10,74×",    jul: "11,08×",    ago: "8,96×",     sep: "6,44×",     oct: "5,71×",     nov: "17,92×",     vsPrev: "+213,8%", highlight: "up"      },
]

export type EmbudoQuiebreRow = {
  paso:   string
  jun:    string
  jul:    string
  ago:    string
  sep:    string
  oct:    string
  nov:    string
  estado: string
  tone:   "alert" | "neutral"
}

export const EMBUDO_QUIEBRE: EmbudoQuiebreRow[] = [
  { paso: "Fichas vistas por visita", jun: "1,79",  jul: "1,63",  ago: "1,47",  sep: "1,44",  oct: "1,33",  nov: "1,59",   estado: "↑",                  tone: "neutral" },
  { paso: "Ficha → carrito",          jun: "5,94%", jul: "6,58%", ago: "4,49%", sep: "3,94%", oct: "4,60%", nov: "6,97%",  estado: "↑ (+51%)",           tone: "neutral" },
  { paso: "Carrito → pago iniciado",  jun: "52,1%", jul: "59,9%", ago: "57,2%", sep: "58,9%", oct: "50,1%", nov: "46,4%",  estado: "SIGUE ROTO (−7%)",   tone: "alert"   },
]

export const EMBUDO_TITULAR = "Noviembre casi triplicó las compras (533) con 14% más inversión, pero el checkout sigue siendo el paso que pierde."

export const EMBUDO_BAJADA =
  "Con la nueva colección y Black Friday entraron casi el doble de visitas y la ficha a carrito subió a 6,97% (+51%): los carritos se multiplicaron por 3,5 y el costo por carrito bajó a $0,30. El ROAS llegó a 17,92×. Aun así, de carrito a pago iniciado cayó otra vez, a 46,4% (en octubre era 50,1% y en septiembre 58,9%): más de la mitad de los carritos no llega al pago."
