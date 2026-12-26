export function ler(storage,k,padrao,validar) {
  const raw=storage.getItem(k);
  if(raw===null)return padrao;
  const valor=JSON.parse(raw);
  if(!validar(valor))throw Error("Dados inválidos");
  return valor;
}

export function migrar(catalogo,fav,metas) {
  const ids=new Map(catalogo.map(p=>[p.nome,p.id]));
  const id=k=>ids.get(k)??k;
  const entradas=Object.entries(metas).sort(([a],[b])=>Number(ids.has(b))-Number(ids.has(a)));
  return {favoritos:[...new Set(fav.map(id))],
    metas:Object.fromEntries(entradas.map(([k,v])=>[id(k),v]))};
}

export function vigenteEm(data,agora=new Date()){
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(agora)===data;
}

export function identificar(valor) {
  let u;
  try { u = new URL(valor.trim().replace(/^www\./i,"https://www.")); } catch { return null; }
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
  return { chave: loja + ":" + host.replace(/^(produto|m)\./,"") + ":" + id, loja, id, url: u.origin+u.pathname };
}


export function restaurar(valor){
 const obj=typeof valor==="string"?{url:valor}:valor;
 const link=identificar(obj?.url);
 if(!link)return null;
 return {...link,nome:typeof obj.nome==="string"?obj.nome:"",
  alvo:Number.isSafeInteger(obj.alvo)&&obj.alvo>0?obj.alvo:null,
  historico:Array.isArray(obj.historico)?obj.historico.filter(x=>Number.isSafeInteger(x?.centavos)&&x.centavos>0&&Number.isFinite(Date.parse(x.data))):[]};
}

export function centavos(valor){
 const s=valor.trim().replace(/^R\$\s*/i,"");
 if(!s)return null;
 if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(s)&&!/^\d+\.\d{1,2}$/.test(s))return NaN;
 const n=Math.round(Number((/\.\d{1,2}$/.test(s)?s:s.replace(/\./g,"")).replace(",","."))*100);
 return n>0&&Number.isSafeInteger(n)?n:NaN;
}

export function mesclar(atuais,antigos){
 const lista=new Map(atuais.map(x=>[x.chave,x]));
 for(const bruto of antigos){
  const item=restaurar(bruto);
  if(item&&!lista.has(item.chave))lista.set(item.chave,item);
 }
 return [...lista.values()];
}

export function salvarLocal(storage,versoes,k,v){
 if(storage.getItem(k)!==versoes.get(k))throw Error("Dados alterados em outra aba");
 const raw=JSON.stringify(v);
 storage.setItem(k,raw);
 versoes.set(k,raw);
}
