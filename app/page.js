"use client";
import { useEffect, useState } from "react";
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
        <Cadastro />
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

const chave = "rasstro:links:v1";

function identificar(valor) {
  let u;
  try { u = new URL(valor.trim()); } catch { return null; }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
  const host = u.hostname.replace(/^www\./, "");
  const caminho = u.pathname;
  let id, loja;
  if (["amazon.com.br","amazon.com"].includes(host)) {
    id = caminho.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([a-z0-9]{10})(?:\/|$)/i)?.[1]?.toUpperCase();
    loja = "Amazon";
  } else if (["mercadolivre.com.br","produto.mercadolivre.com.br"].includes(host)) {
    id = caminho.match(/\/(?:p\/|up\/)?(MLB-?\d+)(?:[-/]|$)/i)?.[1]?.replace("-","").toUpperCase();
    loja = "Mercado Livre";
  } else if (host === "shopee.com.br") {
    id = caminho.match(/(?:-i\.|\/product\/)(\d+[./]\d+)\/?$/)?.[1]?.replace("/",".");
    loja = "Shopee";
  } else if (["magazineluiza.com.br","magalu.com","m.magazineluiza.com.br"].includes(host)) {
    id = caminho.match(/\/p\/([a-z0-9]+)(?:\/|$)/i)?.[1]?.toLowerCase();
    loja = "Magalu";
  }
  if (!id) return null;
  return { chave: loja + ":" + host.replace(/^(produto|m)\./,"") + ":" + id, loja, id, url: u.href };
}

function Cadastro() {
  const [itens, lista] = useState([]);
  const [aviso, informar] = useState("");
  const [pronto, habilitar] = useState(false);
  useEffect(() => {
    try {
      const dados = JSON.parse(localStorage.getItem(chave) || "[]");
      lista(dados.map(identificar).filter(Boolean));
      habilitar(true);
    } catch { informar("Não foi possível abrir os links salvos neste navegador."); }
  }, []);

  function gravar(novos, mensagem) {
    try {
      localStorage.setItem(chave, JSON.stringify(novos.map(p => p.url)));
      lista(novos);
      informar(mensagem);
      return true;
    } catch { informar("Não foi possível salvar. Confira o armazenamento do navegador."); }
  }

  function salvar(e) {
    e.preventDefault();
    const campo = e.currentTarget.elements.link;
    const item = identificar(campo.value);
    if (!item) return informar("Abra o produto na loja e copie o endereço completo com https://. Links curtos e páginas de busca não são aceitos.");
    if (itens.some(p => p.chave === item.chave)) return informar("Esse produto já está na lista.");
    if (gravar([item, ...itens], "Link salvo • " + item.loja)) campo.value = "";
  }

  return (
    <section id="cadastro" className="ofertas" aria-labelledby="titulo-cadastro">
      <div className="painel">
        <h2 id="titulo-cadastro">Cadastrar produto por link</h2>
        <p style={{margin:"10px 0 18px"}}>Amazon, Mercado Livre, Magalu ou Shopee. Os links ficam só neste navegador. A consulta de preços ainda não está ativa.</p>
        <form onSubmit={salvar}>
          <label htmlFor="link">Endereço completo do produto</label>
          <div style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:6}}>
            <input id="link" name="link" inputMode="url" required maxLength={4096} placeholder="https://…" style={{flex:"1 1 260px",minWidth:0,padding:12,border:"1px solid var(--suave)",borderRadius:10,font:"inherit"}} />
            <button className="botao" disabled={!pronto} style={{border:0,cursor:"pointer",fontSize:16}}>Salvar produto</button>
          </div>
        </form>
        <p role="status" style={{marginTop:10}}>{aviso}</p>
        {itens.length > 0 && <h3 style={{marginTop:20}}>Links salvos ({itens.length})</h3>}
        {itens.map(p => <div key={p.chave} style={{display:"flex",flexWrap:"wrap",gap:12,justifyContent:"space-between",borderTop:"1px solid var(--linha)",paddingTop:12,marginTop:12}}>
          <a href={p.url} target="_blank" rel="noopener noreferrer" style={{overflowWrap:"anywhere",color:"var(--trilha)"}}>{p.loja} · {p.id} ↗</a>
          <button type="button" aria-label={"Remover " + p.loja + " " + p.id} style={{background:"none",border:0,color:"var(--alta)",cursor:"pointer",font:"inherit"}} onClick={() => gravar(itens.filter(i => i.chave !== p.chave), "Link removido.")}>Remover</button>
        </div>)}
      </div>
    </section>
  );
}
