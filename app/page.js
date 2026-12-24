"use client";
import {useEffect,useState,useRef} from "react";
import {lojas,brl} from "../data/produtos";
import "./arte.css";
import "./vitrine.css";

// Valores exclusivamente demonstrativos, na ordem de lojas.
const catalogo=[
 ["Galaxy S24 128 GB","Tecnologia","6.55%",[2649,2690,2499,2799],[2999,2890,2790,2850,2699,2599,2499]],
 ["Redmi Buds 5","Tecnologia","35.15%",[189,198,211,229],[239,224,235,210,219,205,189]],
 ["Air Fryer 4L","Casa e cozinha","63.7%",[369,399,389,349],[449,459,419,429,389,369,349]],
 ["Mouse Logitech G203","Setup gamer","92.3%",[119,99,129,139],[149,145,129,139,119,109,99]]
].map(([nome,grupo,x,precos,h])=>{
 const preco=Math.min(...precos);
 return {nome,grupo,x,precos,h,preco,loja:lojas[precos.indexOf(preco)],queda:Math.round(100*(1-preco/h[0]))};
});
function Grafico({h,w="100%",cor="#439d12"}){
 const min=Math.min(...h),max=Math.max(...h);
 const pts=h.map((v,i)=>[3+i*194/(h.length-1),54-48*(v-min)/(max-min||1)].join(",")).join(" ");
 return <svg width={w} viewBox="0 0 200 60" role="img" aria-label={"Histórico ilustrativo: "+h.map(brl).join(", ")}>
 <polygon fill={cor} opacity=".1" points={"3,60 "+pts+" 197,60"}/>
 <polyline points={pts} stroke={cor} fill="none" strokeWidth="3" strokeLinejoin="round"/></svg>
}
function Sino(){
 return <svg width="19" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4ZM10 21q2 2 4 0"/></svg>
}
function normal(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}
export default function Home(){
 const [links,setLinks]=useState([]),[fav,F]=useState([]),[metas,M]=useState({});
 const [q,Q]=useState(""),[termo,T]=useState(""),[cat,C]=useState("Destaques"),[loja,L]=useState("Todas"),[ordem,O]=useState("Padrão");
 const [msg,D]=useState(""),[ativo,A]=useState(null),[ok,K]=useState(false);
 const dialog=useRef(null);
 useEffect(()=>{
  try{
   const read=(k,d)=>JSON.parse(localStorage.getItem(k)||d);
   setLinks(read(chave,"[]").map(identificar).filter(Boolean));
   F(read("rs:fav","[]"));M(read("rs:metas","{}"));K(true);
  }catch{D("Não foi possível ler os dados deste navegador.")}
 },[]);
 function gravar(k,d,set){
  if(!ok)return false;
  try{localStorage.setItem(k,JSON.stringify(k===chave?d.map(p=>p.url):d));set(d);return true}
  catch{D("Sem acesso ao armazenamento do navegador.");return false}
 }
 function filtrar(c){C(c);L("Todas");T("");Q("");O("Padrão");D("")}
 function buscar(e){
  e.preventDefault();const v=q.trim();
  if(/^(https?:|www\.)/i.test(v)){
   const item=identificar(v);
   if(!item)return D("Use o endereço completo do produto, com https://. Abra links curtos na loja antes de copiar.");
   if(links.some(x=>x.chave===item.chave))return D("Esse produto já está nos seus links.");
   if(gravar(chave,[item,...links],setLinks)){Q("");D("Link da "+item.loja+" salvo neste navegador. A consulta automática ainda não está ativa.")}
  }else{filtrar("Destaques");T(v);Q(v);document.getElementById("vitrine").scrollIntoView()}
 }
 const mostrar=(p)=>{A(p);dialog.current.showModal()};
 const lista=catalogo.filter(p=>(cat==="Destaques"||(cat==="Favoritos"&&fav.includes(p.nome))||(cat==="Até R$ 100"&&p.preco<=100)||cat===p.grupo)
 &&(loja==="Todas"||p.loja===loja)&&normal(p.nome+" "+p.grupo+" "+p.loja).includes(normal(termo)))
 .sort((a,b)=>ordem==="Menor preço"?a.preco-b.preco:ordem==="Maior queda"?b.queda-a.queda:0);
 function meta(e){
  e.preventDefault();if(gravar("rs:metas",{...metas,[ativo.nome]:Number(e.currentTarget.elements.meta.value)},M)){
   dialog.current.close();mostrar(null)
  }
 }
 return <div id="rs">
 <header><nav className="wrap row spread">
 <a href="#" className="rs-logo" aria-label="RASSTRO • Início"/>
 <a className="wide" href="#vitrine" onClick={()=>filtrar("Destaques")}>Vitrine</a>
 <a className="wide" href="#vitrine" onClick={()=>filtrar("Destaques")}>Comparar preços</a>
 <button onClick={()=>mostrar(null)}>Meus alertas ({Object.keys(metas).length})</button>
 <a aria-label="Favoritos" href="#vitrine" onClick={()=>filtrar("Favoritos")}>♡ {fav.length}</a>
 <a href="#salvos">Meus links ({links.length})</a></nav></header>
 <main>
 <div className="banner"><div className="wrap stage">
 <div className="headphones rs-art" aria-hidden="true"/>
 <div className="copy"><h1>Todo preço deixa<br/>um rastro<span className="lime">.</span></h1>
 <p>Compare lojas e descubra se vale comprar agora.</p>
 <form className="search" onSubmit={buscar}>
 <input aria-label="Produto ou link" maxLength={4096} value={q} onChange={e=>{Q(e.target.value);D("")}} placeholder="Busque um produto ou cole o link"/>
 <button className="cta" disabled={!ok&&/^https?:/i.test(q.trim())}>{/^(https?:|www\.)/i.test(q.trim())?"Salvar link":"Buscar"}</button>
 </form><div role="status" style={{marginTop:10}}>{msg}</div></div>
 <div className="glass"><strong>Histórico de preços</strong><Grafico h={catalogo[0].h} cor="#b5ff16"/><b className="lime">↓ 17%</b> em 7 dias<br/><span>Galaxy S24 · Exemplo</span></div>
 </div></div>
 <div className="wrap">
 <section className="section" id="vitrine">
 <div className="row spread"><h2>Vitrine RASSTRO</h2><span className="tag">Demonstração · preços fictícios</span></div>
 <div className="row controls">
 {["Destaques","Até R$ 100","Setup gamer","Casa e cozinha","Tecnologia","Favoritos"].map(c=><button key={c} className={cat===c?"on":""} aria-pressed={cat===c} onClick={()=>filtrar(c)}>{c}</button>)}
 <select aria-label="Loja com menor preço" value={loja} onChange={e=>L(e.target.value)}><option value="Todas">Todas as lojas</option>{lojas.map(l=><option key={l}>{l}</option>)}</select>
 <select aria-label="Ordenar por" value={ordem} onChange={e=>O(e.target.value)}><option value="Padrão">Ordenar</option><option>Menor preço</option><option>Maior queda</option></select>
 </div>
 {termo&&<p>Busca por “{termo}”</p>}
 {!lista.length&&<p>Nenhum produto nesta seleção. <button onClick={()=>filtrar("Destaques")}>Mostrar todos</button></p>}
 <div className="cards">{lista.map(p=>{
 const f=fav.includes(p.nome);
 return <article key={p.nome}>
 <div className="photo rs-art" style={{"--x":p.x}}>
 <span className="badge">−{p.queda}%</span><button className="heart" disabled={!ok} aria-pressed={f} aria-label={"Favoritar "+p.nome} onClick={()=>gravar("rs:fav",f?fav.filter(n=>n!==p.nome):[...fav,p.nome],F)}>{f?"♥":"♡"}</button></div>
 <div className="info"><h3>{p.nome}</h3><small>{p.loja}</small>
 <div className="row spread"><strong className="value">{brl(p.preco)}</strong><Grafico h={p.h} w="31%"/></div>
 <div className="row actions"><button className="compare" onClick={()=>mostrar(p)}>Comparar preços</button>
 <button aria-label={"Definir meta para "+p.nome} onClick={()=>mostrar(p)} style={{color:metas[p.nome]?"#073ff5":"inherit"}}><Sino/></button></div></div>
 </article>})}</div></section>
<section className="sheet" id="salvos"><h3>Meus links ({links.length})</h3>
 <p>Cole o link completo de um produto na busca para salvá-lo neste navegador. A consulta automática de preços ainda está em desenvolvimento.</p>
 {links.map(p=><div key={p.chave} className="row spread line"><a style={{overflowWrap:"anywhere"}} href={p.url} target="_blank" rel="noopener noreferrer">{p.loja} · {p.id} ↗</a>
 <button onClick={()=>gravar(chave,links.filter(l=>l.chave!==p.chave),setLinks)}>Remover</button></div>)}
 </section>
 <footer>RASSTRO · Versão de teste. Os gráficos mostram a variação simulada em 7 dias. Valores sem frete. Nenhum link de afiliado ativo.</footer>
 </div></main>
 <dialog ref={dialog} aria-label="Comparação e metas">
 <div className="row spread"><strong>{ativo?"Comparar preços":"Meus alertas"}</strong><button onClick={()=>dialog.current.close()}>Fechar ×</button></div>
 {ativo?<div key={ativo.nome}><h3 style={{marginTop:16}}>{ativo.nome}</h3>
 <small>Simulação · 7 dias · sem frete</small><Grafico h={ativo.h} cor="#1246f3"/>
 <div className="row spread"><small>Há 7 dias · {brl(ativo.h[0])}</small><small>Hoje · {brl(ativo.preco)}</small></div>
 {lojas.map((l,i)=>[l,ativo.precos[i]]).sort((a,b)=>a[1]-b[1]).map(([l,v])=><div key={l} className="row spread line"><span>{l}{v===ativo.preco?" · Menor preço":""}</span><strong>{brl(v)}</strong></div>)}
 <form onSubmit={meta}><p><label htmlFor="meta">Preço desejado em reais</label></p>
 <div className="row"><input id="meta" name="meta" type="number" step="0.01" min="0.01" defaultValue={metas[ativo.nome]??ativo.preco} required style={{width:145}}/>
 <button className="cta" disabled={!ok}>Salvar meta</button></div></form></div>
 :<div>{!Object.keys(metas).length&&<p>Use o sino de um produto para definir uma meta.</p>}
 {catalogo.filter(p=>metas[p.nome]).map(p=><div key={p.nome} className="line"><strong>{p.nome}</strong>
 <p>Meta de {brl(metas[p.nome])} · {p.preco<=metas[p.nome]?"Atingida na simulação":"Acima da meta na simulação"}</p>
 <button onClick={()=>A(p)}>Editar</button> <button onClick={()=>{const nova={...metas};delete nova[p.nome];gravar("rs:metas",nova,M)}}>Remover</button></div>)}</div>}
 <p><small>Metas de demonstração salvas neste navegador. Não enviamos notificações.</small></p>
 </dialog></div>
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

