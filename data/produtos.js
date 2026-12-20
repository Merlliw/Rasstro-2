export const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const lojas = ["Mercado Livre", "Shopee", "Amazon", "Magalu"];

// Dados de exemplo. Depois serão substituídos por preços reais das lojas.
export const produtos = [
  { id: 1, nome: "Fone Bluetooth sem fio com estojo", loja: "Mercado Livre", preco: 78, media: 96, minimo: 74, historico: [101, 99, 97, 98, 95, 94, 96, 92, 90, 85, 80, 78], url: "#" },
  { id: 2, nome: "Cadeira ergonômica com apoio lombar", loja: "Mercado Livre", preco: 1576, media: 1710, minimo: 1499, historico: [1799, 1750, 1720, 1700, 1690, 1650, 1699, 1640, 1610, 1599, 1590, 1576], url: "#" },
  { id: 3, nome: "Air fryer digital 4 litros", loja: "Magalu", preco: 289, media: 349, minimo: 279, historico: [359, 349, 355, 345, 339, 329, 349, 319, 305, 299, 292, 289], url: "#" },
  { id: 4, nome: "Smartwatch com monitor de batimentos", loja: "Shopee", preco: 119, media: 112, minimo: 94, historico: [105, 99, 94, 98, 104, 110, 112, 115, 118, 121, 120, 119], url: "#" },
  { id: 5, nome: "Caixa de som portátil à prova d'água", loja: "Amazon", preco: 214, media: 262, minimo: 214, historico: [279, 269, 265, 259, 262, 255, 249, 240, 232, 225, 219, 214], url: "#" },
  { id: 6, nome: "Teclado mecânico sem fio", loja: "Amazon", preco: 329, media: 331, minimo: 289, historico: [339, 329, 319, 299, 289, 309, 329, 339, 335, 331, 329, 329], url: "#" },
  { id: 7, nome: "Mochila para notebook 15,6 pol.", loja: "Shopee", preco: 69, media: 88, minimo: 66, historico: [92, 90, 89, 91, 88, 86, 85, 80, 76, 72, 70, 69], url: "#" },
  { id: 8, nome: "Liquidificador 1000 W", loja: "Magalu", preco: 159, media: 171, minimo: 149, historico: [179, 175, 172, 170, 169, 165, 171, 168, 162, 160, 158, 159], url: "#" },
];

export function situacao(p) {
  const dif = ((p.media - p.preco) / p.media) * 100;
  if (p.preco <= p.minimo * 1.02) return { rotulo: "Menor preço do período", tom: "boa", dif };
  if (dif >= 8) return { rotulo: "Abaixo da média", tom: "boa", dif };
  if (dif < 0) return { rotulo: "Acima da média", tom: "alta", dif };
  return { rotulo: "Preço normal", tom: "neutra", dif };
}
