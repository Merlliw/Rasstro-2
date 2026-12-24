"use client";
import {useEffect,useState,useRef} from "react";
import {brl} from "../data/produtos";
import "./arte.css";
import "./vitrine.css";

// Ofertas observadas na vitrine pública da loja, sem extrapolar o histórico.
const consulta = "2026-12-24";
const catalogo = [
  ["Samsung Galaxy A07","128 GB · Verde","Tecnologia",809.1,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/celular-samsung-galaxy-a07-128gb-verde-4gb-ram-tela-67-cam-dupla-selfie-8mp/p/240466200/te/ga07/"],
  ["Samsung Buds Core","Bluetooth · Branco","Tecnologia",203.4,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/p/240580400/ea/fobt/"],
  ["Grill Elgin Brunch Time","800 W · 127 V","Casa e cozinha",59.9,"grill","#ff9966","https://www.magazinevoce.com.br/magazinelionellojas/sanduicheira-e-grill-elgin-brunch-time-800w-chapa-antiaderente-127v/p/gj2c8ca5d1/ep/gset/"],
  ["Mondial Super Power","40 cm · 140 W","Climatização",146.74,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-mondial-super-power-40cm-6-pas-3-velocidades-140w/p/231203900/ar/arvm/"],
  ["Apple iPhone 15","128 GB · Preto","Tecnologia",3799,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-15-128gb-preto-61-48mp-ios-5g/p/238035600/te/ip15/"],
  ["Escova Mondial ES-02-BI","1200 W · 3 temperaturas","Beleza",102.9,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-mondial-es-02-bi-1200w-3-niveis-de-temperatura-tourmaline-ion/p/237252900/pf/esse/"],
  ["Ar portátil Hisense","12.000 BTUs · Frio","Climatização",2497.55,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-12-000-btus-hisense-frio-ap-12cwbrnps01/p/242281700/ar/arpr/"],
  ["Taças Haus Concept Lotus","6 peças · 150 ml","Casa e cozinha",34,"taça","#c2afff","https://www.magazinevoce.com.br/magazinelionellojas/jogo-de-tacas-de-vidro-para-sobremesa-transparente-150ml-6-pecas-haus-concept-lotus/p/238303600/ud/tcsb/"]
].map(([nome,detalhe,grupo,preco,tipo,cor,url])=>({nome,detalhe,grupo,preco,tipo,cor,url,loja:"Magalu"}));

function Arte({p}){
 const c=p.cor;
 return <svg width="100%" height="100%" viewBox="0 0 240 142" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 <circle cx="120" cy="71" r="58" fill={c} fillOpacity=".09" stroke="none"/>
 <ellipse cx="120" cy="128" rx="51" ry="5" fill="#000" opacity=".22" stroke="none"/>
 {p.tipo==="celular"&&<g transform="rotate(12 120 71)"><rect x="91" y="16" width="58" height="110" rx="11" fill={c}/><rect x="96" y="21" width="25" height={p.nome.startsWith("Apple")?25:41} rx="10" fill="#121931" stroke="none"/><circle cx="105" cy="30" r="5"/><circle cx={p.nome.startsWith("Apple")?113:105} cy={p.nome.startsWith("Apple")?38:51} r="5"/><path d="M133 27h3" stroke="#101936"/></g>}
 {p.tipo==="fone"&&<g>{[0,1].map(i=><g key={i} transform={i?"translate(240 0) scale(-1 1)":""}><path d="M100 31C73 19 55 42 68 64Q74 73 86 72V92Q86 106 99 103Q107 102 107 91V57Z" fill={c}/><rect x="94" y="33" width="19" height="27" rx="9" fill="#fff"/><path d="M75 49q0-8 9-10M95 91v3" stroke="#283458"/></g>)}</g>}
 {p.tipo==="grill"&&<g><path d="M57 91L78 41Q81 31 96 31H144Q159 31 162 41L183 91V102Q183 111 170 111H70Q57 111 57 102Z" fill="#26304a"/><path d="M57 91H183M82 81L91 61H149L158 81" stroke={c}/><rect x="80" y="80" width="80" height="17" rx="7" fill="#111831"/><path d="M114 44h12" stroke={c} strokeWidth="6"/></g>}
 {p.tipo==="ventilador"&&<g><path d="M115 94V117H90L84 124H156L150 117H125V94" fill={c}/><circle cx="120" cy="60" r="44" fill="#182950"/>{Array.from({length:6},(_,i)=><path key={i} transform={"rotate("+i*60+" 120 60)"} d="M119 59Q93 36 113 27Q135 23 119 59" fill={c} stroke="none"/>) }<circle cx="120" cy="60" r="8" fill="#111933"/></g>}
 {p.tipo==="escova"&&<g transform="rotate(33 120 71)"><rect x="110" y="64" width="20" height="61" rx="10" fill={c}/><rect x="99" y="12" width="42" height="70" rx="19" fill="#351f45"/>{[26,36,46,56,66].map(y=><path key={y} d={"M94 "+y+"h52"} stroke={c}/>)}<path d="M120 95v9" stroke="#351f45"/></g>}
 {p.tipo==="ar"&&<g><rect x="85" y="17" width="70" height="106" rx="11" fill="#d9ecff"/><rect x="92" y="26" width="56" height="32" rx="5" fill="#162342"/><path d="M97 36H143M97 47H143M97 110H143" stroke={c}/><path d="M114 69h12" stroke="#283458"/></g>}
 {p.tipo==="taça"&&[0,1].map(i=><g key={i} transform={i?"translate(29 12)":"translate(-29 -9)"}><path d="M84 42H156Q149 76 120 76Q91 76 84 42ZM120 76V105M100 105H140" fill={c} fillOpacity=".5"/><ellipse cx="120" cy="42" rx="36" ry="6" fill="#33325d"/></g>)}
 </svg>
}
function Grafico({h,w="100%",cor="#439d12"}){
 const min=Math.min(...h),max=Math.max(...h);
 const pts=h.map((v,i)=>[3+i*194/(h.length-1),54-48*(v-min)/(max-min||1)].join(",")).join(" ");
 return <svg width={w} viewBox="0 0 200 60" role="img" aria-label={"Histórico registrado: "+h.map(brl).join(", ")}>
 <polygon fill={cor} opacity=".1" points={"3,60 "+pts+" 197,60"}/>
 <polyline points={pts} stroke={cor} fill="none" strokeWidth="3" strokeLinejoin="round"/></svg>
}
function Sino(){
 return <svg width="19" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4ZM10 21q2 2 4 0"/></svg>
}
function normal(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}
export default function Home(){
 const [links,setLinks]=useState([]),[fav,F]=useState([]),[metas,M]=useState({});
 const [q,Q]=useState(""),[qTopo,QT]=useState(""),[termo,T]=useState(""),[cat,C]=useState("Destaques"),[loja,L]=useState("Todas"),[ordem,O]=useState("Padrão");
 const [msg,D]=useState(""),[ativo,A]=useState(null),[ok,K]=useState(false);
 const dialog=useRef(null);
 const [vigente,V]=useState(false);
 useEffect(()=>{
  const atualizar=()=>V(new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date())===consulta);
  atualizar();const timer=setInterval(atualizar,30000);return ()=>clearInterval(timer);
 },[]);
 useEffect(()=>{
  try{
   const read=(k,d)=>JSON.parse(localStorage.getItem(k)||d);
   setLinks(read(chave,localStorage.getItem("rasstro:links:v1")||"[]").map(restaurar).filter(Boolean));
   F(read("rs:fav","[]").filter(n=>catalogo.some(p=>p.nome===n)));M(Object.fromEntries(Object.entries(read("rs:metas","{}")).filter(([n])=>catalogo.some(p=>p.nome===n))));K(true);
  }catch{D("Não foi possível ler os dados deste navegador.")}
 },[]);
 useEffect(()=>{
  const els=document.querySelectorAll("#rs .reveal");
  if(!("IntersectionObserver" in window)){els.forEach(el=>el.classList.add("in"));return}
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}})},{threshold:0.08,rootMargin:"0px 0px -24px 0px"});
  els.forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight){el.classList.add("in")}else{obs.observe(el)}});
  return ()=>obs.disconnect();
 },[cat,loja,termo,ordem,vigente,fav]);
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
   const item=restaurar(v);if(item)item.nome=catalogo.find(p=>p.url===item.url)?.nome||"";
   if(!item)return D("Use o endereço completo do produto, com https://. Abra links curtos na loja antes de copiar.");
   if(links.some(x=>x.chave===item.chave))return D("Esse produto já está nos seus links.");
   if(gravar(chave,[item,...links],setLinks)){Q("");D("Link salvo. Registre o preço em Meus links.");document.getElementById("salvos").scrollIntoView()}
  }else{filtrar("Destaques");T(v);Q(v);document.getElementById("vitrine").scrollIntoView()}
 }
 const mostrar=(p)=>{A(p);dialog.current.showModal()};
 const lista=catalogo.filter(p=>(cat==="Destaques"||(cat==="Favoritos"&&fav.includes(p.nome))||(cat==="Até R$ 100"&&(!vigente||p.preco<=100))||cat===p.grupo)
 &&(loja==="Todas"||p.loja===loja)&&normal(p.nome+" "+p.grupo+" "+p.detalhe+" "+p.loja).includes(normal(termo)))
 .sort((a,b)=>ordem==="Nome"?a.nome.localeCompare(b.nome,"pt-BR"):vigente&&ordem==="Menor preço"?a.preco-b.preco:0);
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
 <button onClick={()=>mostrar(null)}>Minhas metas ({Object.keys(metas).length})</button>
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
 <p>Descubra produtos e acompanhe os preços que você salvar.</p>
 <form className="search" onSubmit={buscar}>
 <input aria-label="Produto ou link" maxLength={4096} value={q} onChange={e=>{Q(e.target.value);D("")}} placeholder="Busque um produto ou cole o link"/>
 <button className="cta" disabled={!ok&&/^https?:/i.test(q.trim())}>{/^(https?:|www\.)/i.test(q.trim())?"Salvar link":"Buscar"}</button>
 </form><div role="status" style={{marginTop:10}}>{msg}</div></div>
 <div className="glass hero-in"><strong className="lime">Seleção Magalu</strong><div style={{height:138}}><Arte p={catalogo[0]}/></div><a href="#vitrine" onClick={()=>filtrar("Destaques")}>Ver os 8 produtos ↓</a></div>
 </div></div>
 <div className="wrap">
 <section className="section" id="vitrine">
 <div className="row spread reveal"><h2>Vitrine RASSTRO</h2><span className="tag">Magalu · Lionellojas</span></div>
 <p className="aviso">Podemos receber comissão pelas compras nos links desta vitrine. {vigente?"Preços no Pix consultados em 24/12/2026, sem frete. ":""}Confira o preço e a disponibilidade na loja. Imagens ilustrativas.</p>
 <div className="row controls">
 {["Destaques",...(vigente?["Até R$ 100"]:[]),"Tecnologia","Casa e cozinha","Climatização","Beleza","Favoritos"].map(c=><button key={c} className={cat===c?"on":""} aria-pressed={cat===c} onClick={()=>filtrar(c)}>{c}</button>)}
 <select aria-label="Ordenar por" value={vigente?ordem:ordem==="Nome"?"Nome":"Padrão"} onChange={e=>O(e.target.value)}><option value="Padrão">Ordenar</option>{vigente&&<option>Menor preço</option>}<option>Nome</option></select>
 </div>
 {termo&&<p>Busca por “{termo}”</p>}
 {!lista.length&&<p>Nenhum produto nesta seleção. <button onClick={()=>filtrar("Destaques")}>Mostrar todos</button></p>}
 <div className="cards">{lista.map((p,idx)=>{
 const f=fav.includes(p.nome);
 return <article key={p.nome} className="reveal" style={{"--d":Math.min(idx*55,330)+"ms"}}>
 <div className="photo magfoto" style={{background:"radial-gradient(ellipse at 50% 100%,"+p.cor+"55,transparent 78%),#101933"}}>
 <a className="desenho" href={p.url} target="_blank" rel="sponsored noopener" aria-label={"Ver "+p.nome+" no Magalu"}><Arte p={p}/></a>
 <button className="heart" disabled={!ok} aria-pressed={f} aria-label={"Favoritar "+p.nome} onClick={()=>gravar("rs:fav",f?fav.filter(n=>n!==p.nome):[...fav,p.nome],F)}>{f?"♥":"♡"}</button></div>
 <div className="info"><small>{p.grupo}</small><h3>{p.nome}</h3><small>{p.detalhe}</small>
 {vigente&&<div className="pix"><strong className="value">{brl(p.preco)}</strong> no Pix</div>}
 <div className="row actions"><a className="magbuy" href={p.url} target="_blank" rel="sponsored noopener">Ver no Magalu ↗</a>
 <button aria-label={"Definir meta para "+p.nome} onClick={()=>mostrar(p)} style={{color:metas[p.nome]?"#073ff5":"inherit"}}><Sino/></button></div></div>
 </article>})}</div></section>
<section className="sheet reveal" id="salvos"><h3>Meus links ({links.length})</h3>
 <p>Salve um link pela busca acima e registre o preço que viu na loja. Os dados ficam neste navegador e neste endereço. Sem consulta automática ou envio de notificações.</p>
 {links.map(p=><Registro key={p.chave} item={p} salvar={novo=>gravar(chave,links.map(x=>x.chave===p.chave?novo:x),setLinks)} remover={()=>gravar(chave,links.filter(x=>x.chave!==p.chave),setLinks)}/>)}
 </section>
 <footer>RASSTRO · Compra, pagamento e entrega pela loja de destino.</footer>
 </div></main>
 <dialog ref={dialog} aria-label="Metas de preço">
 <div className="row spread"><strong>{ativo?"Definir meta":"Minhas metas"}</strong><button onClick={()=>dialog.current.close()}>Fechar ×</button></div>
 {ativo?<div key={ativo.nome}><h3 style={{marginTop:16}}>{ativo.nome}</h3>
 <a className="store-cta" href={ativo.url} target="_blank" rel="sponsored noopener">Ver no Magalu ↗</a>
 <form onSubmit={meta}><p><label htmlFor="meta">Preço desejado em reais</label></p>
 <div className="row"><input id="meta" name="meta" type="number" step="0.01" min="0.01" defaultValue={metas[ativo.nome]??(vigente?ativo.preco:"")} required style={{width:145}}/>
 <button className="cta" disabled={!ok}>Salvar meta</button></div></form></div>
 :<div>{!Object.keys(metas).length&&<p>Use o sino de um produto para definir uma meta.</p>}
 {catalogo.filter(p=>metas[p.nome]).map(p=><div key={p.nome} className="line"><strong>{p.nome}</strong>
 <p>Meta de {brl(metas[p.nome])}{vigente?(p.preco<=metas[p.nome]?" · Preço consultado dentro da meta":" · Preço consultado acima da meta"):""}</p>
 <button onClick={()=>A(p)}>Editar</button> <button onClick={()=>{const nova={...metas};delete nova[p.nome];gravar("rs:metas",nova,M)}}>Remover</button></div>)}</div>}
 <p><small>Metas salvas neste navegador. Não enviamos notificações.</small></p>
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
  } else if (["magazineluiza.com.br","magalu.com","m.magazineluiza.com.br","magazinevoce.com.br"].includes(host)) {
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
