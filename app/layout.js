import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const titulo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-titulo" });
const texto = Figtree({ subsets: ["latin"], variable: "--f-texto" });

export const metadata = {
  title: "RASSTRO | O rastro do preço antes de comprar",
  description: "Acompanhe o histórico de preços de produtos do Mercado Livre, Shopee, Amazon e Magalu e saiba quando vale comprar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
