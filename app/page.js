"use client";
import { useState } from "react";
import { produtos, lojas, brl, situacao } from "../data/produtos";
import { Linha, Historico } from "../components/Graficos";

export default function Home() {
  const [loja, setLoja] = useState("Todas");
  const [busca, setBusca] = useState("");
  const destaque = produtos[0];
  const sd = situacao(destaque);

  const lista = produtos.filter(
    (p) => (loja === "Todas" || p.loja === loja) && p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <>
      <header className="topo">
        <a className="marca" href="#">
          <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true"><polyline points="1,3 9,6 16,12 22,11 29,17" className="logoLinha" /></svg>
          rasstro
        </a>
        <nav><a href="#ofertas">Ofertas</a><a href="#como">Como funciona</a></nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <h1>Todo preço deixa um rastro. Veja o dele antes de comprar.</h1>
            <p>Acompanhamos produtos do Mercado Livre, Shopee, Amazon e Magalu e mostramos se o preço de hoje é bom de verdade, comparado ao histórico.</p>
            <a className="botao" href="#ofertas">Ver ofertas</a>
          </div>
          <div className="painel">
            <p className="pNome">{destaque.nome}</p>
            <p className="pPreco">{brl(destaque.preco)}</p>
            <p className={`sel ${sd.tom}`}>{sd.rotulo}: {Math.abs(sd.dif).toFixed(0)}% {sd.dif >= 0 ? "abaixo" : "acima"} da média</p>
            <Historico p={destaque} />
            <p className="pLeg">Últimos 12 meses · exemplo</p>
          </div>
        </section>

        <section id="ofertas" className="ofertas">
          <h2>Ofertas monitoradas</h2>
          <div className="filtros">
            <input type="search" placeholder="Buscar produto" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar produto" />
            <div className="chips">
              {["Todas", ...lojas].map((l) => (
                <button key={l} className={l === loja ? "chip on" : "chip"} onClick={() => setLoja(l)} aria-pressed={l === loja}>{l}</button>
              ))}
            </div>
          </div>

          {lista.length === 0 ? (
            <p className="vazio">Nenhum produto encontrado. Tente outra busca ou escolha outra loja.</p>
          ) : (
            <div className="grade">
              {lista.map((p) => {
                const s = situacao(p);
                return (
                  <article key={p.id} className="card">
                    <span className="loja">{p.loja}</span>
                    <h3>{p.nome}</h3>
                    <div className={`linha ${s.tom}`}><Linha dados={p.historico} /></div>
                    <p className="preco">{brl(p.preco)}</p>
                    <p className={`sel ${s.tom}`}>{s.rotulo}</p>
                    <p className="med">Média: {brl(p.media)} · Mínimo: {brl(p.minimo)}</p>
                    <a className="botao peq" href={p.url} target="_blank" rel="noopener noreferrer sponsored">Ver na loja</a>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="como" className="como">
          <h2>Como funciona</h2>
          <ol>
            <li><b>Guardamos o preço.</b> Todo dia o RASSTRO consulta cada produto e registra o valor.</li>
            <li><b>Comparamos com o histórico.</b> Só chamamos de oferta quando o preço está abaixo do que o produto costuma custar.</li>
            <li><b>Você decide.</b> Se o preço subiu antes de cair, mostramos isso no gráfico.</li>
          </ol>
        </section>
      </main>

      <footer className="rodape">
        <p>Os produtos e preços exibidos agora são exemplos. Alguns links podem gerar comissão para o RASSTRO, sem custo extra para você.</p>
      </footer>
    </>
  );
}
