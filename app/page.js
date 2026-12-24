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
 ["Mouse Logitech G203","Setup gamer","92.3%",[119,99,129,139],[149,145,129,139,119,109,99]],
 ["Teclado Mecânico RGB","Setup gamer",null,[179,159,199,189],[209,199,189,195,179,169,159],"#1a1046","#4f46e5","teclado"],
 ["Smartwatch Amazfit Bip 5","Tecnologia",null,[319,329,289,339],[359,349,339,329,315,299,289],"#0b2447","#073ff5","relogio"],
 ["Cafeteira Expresso Compact","Casa e cozinha",null,[449,479,459,419],[509,499,489,479,455,435,419],"#162a1d","#0b7a55","cafe"],
 ["Cabo USB-C 2m 100W","Tecnologia",null,[49,59,64,69],[71,69,65,62,59,54,49],"#1f1730","#7c3aed","cabo"]
].map(([nome,grupo,x,precos,h,c1,c2,icone])=>{
 const preco=Math.min(...precos);
 return {nome,grupo,x,precos,h,c1,c2,icone,preco,loja:lojas[precos.indexOf(preco)],queda:Math.round(100*(1-preco/h[0]))};
});
function IconeProduto({tipo}){
 const p={fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",className:"p-glyph","aria-hidden":"true"};
 if(tipo==="teclado")return <svg {...p} viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>;
 if(tipo==="relogio")return <svg {...p} viewBox="0 0 24 24"><rect x="6.5" y="6" width="11" height="12" rx="3"/><path d="M9 6V3.5h6V6M9 18v2.5h6V18M12 10v2.5l1.5 1"/></svg>;
 if(tipo==="cafe")return <svg {...p} viewBox="0 0 24 24"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8 5c0 1.2 1 1.2 1 2.4M12 4.5c0 1.2 1 1.2 1 2.4M4 21h14"/></svg>;
 return <svg {...p} viewBox="0 0 24 24"><path d="M7 4v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4"/><path d="M12 11v9M9 20h6M9 4h6"/><rect x="8" y="3" width="8" height="3" rx="1"/></svg>;
}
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
function linkLoja(loja,nome){
 const q=encodeURIComponent(nome);
 if(loja==="Mercado Livre")return "https://lista.mercadolivre.com.br/"+q;
 if(loja==="Shopee")return "https://shopee.com.br/search?keyword="+q;
 if(loja==="Amazon")return "https://www.amazon.com.br/s?k="+q;
 return "https://www.magazineluiza.com.br/busca/"+q+"/";
}
export default function Home(){
 const [links,setLinks]=useState([]),[fav,F]=useState([]),[metas,M]=useState({});
 const [q,Q]=useState(""),[qTopo,QT]=useState(""),[termo,T]=useState(""),[cat,C]=useState("Destaques"),[loja,L]=useState("Todas"),[ordem,O]=useState("Padrão");
 const [msg,D]=useState(""),[ativo,A]=useState(null),[ok,K]=useState(false);
 const dialog=useRef(null);
 useEffect(()=>{
  try{
   const read=(k,d)=>JSON.parse(localStorage.getItem(k)||d);
   setLinks(read(chave,localStorage.getItem("rasstro:links:v1")||"[]").map(restaurar).filter(Boolean));
   F(read("rs:fav","[]"));M(read("rs:metas","{}"));K(true);
  }catch{D("Não foi possível ler os dados deste navegador.")}
 },[]);
 useEffect(()=>{
  const els=document.querySelectorAll("#rs .reveal");
  if(!("IntersectionObserver" in window)){els.forEach(el=>el.classList.add("in"));return}
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}})},{threshold:0.08,rootMargin:"0px 0px -24px 0px"});
  els.forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight){el.classList.add("in")}else{obs.observe(el)}});
  return ()=>obs.disconnect();
 },[cat,loja,termo,ordem]);
 useEffect(()=>{
  const root=document.getElementById("rs");
  if(!root)return;
  let raf=0;
  const apply=()=>{
   raf=0;
   const y=window.scrollY||0;
   const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
   root.style.setProperty("--sy",Math.min(y,900)+"px");
   root.style.setProperty("--sp",Math.min(1,y/max).toFixed(4));
   root.classList.toggle("scrolled",y>36);
  };
  const onScroll=()=>{if(!raf)raf=requestAnimationFrame(apply)};
  apply();
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});
  return ()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);if(raf)cancelAnimationFrame(raf)};
 },[]);
 function gravar(k,d,set){
  if(!ok)return false;
  try{localStorage.setItem(k,JSON.stringify(d));set(d);return true}
  catch{D("Sem acesso ao armazenamento do navegador.");return false}
 }
 function filtrar(c){C(c);L("Todas");T("");Q("");QT("");O("Padrão");D("")}
 function buscarProduto(e){
  e.preventDefault();const v=qTopo.trim();
  filtrar("Destaques");T(v);QT(v);document.getElementById("vitrine").scrollIntoView();
 }
 function buscar(e){
  e.preventDefault();const v=q.trim();
  if(/^(https?:|www\.)/i.test(v)){
   const item=restaurar(v);
   if(!item)return D("Use o endereço completo do produto, com https://. Abra links curtos na loja antes de copiar.");
   if(links.some(x=>x.chave===item.chave))return D("Esse produto já está nos seus links.");
   if(gravar(chave,[item,...links],setLinks)){Q("");D("Link salvo. Registre o preço em Meus links.");document.getElementById("salvos").scrollIntoView()}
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
 <header><div className="scroll-bar" aria-hidden="true"/><nav className="wrap row spread">
 <a href="#" className="logo-mark" aria-label="RASSTRO • Início"><svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#073ff5"/><path d="M9 22V10h7.2c3.2 0 5.3 1.7 5.3 4.5 0 2-1.1 3.5-3 4.1l3.5 3.4h-4.1l-3-3.1h-2.1V22H9zm3.8-6.4h3c1.3 0 2-.6 2-1.6s-.7-1.5-2-1.5h-3v3.1z" fill="#fff"/><circle cx="24" cy="22.5" r="2.6" fill="#b5ff16"/></svg><span>RASSTRO</span></a>
 <form className="nav-search" onSubmit={buscarProduto} role="search">
 <input aria-label="Buscar produtos" maxLength={160} value={qTopo} onChange={e=>QT(e.target.value)} placeholder="Buscar produtos..."/>
 <button type="submit" aria-label="Buscar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
 </form>
 <a className="wide" href="#vitrine" onClick={()=>filtrar("Destaques")}>Vitrine</a>
 <a className="wide" href="#vitrine" onClick={()=>filtrar("Destaques")}>Comparar preços</a>
 <button onClick={()=>mostrar(null)}>Meus alertas ({Object.keys(metas).length})</button>
 <a aria-label="Favoritos" href="#vitrine" onClick={()=>filtrar("Favoritos")}>♡ {fav.length}</a>
 <a href="#salvos">Meus links ({links.length})</a></nav></header>
 <main>
 <div className="banner"><div className="wrap stage">
 <svg className="hero-art" viewBox="0 0 640 360" fill="none" aria-hidden="true">
 <defs>
  <linearGradient id="haLine" x1="60" y1="260" x2="580" y2="90" gradientUnits="userSpaceOnUse">
   <stop offset="0%" stopColor="#073ff5" stopOpacity="0"/>
   <stop offset="50%" stopColor="#2f66ff" stopOpacity="0.85"/>
   <stop offset="100%" stopColor="#b5ff16" stopOpacity="1"/>
  </linearGradient>
  <linearGradient id="haFill" x1="0" y1="100" x2="0" y2="350" gradientUnits="userSpaceOnUse">
   <stop offset="0%" stopColor="#073ff5" stopOpacity="0.28"/>
   <stop offset="100%" stopColor="#073ff5" stopOpacity="0"/>
  </linearGradient>
 </defs>
 <circle cx="430" cy="185" r="150" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1"/>
 <circle cx="430" cy="185" r="105" stroke="#073ff5" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 8"/>
 <circle cx="430" cy="185" r="62" stroke="#b5ff16" strokeOpacity="0.18" strokeWidth="1"/>
 <path d="M50 288 C145 278, 195 205, 285 215 C365 224, 415 112, 495 148 C535 166, 565 130, 592 108 L592 360 L50 360 Z" fill="url(#haFill)"/>
 <path d="M50 288 C145 278, 195 205, 285 215 C365 224, 415 112, 495 148 C535 166, 565 130, 592 108" stroke="url(#haLine)" strokeWidth="3.5" strokeLinecap="round"/>
 <circle className="pulse-dot" cx="592" cy="108" r="14" stroke="#b5ff16" strokeOpacity="0.45" strokeWidth="2"/>
 <circle cx="592" cy="108" r="5.5" fill="#b5ff16"/>
</svg>
 <div className="copy hero-in"><h1>Todo preço deixa<br/>um rastro<span className="lime">.</span></h1>
 <p>Compare lojas e descubra se vale comprar agora.</p>
 <form className="search" onSubmit={buscar}>
 <input aria-label="Produto ou link" maxLength={4096} value={q} onChange={e=>{Q(e.target.value);D("")}} placeholder="Busque um produto ou cole o link"/>
 <button className="cta" disabled={!ok&&/^https?:/i.test(q.trim())}>{/^(https?:|www\.)/i.test(q.trim())?"Salvar link":"Buscar"}</button>
 </form><div role="status" style={{marginTop:10}}>{msg}</div></div>
 <div className="glass hero-in" style={{animationDelay:"120ms"}}><strong><span className="dot-live" aria-hidden="true"/>Histórico de preços</strong><Grafico h={catalogo[0].h} cor="#b5ff16"/><b className="lime">↓ 17%</b> em 7 dias<br/><span>Galaxy S24 · Exemplo</span></div>
 </div></div>
 <div className="wrap">
 <section className="section" id="vitrine">
 <div className="row spread reveal"><h2>Vitrine RASSTRO</h2><span className="tag">Demonstração · preços fictícios</span></div>
 <div className="row controls">
 {["Destaques","Até R$ 100","Setup gamer","Casa e cozinha","Tecnologia","Favoritos"].map(c=><button key={c} className={cat===c?"on":""} aria-pressed={cat===c} onClick={()=>filtrar(c)}>{c}</button>)}
 <select aria-label="Loja com menor preço" value={loja} onChange={e=>L(e.target.value)}><option value="Todas">Todas as lojas</option>{lojas.map(l=><option key={l}>{l}</option>)}</select>
 <select aria-label="Ordenar por" value={ordem} onChange={e=>O(e.target.value)}><option value="Padrão">Ordenar</option><option>Menor preço</option><option>Maior queda</option></select>
 </div>
 {termo&&<p>Busca por “{termo}”</p>}
 {!lista.length&&<p>Nenhum produto nesta seleção. <button onClick={()=>filtrar("Destaques")}>Mostrar todos</button></p>}
 <div className="cards">{lista.map((p,idx)=>{
 const f=fav.includes(p.nome);
 return <article key={p.nome} className="reveal" style={{"--d":Math.min(idx*55,330)+"ms"}}>
 <div className={p.x?"photo rs-art":"photo photo-alt"} style={p.x?{"--x":p.x}:{"--c1":p.c1,"--c2":p.c2}}>
 {!p.x&&<IconeProduto tipo={p.icone}/>}
 <span className="badge">−{p.queda}%</span><button className="heart" disabled={!ok} aria-pressed={f} aria-label={"Favoritar "+p.nome} onClick={()=>gravar("rs:fav",f?fav.filter(n=>n!==p.nome):[...fav,p.nome],F)}>{f?"♥":"♡"}</button></div>
 <div className="info"><h3>{p.nome}</h3><small>{p.loja}</small>
 <div className="row spread"><strong className="value">{brl(p.preco)}</strong><Grafico h={p.h} w="31%"/></div>
 <div className="row actions"><button className="compare" onClick={()=>mostrar(p)}>Comparar preços</button>
 <button aria-label={"Definir meta para "+p.nome} onClick={()=>mostrar(p)} style={{color:metas[p.nome]?"#073ff5":"inherit"}}><Sino/></button></div></div>
 </article>})}</div></section>
<section className="sheet reveal" id="salvos"><h3>Meus links ({links.length})</h3>
 <p>Salve um link pela busca acima e registre o preço que viu na loja. Os dados ficam neste navegador e neste endereço. Sem consulta automática ou envio de notificações.</p>
 {links.map(p=><Registro key={p.chave} item={p} salvar={novo=>gravar(chave,links.map(x=>x.chave===p.chave?novo:x),setLinks)} remover={()=>gravar(chave,links.filter(x=>x.chave!==p.chave),setLinks)}/>)}
 </section>
 <footer>RASSTRO · Versão de teste. Os gráficos mostram a variação simulada em 7 dias. Valores sem frete. Nenhum link de afiliado ativo.</footer>
 </div></main>
 <dialog ref={dialog} aria-label="Comparação e metas">
 <div className="row spread"><strong>{ativo?"Comparar preços":"Meus alertas"}</strong><button onClick={()=>dialog.current.close()}>Fechar ×</button></div>
 {ativo?<div key={ativo.nome}><h3 style={{marginTop:16}}>{ativo.nome}</h3>
 <small>Simulação · 7 dias · sem frete</small><Grafico h={ativo.h} cor="#1246f3"/>
 <div className="row spread"><small>Há 7 dias · {brl(ativo.h[0])}</small><small>Hoje · {brl(ativo.preco)}</small></div>
 {lojas.map((l,i)=>[l,ativo.precos[i]]).sort((a,b)=>a[1]-b[1]).map(([l,v])=><div key={l} className="row spread line"><div><span>{l}{v===ativo.preco?" · Menor preço":""}</span></div><div className="row" style={{gap:10}}><strong>{brl(v)}</strong><a className={v===ativo.preco?"store-cta":"store-link"} href={linkLoja(l,ativo.nome)} target="_blank" rel="noopener noreferrer">Ir para a loja ↗</a></div></div>)}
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
const chave = "rasstro:links:v2";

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


function restaurar(valor){
 const obj=typeof valor==="string"?{url:valor}:valor;
 const link=identificar(obj?.url);
 if(!link)return null;
 return {...link,nome:typeof obj.nome==="string"?obj.nome:"",
  alvo:Number.isSafeInteger(obj.alvo)&&obj.alvo>0?obj.alvo:null,
  historico:Array.isArray(obj.historico)?obj.historico.filter(x=>Number.isSafeInteger(x?.centavos)&&x.centavos>0&&Number.isFinite(Date.parse(x.data))):[]};
}

function centavos(valor){
 const s=valor.trim().replace(/^R\$\s*/i,"");
 if(!s)return null;
 if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(s)&&!/^\d+\.\d{1,2}$/.test(s))return NaN;
 const n=Math.round(Number((/\.\d{1,2}$/.test(s)?s:s.replace(/\./g,"")).replace(",","."))*100);
 return n>0&&Number.isSafeInteger(n)?n:NaN;
}

function Registro({item,salvar,remover}){
 const [aviso,avisar]=useState("");
 const [confirma,confirmar]=useState(false);
 const h=item.historico, ultimo=h.at(-1)?.centavos, anterior=h.at(-2)?.centavos;
 const dinheiro=n=>brl(n/100);
 function registrar(e){
  e.preventDefault();
  const campos=e.currentTarget.elements;
  const nome=campos.nome.value.trim(), alvo=centavos(campos.alvo.value), preco=centavos(campos.preco.value);
  if(Number.isNaN(alvo)||Number.isNaN(preco))return avisar("Use valores positivos, como 149,90.");
  const historico=preco?[...h,{centavos:preco,data:new Date().toISOString()}]:h;
  if(!salvar({...item,nome,alvo,historico}))return avisar("Não foi possível salvar neste navegador.");
  campos.preco.value="";
  avisar(preco?"Preço registrado.":"Dados salvos.");
 }
 return <div className="line" style={{paddingBlock:22,overflowWrap:"anywhere"}}>
  <div className="row spread">
   <div><h3>{item.nome||item.loja+" · "+item.id}</h3>
   <a style={{color:"#073ac6"}} href={item.url} target="_blank" rel="noopener noreferrer">Ver na {item.loja} ↗</a></div>
   {ultimo&&<div><b className="value">{dinheiro(ultimo)}</b>
    {anterior&&<div style={{color:ultimo<=anterior?"#076645":"#973e14"}}>{ultimo===anterior?"Sem mudança":(ultimo<anterior?"Caiu ":"Subiu ")+dinheiro(Math.abs(ultimo-anterior))}</div>}</div>}
  </div>
  {item.alvo&&<p>Meta de {dinheiro(item.alvo)} · <strong>{!ultimo?"Aguardando preço":ultimo<=item.alvo?"Meta atingida":"Faltam "+dinheiro(ultimo-item.alvo)+" de queda"}</strong></p>}
  <form onSubmit={registrar} className="row" style={{alignItems:"end",marginBlock:16}}>
   <label style={{flex:"2 1 200px",minWidth:0}}>Nome do produto<input style={{width:"100%",display:"block"}} name="nome" defaultValue={item.nome} placeholder="Ex. Fone sem fio" maxLength={100}/></label>
   <label style={{flex:"1 1 155px",minWidth:0}}>Novo preço (R$)<input style={{width:"100%",display:"block"}} name="preco" inputMode="decimal" placeholder="149,90" maxLength={18}/></label>
   <label style={{flex:"1 1 155px",minWidth:0}}>Meta opcional (R$)<input style={{width:"100%",display:"block"}} name="alvo" inputMode="decimal" placeholder="120,00" maxLength={18} defaultValue={item.alvo?(item.alvo/100).toFixed(2).replace(".",","):""}/></label>
   <button className="cta">Salvar registro</button>
  </form>
  <div role="status">{aviso}</div>
  {h.length>0&&<details style={{maxWidth:540,marginBlock:14}}>
   <summary style={{cursor:"pointer"}}>Histórico manual ({h.length}) · Menor preço {dinheiro(h.reduce((min,x)=>Math.min(min,x.centavos),ultimo))}</summary>
   {h.length>1&&<Grafico h={h.slice(-30).map(x=>x.centavos/100)} cor="#073ff5"/>}
   {h.length>30&&<small>Gráfico dos últimos 30 registros.</small>}
   <div style={{maxHeight:200,overflowY:"auto"}}>{[...h].reverse().map((x,i)=><div key={i} className="row spread line"><time dateTime={x.data}>{new Date(x.data).toLocaleString("pt-BR")}</time><strong>{dinheiro(x.centavos)}</strong></div>)}</div>
  </details>}
  {confirma?<div className="row">Remover o link e todo o histórico?
   <button onClick={()=>confirmar(false)}>Cancelar</button><button onClick={remover}>Sim, remover</button></div>
  :<button onClick={()=>confirmar(true)}>Remover link</button>}
 </div>
}
