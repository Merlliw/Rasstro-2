"use client";
import {useEffect,useRef,useState} from "react";
import {getSupabase} from "../lib/supabase";
import "./conta.css";

function telefoneBR(valor){
 const s=valor.replace(/\D/g,"");
 if(!s)return "";
 const n=s.startsWith("55")&&s.length>=12?s.slice(2):s;
 return /^[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(n)?n:null;
}
async function miniatura(file){
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)throw Error();
 const bitmap=await createImageBitmap(file);
 try{
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=192;
  const ctx=canvas.getContext("2d"),s=Math.min(bitmap.width,bitmap.height);
  ctx.fillStyle="#eef2ff";ctx.fillRect(0,0,192,192);
  ctx.drawImage(bitmap,(bitmap.width-s)/2,(bitmap.height-s)/2,s,s,0,0,192,192);
  const url=canvas.toDataURL("image/jpeg",.86);
  if(url.length>100000)throw Error();
  return url;
 }finally{bitmap.close()}
}
function Avatar({nome,foto}){
 return <span className="rs-avatar" aria-hidden="true">{foto?<img alt="" src={foto}/>:nome.trim().slice(0,1).toUpperCase()||"R"}</span>
}
export default function Conta({user,painel,trocar,onPreferencia}){
 const nomeBase=String(user.user_metadata?.full_name||user.email?.split("@")[0]||"Minha conta").slice(0,70);
 const [perfil,P]=useState({nome:nomeBase,foto:"",telefone:"",avisos:false});
 const [draft,D]=useState(perfil),[estado,E]=useState("carregando"),[aviso,M]=useState(""),[tentativa,T]=useState(0);
 const arquivo=useRef(null);
 useEffect(()=>{
  let ativo=true;
  async function carregar(){
   E("carregando");
   try{
    const {data,error}=await getSupabase().from("perfis_alerta").select("nome_exibicao,foto_perfil,whatsapp,aceita_whatsapp").eq("user_id",user.id).maybeSingle();
    if(!ativo)return;
    if(error)throw error;
    const p={nome:data?.nome_exibicao||nomeBase,foto:data?.foto_perfil||"",telefone:data?.whatsapp||"",avisos:!!data?.aceita_whatsapp};
    P(p);D(p);onPreferencia(p.avisos&&!!p.telefone);E("pronto");
   }catch{if(ativo)E("erro")}
  }
  carregar();return ()=>{ativo=false};
 },[user.id,nomeBase,tentativa,onPreferencia]);
 const mudar=patch=>{M("");D(v=>({...v,...patch}))};
 const ocupado=["salvando","foto","saindo"].includes(estado);
 async function foto(e){
  const file=e.target.files?.[0];e.target.value="";
  if(!file)return;
  E("foto");
  try{mudar({foto:await miniatura(file)})}catch{M("Use uma foto JPG, PNG ou WebP de até 5 MB.")}finally{E("pronto")}
 }
 async function salvar(e){
  e.preventDefault();if(estado!=="pronto")return;
  const nome=draft.nome.trim(),telefone=telefoneBR(draft.telefone);
  if(!nome)return M("Preencha o nome de exibição.");
  if(telefone===null||(!telefone&&(draft.telefone.trim()||draft.avisos)))return M("Informe um WhatsApp válido com DDD ou desmarque os avisos e deixe o número vazio.");
  E("salvando");M("");
  try{
   const {error}=await getSupabase().from("perfis_alerta").upsert({user_id:user.id,email:user.email,nome_exibicao:nome,foto_perfil:draft.foto||null,whatsapp:telefone||null,aceita_whatsapp:draft.avisos,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select("user_id").single();
   if(error)throw error;
   const p={...draft,nome,telefone};P(p);D(p);onPreferencia(p.avisos);M("Perfil salvo.");
  }catch{M("Não foi possível salvar. Tente novamente.")}finally{E("pronto")}
 }
 async function sair(outra){
  if(ocupado)return;E("saindo");
  try{
   const {error}=await getSupabase().auth.signOut({scope:"local"});
   if(error)throw error;
   painel.current?.close();
   if(outra)trocar();
  }catch{E("pronto");M("Não foi possível sair. Tente novamente.")}
 }
 return <>
 <button type="button" className="btn-user rs-trigger" aria-label={"Minha conta, "+perfil.nome} aria-haspopup="dialog" onClick={()=>painel.current?.showModal()}>
 <Avatar {...perfil}/><span>{perfil.nome.split(" ")[0]}</span><span aria-hidden="true">⌄</span></button>
 <dialog ref={painel} aria-label="Minha conta" className="rs-drawer" onClose={()=>{D(perfil);M("")}} onCancel={e=>{if(ocupado)e.preventDefault()}}>
 <div className="rs-inner">
 <div className="rs-title"><strong>Minha conta</strong><button type="button" aria-label="Fechar conta" disabled={ocupado} onClick={()=>painel.current.close()}>×</button></div>
 <div className="rs-body">
 <h3>Perfil</h3><p className="rs-email">{user.email}</p>
 {estado==="carregando"?<p>Carregando perfil…</p>:estado==="erro"?<button onClick={()=>T(n=>n+1)}>Recarregar perfil</button>:
 <form onSubmit={salvar}><fieldset disabled={ocupado}>
 <div className="rs-picture"><Avatar {...draft}/><div><input type="file" hidden ref={arquivo} accept="image/jpeg,image/png,image/webp" onChange={foto}/>
 <button type="button" onClick={()=>arquivo.current.click()}>{draft.foto?"Trocar foto":"Adicionar foto"}</button>
 {draft.foto&&<button type="button" onClick={()=>mudar({foto:""})}>Remover</button>}</div></div>
 <label>Nome de exibição<input type="text" maxLength={70} required autoComplete="nickname" value={draft.nome} onChange={e=>mudar({nome:e.target.value})}/></label>
 <section className="rs-notify" id="preferencia-whatsapp">
 <h3>Alertas de preço</h3>
 <label>WhatsApp {draft.avisos?"(obrigatório para avisos)":"(opcional)"}<input type="tel" autoComplete="tel" placeholder="(11) 99999-9999" required={draft.avisos} maxLength={22} value={draft.telefone} onChange={e=>mudar({telefone:e.target.value})}/></label>
 <label className="rs-choice"><input type="checkbox" checked={draft.avisos} onChange={e=>mudar({avisos:e.target.checked})}/>Quero receber avisos de queda de preço pelo WhatsApp quando o envio for ativado.</label>
 <small>Você pode salvar metas sem informar um número. O envio automático ainda não está ativo.</small>
 </section>
 <button className="rs-save" type="submit">{estado==="salvando"?"Salvando…":"Salvar alterações"}</button>
 </fieldset></form>}
 <p role="status">{aviso}</p></div>
 <div className="rs-session"><button disabled={ocupado} onClick={()=>sair(true)}>Entrar com outra conta</button><button disabled={ocupado} onClick={()=>sair(false)}>Sair</button></div>
 </div></dialog></>
}