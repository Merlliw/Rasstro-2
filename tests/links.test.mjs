import test from "node:test";
import assert from "node:assert/strict";
import {mesclar, salvarLocal, restaurar, centavos, vigenteEm, ler, migrar} from "../lib/links.mjs";

const link=restaurar("www.amazon.com.br/dp/B000000000?tag=teste#ref");
test("Normalização e restrições de URL",()=>{
 assert.equal(link.url,"https://www.amazon.com.br/dp/B000000000");
 for(const u of ["http://amazon.com.br","https://example.org","https://a@amazon.com.br","https://amazon.com.br:8080"])
  assert.equal(restaurar(u+"/dp/B000000000"),null);
});
test("Centavos",()=>{
 for(const [x,v] of [["1.234,56",123456],["149.90",14990],["",null],["0",NaN],["-1",NaN],["1,234",NaN]]) assert.equal(centavos(x),v);
});
test("Meia-noite de São Paulo",()=>{
 assert.ok(vigenteEm("2026-12-24",new Date("2026-12-25T02:59:59Z")));
 assert.ok(!vigenteEm("2026-12-24",new Date("2026-12-25T03:00:00Z")));
});
test("Migração mantém IDs, órfãos e prioridade do valor novo",()=>{
 const v=migrar([{nome:"X",id:"id"}],["X","Y","id"],{id:9,X:8,Y:1});
 assert.deepEqual(v,{favoritos:["id","Y"],metas:{id:9,Y:1}});
 assert.deepEqual(migrar([{nome:"Z",id:"id"}],v.favoritos,v.metas),v);
});
test("Coleções independentes",()=>{
 const s={getItem:k=>k==="a"?"{":"[]"};
 assert.throws(()=>ler(s,"a",[],Array.isArray));
 assert.deepEqual(ler(s,"b",[],Array.isArray),[]);
});
test("Importação preserva histórico atual e evita duplicatas",()=>{
 const atual={...link,alvo:500};
 assert.deepEqual(mesclar([atual],[link,link,"inválido"]),[atual]);
});
test("Persistência e remoção isoladas, incluindo conflito entre abas",()=>{
 const dados=new Map(),v=new Map([["a",null],["b",null]]);
 const local={getItem:k=>dados.get(k)??null,setItem:(k,x)=>dados.set(k,x)};
 salvarLocal(local,v,"a",[link]);
 salvarLocal(local,v,"b",[link]);
 const outra=new Map(v);
 salvarLocal(local,v,"a",[]);
 assert.throws(()=>salvarLocal(local,outra,"a",[link]));
 assert.deepEqual(JSON.parse(dados.get("a")),[]);
 assert.deepEqual(JSON.parse(dados.get("b")),[link]);
});
