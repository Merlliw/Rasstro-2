"use client";
import {useEffect,useState,useRef} from "react";
import {brl} from "../data/produtos";
import {getSupabase} from "../lib/supabase";
import Conta from "./Conta";
import "./arte.css";
import "./vitrine.css";

// Ofertas observadas na vitrine pública da loja, sem extrapolar o histórico.
const consulta = "2026-12-24";
const lojaMagalu="https://www.magazinevoce.com.br/magazinelionellojas/";
const maisVendidos=[
 ["Todos os destaques","review---4"],
 ["Tecnologia","category---IN--ET--TE--GA--EA--TB--CI"],
 ["Casa","category---UD--CM--CJ--FS--MO"],
 ["Beleza","category---PF--CP"],
 ["Eletros","category---EP--ED"],
 ["Esporte","category---ES--MD"]
];
function pesquisaMagalu(v){
 if(!v||v.length>120||/@|:|\/|www\.|\.[a-z]{2,}|(?:\d\D*){10}/i.test(v))return "";
 const palavras=v.trim().split(/\s+/);
 if(!palavras.some(x=>/[a-z0-9]/i.test(normal(x))))return "";
 return lojaMagalu+"busca/"+palavras.map(encodeURIComponent).join("+")+"/";
}
function corresponde(p,v){
 const texto=normal([p.nome,p.detalhe,p.grupo,p.loja,p.url.split("/")[4].replace(/-/g," ")].join(" "));
 return normal(v).split(/\s+/).every(x=>texto.includes(x));
}
const catalogo = [
  ["Samsung Galaxy A07","128 GB · Verde","Tecnologia",809.1,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/celular-samsung-galaxy-a07-128gb-verde-4gb-ram-tela-67-cam-dupla-selfie-8mp/p/240466200/te/ga07/",["https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-a07-128gb-verde-4gb-ram-tela-67-cam-dupla-selfie-8mp/magazineluiza/240466200/ca9a3d13b2073d79e74e39bced53f9a3.jpg","https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-a07-128gb-verde-4gb-ram-tela-67-cam-dupla-selfie-8mp/magazineluiza/240466200/00830bc12cf2ec736da1f2b503594af4.jpg","https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-a07-128gb-verde-4gb-ram-tela-67-cam-dupla-selfie-8mp/magazineluiza/240466200/50dec8eaa5a11dae4989dfcd2a7fa4fd.jpg"]],
  ["Samsung Buds Core","Bluetooth · Branco","Tecnologia",203.4,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/p/240580400/ea/fobt/",["https://a-static.mlcdn.com.br/800x560/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/magazineluiza/240580400/489bdb4bbaa038d173845d40eb8bf3a3.jpg","https://a-static.mlcdn.com.br/800x560/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/magazineluiza/240580400/7028ce834f3ced92861e57d626faff81.jpg"]],
  ["Grill Elgin Brunch Time","800 W · 127 V","Casa e cozinha",59.9,"grill","#ff9966","https://www.magazinevoce.com.br/magazinelionellojas/sanduicheira-e-grill-elgin-brunch-time-800w-chapa-antiaderente-127v/p/gj2c8ca5d1/ep/gset/",["https://a-static.mlcdn.com.br/800x560/sanduicheira-e-grill-elgin-brunch-time-800w-chapa-antiaderente-127v/bumpermagazine/brunch-time-elgin-127v-mgl-full/7dfdb8b9541d2344cba91d04167f4b8a.jpg","https://a-static.mlcdn.com.br/800x560/sanduicheira-e-grill-elgin-brunch-time-800w-chapa-antiaderente-127v/bumpermagazine/brunch-time-elgin-127v-mgl-full/132e14a6b73cc82de009c78a486588c1.jpg"]],
  ["Mondial Super Power","40 cm · 140 W","Climatização",146.74,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-mondial-super-power-40cm-6-pas-3-velocidades-140w/p/231203900/ar/arvm/",["https://a-static.mlcdn.com.br/800x560/ventilador-mondial-super-power-40cm-6-pas-3-velocidades-140w/magazineluiza/231203900/ab6e90496a4d9f602916d4ce7283772a.jpg","https://a-static.mlcdn.com.br/800x560/ventilador-mondial-super-power-40cm-6-pas-3-velocidades-140w/magazineluiza/231203900/3157ea589b68e97a101360d002fa1c13.jpg"]],
  ["Apple iPhone 15","128 GB · Preto","Tecnologia",3799,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-15-128gb-preto-61-48mp-ios-5g/p/238035600/te/ip15/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-15-128gb-preto-61-48mp-ios-5g/magazineluiza/238035600/03397854ad9bb086d8deb49a86361df2.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-15-128gb-preto-61-48mp-ios-5g/magazineluiza/238035600/5b779b2e5b8932c9cb33ca3e2b1ef5f7.jpg"]],
  ["Escova Mondial ES-02-BI","1200 W · 3 temperaturas","Beleza",102.9,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-mondial-es-02-bi-1200w-3-niveis-de-temperatura-tourmaline-ion/p/237252900/pf/esse/",["https://a-static.mlcdn.com.br/800x560/escova-secadora-mondial-es-02-bi-1200w-3-niveis-de-temperatura-tourmaline-ion/magazineluiza/237252900/7903f76ed357412870a429dbdd75780c.jpg","https://a-static.mlcdn.com.br/800x560/escova-secadora-mondial-es-02-bi-1200w-3-niveis-de-temperatura-tourmaline-ion/magazineluiza/237252900/775578553bdab7edc1c7197be82da7f7.jpg"]],
  ["Ar portátil Hisense","12.000 BTUs · Frio","Climatização",2497.55,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-12-000-btus-hisense-frio-ap-12cwbrnps01/p/242281700/ar/arpr/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12-000-btus-hisense-frio-ap-12cwbrnps01/magazineluiza/242281700/f6a126887181785c4f0c6ae41039d485.jpg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12-000-btus-hisense-frio-ap-12cwbrnps01/magazineluiza/242281700/6cc8268efc518ab117fc848283aa0bb2.jpg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12-000-btus-hisense-frio-ap-12cwbrnps01/magazineluiza/242281700/686291c92b58a9e9fc5470f79abf6aff.jpg"]],
  ["Taças Haus Concept Lotus","6 peças · 150 ml","Casa e cozinha",34,"taça","#c2afff","https://www.magazinevoce.com.br/magazinelionellojas/jogo-de-tacas-de-vidro-para-sobremesa-transparente-150ml-6-pecas-haus-concept-lotus/p/238303600/ud/tcsb/",["https://a-static.mlcdn.com.br/800x560/jogo-de-tacas-de-vidro-para-sobremesa-transparente-150ml-6-pecas-haus-concept-lotus/magazineluiza/238303600/bdb4c9583348c98fc83a63a6bdf99559.jpg","https://a-static.mlcdn.com.br/800x560/jogo-de-tacas-de-vidro-para-sobremesa-transparente-150ml-6-pecas-haus-concept-lotus/magazineluiza/238303600/856b0e85a2c1569ddeadb1572a9c9f5e.jpg"]],
  ["Monitor Gamer Acer Nitro 27\"","Full HD · 120 Hz · IPS","Setup gamer",872.1,"celular","#5b8cff","https://www.magazinevoce.com.br/magazinelionellojas/monitor-gamer-acer-nitro-series-kg273-g0bi-27-full-hd-120hz-ips-1ms-hdmi-um-hx3aa-005/p/240015700/in/mogm/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/monitor-gamer-acer-nitro-series-kg273-g0bi-27-full-hd-120hz-ips-1ms-hdmi-um-hx3aa-005/magazineluiza/240015700/6e546eff0fa3f896e20368bbf66af122.jpg","https://a-static.mlcdn.com.br/800x560/monitor-gamer-acer-nitro-series-kg273-g0bi-27-full-hd-120hz-ips-1ms-hdmi-um-hx3aa-005/magazineluiza/240015700/4ebcc79cc72edf83e62a7f4705fbc25a.jpg"]],
  ["EA Sports FC 26 (PS5)","Eletronic Arts","Setup gamer",333.87,"celular","#69ff9c","https://www.magazinevoce.com.br/magazinelionellojas/ea-sports-fc26-para-ps5-eletronic-arts/p/240470000/ga/eafc/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/ea-sports-fc26-para-ps5-eletronic-arts/magazineluiza/240470000/92698f438b343634f4d0b84a3e50c8d7.jpg"]],
  ["Controle Gamer Bluetooth","PC, SmartTV e Console","Setup gamer",71.05,"celular","#7c8cff","https://www.magazinevoce.com.br/magazinelionellojas/controle-gamer-para-pc-smarttv-e-console-wireless-bluetooth-gamers-e-sports-entretenimento-mztech/p/bfk0992gc0/ga/ctvd/?seller_id=mzcell",["https://a-static.mlcdn.com.br/800x560/controle-gamer-para-pc-smarttv-e-console-wireless-bluetooth-gamers-e-sports-entretenimento-mztech/mzcell/control-gamer-bt/d776473df283972d0c643d485d9ed2c6.jpeg","https://a-static.mlcdn.com.br/800x560/controle-gamer-para-pc-smarttv-e-console-wireless-bluetooth-gamers-e-sports-entretenimento-mztech/mzcell/control-gamer-bt/cb49046264ea7ab268931feb577994ea.jpeg","https://a-static.mlcdn.com.br/800x560/controle-gamer-para-pc-smarttv-e-console-wireless-bluetooth-gamers-e-sports-entretenimento-mztech/mzcell/control-gamer-bt/524ddf8a6fdabbf98c5c483ef05b4ed2.jpeg"]],
  ["Mouse Sem Fio RGB Open Zee","2.4 GHz · Recarregável","Setup gamer",27.44,"celular","#b5ff16","https://www.magazinevoce.com.br/magazinelionellojas/mouse-sem-fio-2-4-ghz-optico-recarregavel-gamer-usb-led-rgb-wirelles-usb-notebook-open-zee/p/afa5a077cc/in/mger/?seller_id=ricari",["https://a-static.mlcdn.com.br/800x560/mouse-sem-fio-2-4-ghz-optico-recarregavel-gamer-usb-led-rgb-wirelles-usb-notebook-open-zee/ricari/ct-0019-p/21fb1211b1db9560ca322d06c7b36542.jpeg","https://a-static.mlcdn.com.br/800x560/mouse-sem-fio-2-4-ghz-optico-recarregavel-gamer-usb-led-rgb-wirelles-usb-notebook-open-zee/ricari/ct-0019-p/55740fe06d74755f0031d256bb935f54.jpeg","https://a-static.mlcdn.com.br/800x560/mouse-sem-fio-2-4-ghz-optico-recarregavel-gamer-usb-led-rgb-wirelles-usb-notebook-open-zee/ricari/ct-0019-p/1db067bff70be096b3d672bf492c6507.jpeg"]],
  ["Notebook Acer Aspire Go i5","8 GB RAM · 512 GB SSD","Tecnologia",3959.1,"celular","#9db2ff","https://www.magazinevoce.com.br/magazinelionellojas/notebook-acer-aspire-go-intel-core-i5-13420h-8gb-ram-512gb-ssd-156-full-hd-windows-11-ag15-71p-53gm/p/240354400/in/nota/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/notebook-acer-aspire-go-intel-core-i5-13420h-8gb-ram-512gb-ssd-156-full-hd-windows-11-ag15-71p-53gm/magazineluiza/240354400/417e5f805eb3b3b9651670c5192c8c37.jpg","https://a-static.mlcdn.com.br/800x560/notebook-acer-aspire-go-intel-core-i5-13420h-8gb-ram-512gb-ssd-156-full-hd-windows-11-ag15-71p-53gm/magazineluiza/240354400/93b9d4f4f7fcd5ea151be1c6aed9484f.jpg"]],
  ["All In One Core i7 SOPHI","16 GB · SSD 256 GB","Tecnologia",3729,"celular","#80a4ff","https://www.magazinevoce.com.br/magazinelionellojas/all-in-one-computador-completo-intel-core-i7-ssd-256gb-pc-16gb-ram-tela-238-win11-full-hd-office-sophi/p/ffh4g7d2jj/in/inao/?seller_id=eldersshop",["https://a-static.mlcdn.com.br/800x560/all-in-one-computador-completo-intel-core-i7-ssd-256gb-pc-16gb-ram-tela-238-win11-full-hd-office-sophi/eldersshop/ce240soptovr1/4fdb70a5909260631404ad453e20eedf.jpeg"]],
  ["Ar Split HQ Inverter 12.000 BTUs","Frio · 220 V","Climatização",1759,"ar","#64d2ff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-split-hq-hi-wall-inverter-12-000-btu-h-frio-monofasico-branco-viht12co3s2s713-220v/p/fd78j79c9d/ar/aciv/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hq-hi-wall-inverter-12-000-btu-h-frio-monofasico-branco-viht12co3s2s713-220v/comprebel2/88881/989bed47cb1a5703d900053172a34345.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hq-hi-wall-inverter-12-000-btu-h-frio-monofasico-branco-viht12co3s2s713-220v/comprebel2/88881/74abf3299569a2fa414685e871a47b3b.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hq-hi-wall-inverter-12-000-btu-h-frio-monofasico-branco-viht12co3s2s713-220v/comprebel2/88881/ef2ae31fea86386832eb9608831b873f.jpeg"]],
  ["Ar Split Hisense Inverter 9.000 BTUs","Wi-Fi · Frio · 220 V","Climatização",1559,"ar","#72e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-split-hi-efficiency-hisense-9000-btus-frio-as-09tw2rlchb00-inverter-wi-fi-220v/p/adk878f772/ar/aciv/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hi-efficiency-hisense-9000-btus-frio-as-09tw2rlchb00-inverter-wi-fi-220v/engageeletroful/6562/4e4dbb8de12986e12a7faae51956fdc0.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hi-efficiency-hisense-9000-btus-frio-as-09tw2rlchb00-inverter-wi-fi-220v/engageeletroful/6562/24f1ea66b4179af620bd411a62bfaed1.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-split-hi-efficiency-hisense-9000-btus-frio-as-09tw2rlchb00-inverter-wi-fi-220v/engageeletroful/6562/08614860e55a1a777ae039d80c2ca623.jpeg"]],
  ["Air Fryer Forno Mondial 12L","AFO-12L-BI · 110 V","Casa e cozinha",631.75,"grill","#ffb366","https://www.magazinevoce.com.br/magazinelionellojas/fritadeira-air-fryer-forno-oven-12l-mondial-afo-12l-bi-110v/p/he2f3e17c8/ep/efso/?seller_id=negociunoficial",["https://a-static.mlcdn.com.br/800x560/fritadeira-air-fryer-forno-oven-12l-mondial-afo-12l-bi-110v/negociunoficial/11831/508e5917971a923ec7ae78025e2247c2.jpg","https://a-static.mlcdn.com.br/800x560/fritadeira-air-fryer-forno-oven-12l-mondial-afo-12l-bi-110v/negociunoficial/11831/4ae11cdce67ba1966202683f88597e4c.jpg"]],
  ["Cafeteira Electrolux ECM22","30 xícaras · 220 V","Casa e cozinha",274.43,"grill","#a8b4d8","https://www.magazinevoce.com.br/magazinelionellojas/cafeteira-eletrica-electrolux-30-xicaras-eficiente-com-jarra-inox-potencia-de-750w-ecm22-220v/p/efefk2gfbc/ep/cafe/?seller_id=worldtronicscomercioeletronicosl",["https://a-static.mlcdn.com.br/800x560/cafeteira-eletrica-electrolux-30-xicaras-eficiente-com-jarra-inox-potencia-de-750w-ecm22-220v/worldtronicscomercioeletronicosl/ecm22ox220/7005e1a20eaf8ec8e181cdfb94910107.jpg","https://a-static.mlcdn.com.br/800x560/cafeteira-eletrica-electrolux-30-xicaras-eficiente-com-jarra-inox-potencia-de-750w-ecm22-220v/worldtronicscomercioeletronicosl/ecm22ox220/71ce6c5a7281334e366c67e1e6494555.jpg"]],
  ["Liquidificador Oster 1400 Full","Preto · 127 V","Casa e cozinha",189.99,"grill","#9aa8c7","https://www.magazinevoce.com.br/magazinelionellojas/liquidificador-oster-1400-full-preto-127v/p/adf55g36ea/ep/liqu/?seller_id=lojaslebiscuit",["https://a-static.mlcdn.com.br/800x560/liquidificador-oster-1400-full-preto-127v/lojaslebiscuit/2147306248/2dff58dcc1ef19c3abe3a9c866f4b3da.jpg","https://a-static.mlcdn.com.br/800x560/liquidificador-oster-1400-full-preto-127v/lojaslebiscuit/2147306248/78e9a3f4ae174e857b924a63e156a326.jpeg"]],
  ["Shampoo Sebastian No Breaker","Cabelos · Tratamento","Beleza",273.04,"escova","#ffd166","https://www.magazinevoce.com.br/magazinelionellojas/shampoo-sebastian-no-breaker/p/cc66j3k45k/pf/licp/?seller_id=epocacosmeticos-integra",["https://a-static.mlcdn.com.br/800x560/shampoo-sebastian-no-breaker/epocacosmeticos-integra/217845/138779d953e5c08dabcdfd58d1d203b1.jpeg"]],
  ["Lip Tint Gel Mia Make Gummy","Longa duração","Beleza",11.19,"escova","#ff7aa2","https://www.magazinevoce.com.br/magazinelionellojas/lip-tint-gel-mia-make-gummy-tint-labial-longa-duracao-efeito-natural/p/ha7ckbbfe4/pf/lptt/?seller_id=sapphirelinhaprofessional",["https://a-static.mlcdn.com.br/800x560/lip-tint-gel-mia-make-gummy-tint-labial-longa-duracao-efeito-natural/sapphirelinhaprofessional/d3a4bc30c0a611f0998442010a480d47/2172da98f7bf91949896cbc4aba3df64.jpeg","https://a-static.mlcdn.com.br/800x560/lip-tint-gel-mia-make-gummy-tint-labial-longa-duracao-efeito-natural/sapphirelinhaprofessional/d3a4bc30c0a611f0998442010a480d47/338d022e0a666c0617fe84413f605621.jpeg","https://a-static.mlcdn.com.br/800x560/lip-tint-gel-mia-make-gummy-tint-labial-longa-duracao-efeito-natural/sapphirelinhaprofessional/d3a4bc30c0a611f0998442010a480d47/3fd3cd935d018dc184e794e30b0aae6d.jpeg"]],
  ["Jogo Batatinhas Voadoras","Lulie Kids · Brinquedo","Casa e cozinha",15.9,"taça","#ffcf40","https://www.magazinevoce.com.br/magazinelionellojas/jogo-batatinhas-voadoras-lulie-kids/p/240348200/br/jomo/",["https://a-static.mlcdn.com.br/800x560/jogo-batatinhas-voadoras-lulie-kids/magazineluiza/240348200/60791fefe4edf123f2d103128b89d2df.jpg"]],
  ["Amaciante Ypê Concentrado 1,5L","Ninfa das Águas","Casa e cozinha",28.15,"taça","#c7b8ff","https://www.magazinevoce.com.br/magazinelionellojas/amaciante-concentrado-ype-15l-frasco-loccitane-ninfa-das-aguas/p/gd746a87gd/me/amro/",["https://a-static.mlcdn.com.br/800x560/amaciante-concentrado-ype-15l-frasco-loccitane-ninfa-das-aguas/ypeoficial/me0000873/a8a92cb11c5310c47e2a1f9a59351fb9.jpeg","https://a-static.mlcdn.com.br/800x560/amaciante-concentrado-ype-15l-frasco-loccitane-ninfa-das-aguas/ypeoficial/me0000873/8b8df8b1ae3a53085c0ce6af8f205939.jpeg","https://a-static.mlcdn.com.br/800x560/amaciante-concentrado-ype-15l-frasco-loccitane-ninfa-das-aguas/ypeoficial/me0000873/4e255095c678c463d259da3dc9eb37ae.jpeg","https://a-static.mlcdn.com.br/800x560/amaciante-concentrado-ype-15l-frasco-loccitane-ninfa-das-aguas/ypeoficial/me0000873/42b218b62d1e248f4438855870bbd74c.jpeg"]],
  ["Smart TV 32\" Samsung HD","Tizen 2025","TV e áudio",1329.05,"celular","#5a8aff","https://www.magazinevoce.com.br/magazinelionellojas/smart-tv-32-samsung-hd-un32h5000fgxzd-tizen-2025/p/240145000/et/elit/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/smart-tv-32-samsung-hd-un32h5000fgxzd-tizen-2025/magazineluiza/240145000/20b50bddc35c6cd3a8dd333d7924149a.jpg","https://a-static.mlcdn.com.br/800x560/smart-tv-32-samsung-hd-un32h5000fgxzd-tizen-2025/magazineluiza/240145000/ead53f4acb3b87bab4c7c3adb229bd9e.jpg","https://a-static.mlcdn.com.br/800x560/smart-tv-32-samsung-hd-un32h5000fgxzd-tizen-2025/magazineluiza/240145000/95489d4ec51a2bbbbd976dc08c5ad693.jpg"]],
  ["Smart TV 55\" TCL 4K MiniLED","120Hz · Google TV","TV e áudio",4049.1,"celular","#7aa0ff","https://www.magazinevoce.com.br/magazinelionellojas/smart-tv-55-tcl-4k-uhd-miniled-55c6k-120hz-google-tv-google-assistente-4-hdmi-2-usb/p/240162700/et/elit/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/smart-tv-55-tcl-4k-uhd-miniled-55c6k-120hz-google-tv-google-assistente-4-hdmi-2-usb/magazineluiza/240162700/364555d05b59d41548a0f657d4649f42.jpg","https://a-static.mlcdn.com.br/800x560/smart-tv-55-tcl-4k-uhd-miniled-55c6k-120hz-google-tv-google-assistente-4-hdmi-2-usb/magazineluiza/240162700/3ea8cfffe9109a0bbee0020ab4779da5.jpg"]],
  ["JBL Boombox 4 Bluetooth","210W · À prova d'água","TV e áudio",2429.1,"fone","#ff7a45","https://www.magazinevoce.com.br/magazinelionellojas/caixa-de-som-jbl-boombox-4-bluetooth-amplificada-portatil-a-prova-de-agua-210w-usb-c/p/241522400/ea/jbla/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/caixa-de-som-jbl-boombox-4-bluetooth-amplificada-portatil-a-prova-de-agua-210w-usb-c/magazineluiza/241522400/0aafafffec27348e50f3781a0e5d2bbb.jpg","https://a-static.mlcdn.com.br/800x560/caixa-de-som-jbl-boombox-4-bluetooth-amplificada-portatil-a-prova-de-agua-210w-usb-c/magazineluiza/241522400/e49305867f6e5661901863ca2602f236.jpg"]],
  ["JBL PartyBox 130 Bluetooth","200W RMS · Portátil","TV e áudio",2159.1,"fone","#ff6b6b","https://www.magazinevoce.com.br/magazinelionellojas/caixa-de-som-jbl-partybox-130-bluetooth-amplificada-portatil-200w-rms-usb/p/242303400/ea/jbla/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/caixa-de-som-jbl-partybox-130-bluetooth-amplificada-portatil-200w-rms-usb/magazineluiza/242303400/e7d2008653cf2e6fe0d9c1d4a4715206.jpg","https://a-static.mlcdn.com.br/800x560/caixa-de-som-jbl-partybox-130-bluetooth-amplificada-portatil-200w-rms-usb/magazineluiza/242303400/cc2a769949485a233618b3ed5cdb99dd.jpg","https://a-static.mlcdn.com.br/800x560/caixa-de-som-jbl-partybox-130-bluetooth-amplificada-portatil-200w-rms-usb/magazineluiza/242303400/621c757e7d3412a6cf678982fe46b88e.jpg"]],
  ["Fogão 4 Bocas Esmaltec Ideal Pop","Preto · 4120","Casa e cozinha",538.2,"grill","#9aa8c7","https://www.magazinevoce.com.br/magazinelionellojas/fogao-4-bocas-esmaltec-preto-ideal-pop-4120/p/238635100/ed/fg4b/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/fogao-4-bocas-esmaltec-preto-ideal-pop-4120/magazineluiza/238635100/82057a66fa7d9ec9c7c325f63a442cc9.jpg","https://a-static.mlcdn.com.br/800x560/fogao-4-bocas-esmaltec-preto-ideal-pop-4120/magazineluiza/238635100/6b160fd3f9082a70e63a653dd52295f5.jpg"]],
  ["Máquina de Lavar Electrolux 15kg","Essential Care · LED15","Casa e cozinha",2049.9,"ar","#a6c8ff","https://www.magazinevoce.com.br/magazinelionellojas/maquina-de-lavar-electrolux-15kg-branca-essential-care-com-cesto-inox-e-jet-clean-led15/p/kee9b751fb/ed/lava/?seller_id=electrolux",["https://a-static.mlcdn.com.br/800x560/maquina-de-lavar-electrolux-15kg-branca-essential-care-com-cesto-inox-e-jet-clean-led15/electrolux/310118595/8f28978519b6a75179126f235a756f91.jpeg","https://a-static.mlcdn.com.br/800x560/maquina-de-lavar-electrolux-15kg-branca-essential-care-com-cesto-inox-e-jet-clean-led15/electrolux/310118595/2dca4054b457faf6a2771a808ae6d766.jpeg"]],
  ["Geladeira Midea Frost Free 394L","Duplex Inox","Casa e cozinha",2537.97,"ar","#95c4e6","https://www.magazinevoce.com.br/magazinelionellojas/geladeira-refrigerador-midea-frost-free-duplex-inox-394l-mdrt533evd461/p/240733200/ed/ref2/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/geladeira-refrigerador-midea-frost-free-duplex-inox-394l-mdrt533evd461/magazineluiza/240733200/87ba0c2dfe3105c6e194d64eabbd4333.jpg","https://a-static.mlcdn.com.br/800x560/geladeira-refrigerador-midea-frost-free-duplex-inox-394l-mdrt533evd461/magazineluiza/240733200/dcb5ec40af52672ad855b2db0aed913a.jpg"]],
  ["Bicicleta Infantil Aro 16 Breeze","Com rodinhas · Pink","Esporte",585.64,"ventilador","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/bicicleta-infantil-com-rodinhas-aro-16-breeze-branco-e-pink-verden-bikes/p/fbcj9909h0/es/elbi/?seller_id=samoabr",["https://a-static.mlcdn.com.br/800x560/bicicleta-infantil-com-rodinhas-aro-16-breeze-branco-e-pink-verden-bikes/samoabr/10009/399f4a8b0be37940bbb734d15cfe4230.jpeg","https://a-static.mlcdn.com.br/800x560/bicicleta-infantil-com-rodinhas-aro-16-breeze-branco-e-pink-verden-bikes/samoabr/10009/2af50fc86bb1d7f88b1fe96325e8a7fb.jpeg","https://a-static.mlcdn.com.br/800x560/bicicleta-infantil-com-rodinhas-aro-16-breeze-branco-e-pink-verden-bikes/samoabr/10009/1d88f024f64cd4ca29045e01b9571e86.jpeg"]],
  ["Bicicleta Elétrica Smartway 1000W","Aro 14 · Turbo","Esporte",4478.78,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/bicicleta-eletrica-smartway-turbo-1000w-aro-14-com-cesto-e-acelerador-para-uso-urbano/p/cgakj022kj/es/bclt/?seller_id=house4",["https://a-static.mlcdn.com.br/800x560/bicicleta-eletrica-smartway-turbo-1000w-aro-14-com-cesto-e-acelerador-para-uso-urbano/house4/18012622/0b297a6ed5e9ea5186664e1f26feaff8.jpeg","https://a-static.mlcdn.com.br/800x560/bicicleta-eletrica-smartway-turbo-1000w-aro-14-com-cesto-e-acelerador-para-uso-urbano/house4/18012622/f724bf91c8ade4a35882debde0e2031a.jpeg","https://a-static.mlcdn.com.br/800x560/bicicleta-eletrica-smartway-turbo-1000w-aro-14-com-cesto-e-acelerador-para-uso-urbano/house4/18012622/56d83121b26ac09b4ef9966e9ece82a6.jpeg"]],
  ["Martelete Nakasaki 1200W","Rotativo Rompedor","Ferramentas",362.81,"grill","#ffd166","https://www.magazinevoce.com.br/magazinelionellojas/martelete-nakasaki-furadeira-industrial-potente-rotativo-rompedor-1200w-knakasaki/p/hj794kjk6a/fs/otfs/?seller_id=brasilusaimports",["https://a-static.mlcdn.com.br/800x560/martelete-nakasaki-furadeira-industrial-potente-rotativo-rompedor-1200w-knakasaki/brasilusaimports/marte00220v/497fa7a41ed948e1797558ce2df5253e.jpeg","https://a-static.mlcdn.com.br/800x560/martelete-nakasaki-furadeira-industrial-potente-rotativo-rompedor-1200w-knakasaki/brasilusaimports/marte00220v/c0feb5a0ce718277d804c8a5a172b95c.jpeg","https://a-static.mlcdn.com.br/800x560/martelete-nakasaki-furadeira-industrial-potente-rotativo-rompedor-1200w-knakasaki/brasilusaimports/marte00220v/29b74f24da09e1e94b0b0cd87972b05a.jpeg"]],
  ["Caneta Detectora de Tensão HTI","LED e Laser","Ferramentas",38.17,"escova","#ffd166","https://www.magazinevoce.com.br/magazinelionellojas/caneta-detectora-de-tensao-chave-teste-de-voltagem-sem-contato-com-lanterna-led-e-laser-hti/p/kh199bdc83/fs/dtdt/?seller_id=lascosasstore",["https://a-static.mlcdn.com.br/800x560/caneta-detectora-de-tensao-chave-teste-de-voltagem-sem-contato-com-lanterna-led-e-laser-hti/lascosasstore/15859348680/6aca6ce903f7813411169e8d5ba3b1db.jpeg","https://a-static.mlcdn.com.br/800x560/caneta-detectora-de-tensao-chave-teste-de-voltagem-sem-contato-com-lanterna-led-e-laser-hti/lascosasstore/15859348680/38a0f90faa8645d8c27c1f5f4fea894b.jpeg","https://a-static.mlcdn.com.br/800x560/caneta-detectora-de-tensao-chave-teste-de-voltagem-sem-contato-com-lanterna-led-e-laser-hti/lascosasstore/15859348680/49b1d1938d807aef06a9a34d44a4715d.jpeg"]],
  ["Sofá Milão 3 Lugares Bouclê","Pés em madeira","Móveis",1136.61,"taça","#d7c3a8","https://www.magazinevoce.com.br/magazinelionellojas/sofa-milao-3-lugares-boucle-classico-fixo-pes-em-madeira-casa-imperial/p/bbej3e5bej/mo/cjsl/?seller_id=imperiooestofados",["https://a-static.mlcdn.com.br/800x560/sofa-milao-3-lugares-boucle-classico-fixo-pes-em-madeira-casa-imperial/imperiooestofados/mil204/1fd22abea12e8205b430db96d321132d.jpeg"]],
  ["Aparador Buffet Adega New Odin","Pés palito · Cantinho café","Móveis",279.65,"taça","#c9b399","https://www.magazinevoce.com.br/magazinelionellojas/aparador-buffet-adega-bar-new-odin-pes-palito-cantinho-cafe-varias-cores-ej-moveis/p/hd4202a8ee/mo/bamo/?seller_id=expressomoveison-line",["https://a-static.mlcdn.com.br/800x560/aparador-buffet-adega-bar-new-odin-pes-palito-cantinho-cafe-varias-cores-ej-moveis/expressomoveison-line/855cb532a1aa11edaaa74201ac185019/edb264a481132215c1ca7f2090cbd08e.jpeg"]],
  ["Café Com Deus Pai 2027","Brochura · Capa Verde","Livros",78.99,"taça","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/livro-devocional-cafe-com-deus-pai-2027-brochura-junior-rostirola-capa-verde-velos/p/ek50ag68he/li/liao/?seller_id=msdistribuicoesbiblias",["https://a-static.mlcdn.com.br/800x560/livro-devocional-cafe-com-deus-pai-2027-brochura-junior-rostirola-capa-verde-velos/msdistribuicoesbiblias/lcdp2027/81e8cd070b6f3a349bcad7970c4b1644.jpeg","https://a-static.mlcdn.com.br/800x560/livro-devocional-cafe-com-deus-pai-2027-brochura-junior-rostirola-capa-verde-velos/msdistribuicoesbiblias/lcdp2027/e90905bd7709ea0e930898196741b5bd.jpeg","https://a-static.mlcdn.com.br/800x560/livro-devocional-cafe-com-deus-pai-2027-brochura-junior-rostirola-capa-verde-velos/msdistribuicoesbiblias/lcdp2027/2edc558b8dfdadd8612a64f565b09422.jpeg"]],
  ["Livro Dom Casmurro","Machado de Assis","Livros",17.93,"taça","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/livro-dom-casmurro/p/ag0c3aga58/li/llit/?seller_id=livrosmagic",["https://a-static.mlcdn.com.br/800x560/livro-dom-casmurro/livrosmagic/7161p/d4df779f164ac4ac879c2ebedfd18ef6.jpg"]],
  ["Caixa de Areia Fechada Pet","Gaveta + 2 portas","Pet Shop",160.69,"taça","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/caixa-de-areia-grande-fechada-com-gaveta-duas-portas-a-prova-de-odor-e-protecao-antirespingos-bidalpet/p/fbea633ah8/pe/pcxr/?seller_id=bidalaexpresstore",["https://a-static.mlcdn.com.br/800x560/caixa-de-areia-grande-fechada-com-gaveta-duas-portas-a-prova-de-odor-e-protecao-antirespingos-bidalpet/bidalaexpresstore/0798411980058/8b960bca4deabf245aa6ec073645d852.jpeg"]],
  ["Simparic 20mg (3 comp.)","Cães 5,1–10kg · Zoetis","Pet Shop",186.92,"taça","#b5ff16","https://www.magazinevoce.com.br/magazinelionellojas/simparic-20mg-51-10kg-3-comprimido-zoetis/p/cc78cka1d6/pe/atcr/?seller_id=mercadopetbebedouro",["https://a-static.mlcdn.com.br/800x560/simparic-20mg-51-10kg-3-comprimido-zoetis/mercadopetbebedouro/326050/ca7b683781bb24e03c6f3fec7807f9e0.jpeg","https://a-static.mlcdn.com.br/800x560/simparic-20mg-51-10kg-3-comprimido-zoetis/mercadopetbebedouro/326050/752216cf0fae32d2886434093d827eb1.jpeg"]],
  ["Nebulizador Portátil MedLevensohn","Ultrassônico ML01","Saúde",175.9,"ar","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/nebulizador-ultrassonico-portatil-ml01-medlevensohn/p/hgg31g1651/cp/bsin/?seller_id=supersaudavelshopping2",["https://a-static.mlcdn.com.br/800x560/nebulizador-ultrassonico-portatil-ml01-medlevensohn/supersaudavelshopping2/39/fe2e0db361c0b91c13387a41b6a1be0f.jpeg","https://a-static.mlcdn.com.br/800x560/nebulizador-ultrassonico-portatil-ml01-medlevensohn/supersaudavelshopping2/39/912dbbf01992467807d4dfe60c994ac8.jpeg","https://a-static.mlcdn.com.br/800x560/nebulizador-ultrassonico-portatil-ml01-medlevensohn/supersaudavelshopping2/39/5afc4a63e6fa5a8498c6b8d4371b9a42.jpeg","https://a-static.mlcdn.com.br/800x560/nebulizador-ultrassonico-portatil-ml01-medlevensohn/supersaudavelshopping2/39/2e74c84c8bb6f035f0d502c08516d985.jpeg"]],
  ["Tablet Samsung Galaxy Tab A11+","11\" · 6GB RAM · 128GB","Tecnologia",1812.57,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/tablet-samsung-galaxy-tab-a11-6gb-ram-128gb-11-android-16-octa-core-wi-fi/p/240941200/tb/taba/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/tablet-samsung-galaxy-tab-a11-6gb-ram-128gb-11-android-16-octa-core-wi-fi/magazineluiza/240941200/51f052dbfcbd7f0a1d3ad4bff1e85e1a.jpg","https://a-static.mlcdn.com.br/800x560/tablet-samsung-galaxy-tab-a11-6gb-ram-128gb-11-android-16-octa-core-wi-fi/magazineluiza/240941200/862384f09b4b8207fe444b7ae3e4fab4.jpg"]],
  ["PlayStation 5 Slim Disk 1TB","1 Controle Branco · Sony","Setup gamer",5099,"celular","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/playstation-5-slim-disk-1tb-1-controle-branco-sony/p/240590800/ga/gap5/?seller_id=magazineluiza",["https://a-static.mlcdn.com.br/800x560/playstation-5-slim-disk-1tb-1-controle-branco-sony/magazineluiza/240590800/2b9ff5f3b931684ae1e9de65f1a289fa.jpg","https://a-static.mlcdn.com.br/800x560/playstation-5-slim-disk-1tb-1-controle-branco-sony/magazineluiza/240590800/99df0547a63b43f4c1f323ab17664fca.jpg"]],
  ["Apple iPhone 16","128 GB · Preto","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-16-128gb-preto-61-48mp-ios-5g/p/238803400/te/ip16/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-16-128gb-preto-61-48mp-ios-5g/magazineluiza/238803400/413893d7a0cb92e33d19a3a3a6b9eea8.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-16-128gb-preto-61-48mp-ios-5g/magazineluiza/238803400/977eb6c64fd0f3fc0be761dc51d418bd.jpg"]],
  ["Samsung Galaxy A17","5G · 128 GB · Preto","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/celular-samsung-galaxy-a17-128gb-5g-4gb-ram-preto-67-cam-tripla-selfie-13mp/p/240465900/te/ga17/",["https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-a17-128gb-5g-4gb-ram-preto-67-cam-tripla-selfie-13mp/magazineluiza/240465900/32801d0de51256c1708083c3c9b70770.jpg","https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-a17-128gb-5g-4gb-ram-preto-67-cam-tripla-selfie-13mp/magazineluiza/240465900/45dc3b7853135308200b99662d2b591f.jpg"]],
  ["JBL Wave Buds 2","Bluetooth · Preto","Tecnologia",null,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/fone-jbl-bluetooth-wave-buds-2-tws-ip54-preto-jblwbuds2blk/p/hhh2h092ag/ea/eafn/",["https://a-static.mlcdn.com.br/800x560/fone-jbl-bluetooth-wave-buds-2-tws-ip54-preto-jblwbuds2blk/gigantec/35285/99a5d9f233e034ad63f26f8a2a2bf0a3.jpeg","https://a-static.mlcdn.com.br/800x560/fone-jbl-bluetooth-wave-buds-2-tws-ip54-preto-jblwbuds2blk/gigantec/35285/32df72b54fc13c38e12613a0988499d2.jpeg","https://a-static.mlcdn.com.br/800x560/fone-jbl-bluetooth-wave-buds-2-tws-ip54-preto-jblwbuds2blk/gigantec/35285/308aa3e49d549a88bb96758d024a71bd.jpeg"]],
  ["Ventilador Mondial VSP-30-B","30 cm · 60 W","Climatização",null,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-mondial-super-power-vsp-30-b-30cm-6-pas-3-velocidades-60w/p/231203700/ar/arvm/",["https://a-static.mlcdn.com.br/800x560/ventilador-mondial-super-power-vsp-30-b-30cm-6-pas-3-velocidades-60w/magazineluiza/231203700/deff931464c4dd6d4f390028519f8334.jpg","https://a-static.mlcdn.com.br/800x560/ventilador-mondial-super-power-vsp-30-b-30cm-6-pas-3-velocidades-60w/magazineluiza/231203700/30f2131122c301ac27f1c6d5b9e0ac75.jpg"]],
  ["Britânia Turbo BVT4000","40 cm · 110 V","Climatização",null,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-britania-turbo-40cm-6-pas-110v-bvt4000/p/bje634e803/ar/arvc/",["https://a-static.mlcdn.com.br/800x560/ventilador-britania-turbo-40cm-6-pas-110v-bvt4000/mobilareletro33/879/415017056aeaa2e4cc07aed8828d969f.jpeg","https://a-static.mlcdn.com.br/800x560/ventilador-britania-turbo-40cm-6-pas-110v-bvt4000/mobilareletro33/879/6a4c621c6dc6794d98ee1a20b2789225.jpeg","https://a-static.mlcdn.com.br/800x560/ventilador-britania-turbo-40cm-6-pas-110v-bvt4000/mobilareletro33/879/ce5425cfcc3aabb8065bcd9aca5ff466.jpeg"]],
  ["Sanduicheira Cadence Click","SAN400 · 127 V","Casa e cozinha",null,"grill","#ff9966","https://www.magazinevoce.com.br/magazinelionellojas/sanduicheira-cadence-click-san400-127v-preto/p/cc8003daj3/ep/gset/",["https://a-static.mlcdn.com.br/800x560/sanduicheira-cadence-click-san400-127v-preto/syma/5168/35ae650cc4bababf411676e2346bc871.jpg","https://a-static.mlcdn.com.br/800x560/sanduicheira-cadence-click-san400-127v-preto/syma/5168/3042348b06c3102a2ed02d1edacb3675.jpg"]],
  ["Mondial Fast Grill","S12 · 127 V","Casa e cozinha",null,"grill","#ff9966","https://www.magazinevoce.com.br/magazinelionellojas/sanduicheira-fast-grill-e-sandwich-mondial-s12-127v/p/afc92542b0/ep/gset/",["https://a-static.mlcdn.com.br/800x560/sanduicheira-fast-grill-e-sandwich-mondial-s12-127v/moctecnologia/01235/97e99766da13a38bf3142ddc50f4d54f.jpg","https://a-static.mlcdn.com.br/800x560/sanduicheira-fast-grill-e-sandwich-mondial-s12-127v/moctecnologia/01235/16503a89774565cca0a5d53b219fd3f9.jpg"]],
  ["Escova Taiff Easy","Secadora · 1200 W","Beleza",null,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-taiff-easy-1200w/p/236323600/pf/esse/",["https://a-static.mlcdn.com.br/800x560/escova-secadora-taiff-easy-1200w/magazineluiza/236323600/f10015aa38b090316afede7de07a58bf.jpg","https://a-static.mlcdn.com.br/800x560/escova-secadora-taiff-easy-1200w/magazineluiza/236323600/ad8dc45586de36c2d98e574ef3604062.jpg"]],
  ["Escova Britânia BEC07R","Cerâmica · 1300 W","Beleza",null,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-britania-ceramica-1300w-infrared-bec07r/p/cd8aeag4bb/pf/esse/",["https://a-static.mlcdn.com.br/800x560/escova-secadora-britania-ceramica-1300w-infrared-bec07r/britaniaoficial/7501/9038cc0c1b507c4ee0100da0afe334c8.jpg","https://a-static.mlcdn.com.br/800x560/escova-secadora-britania-ceramica-1300w-infrared-bec07r/britaniaoficial/7501/9422ac0a992e2f7384c95759373cf4c8.jpg"]],
  ["Philco Soft Beauty Cherry","4 em 1 · Bivolt","Beleza",null,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-philco-4-em-1-bivolt-soft-beauty-cherry/p/ebdd22hd0h/pf/esse/",["https://a-static.mlcdn.com.br/800x560/escova-secadora-philco-4-em-1-bivolt-soft-beauty-cherry/philcooficial/7500/023e6ac9fccec7daf8bf0272b59baec7.jpg","https://a-static.mlcdn.com.br/800x560/escova-secadora-philco-4-em-1-bivolt-soft-beauty-cherry/philcooficial/7500/b9d2eb1060d2e6d59add6bc846f5714d.jpg"]],
  ["Ar portátil Philco PAC12FN","12.000 BTUs · Frio","Climatização",null,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-philco-12-000-btus-frio-pac12fn-branco/p/jg3g000c1e/ar/arpr/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-frio-pac12fn-branco/fidcomex/phpac12fn2br/655775265b3c81824909ea8663e59746.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-frio-pac12fn-branco/fidcomex/phpac12fn2br/b904784ccaa41a1329cbef56037fa521.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-frio-pac12fn-branco/fidcomex/phpac12fn2br/39e15c43dffbb7140e63d9a44267c38f.jpeg"]],
  ["Ar portátil Midea","12.000 BTUs · Frio","Climatização",null,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-12000-btus-conectado-frio-midea/p/ddd35j3621/ar/arpr/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12000-btus-conectado-frio-midea/mideacarrier/mppa-12crv1/4dac97f3c319ade6770e5d74ccd74caa.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12000-btus-conectado-frio-midea/mideacarrier/mppa-12crv1/49ca7e9ff1b59aab7bfc034366d22425.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-12000-btus-conectado-frio-midea/mideacarrier/mppa-12crv1/33ea2ec3a500b2a3ec97969a7791a508.jpeg"]],
  ["Ar portátil Haier","12.000 BTUs · 127 V","Climatização",null,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-haier-12000-btu-h-frio-r32-hmpf-12fc1nbp-branco-127v/p/ed906fdf0h/ar/arpr/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-haier-12000-btu-h-frio-r32-hmpf-12fc1nbp-branco-127v/engage-info/8998/fa4036d9e0dc2231aadaf83542cac45d.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-haier-12000-btu-h-frio-r32-hmpf-12fc1nbp-branco-127v/engage-info/8998/77cb027dae83cad3bf46087d89be390d.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-haier-12000-btu-h-frio-r32-hmpf-12fc1nbp-branco-127v/engage-info/8998/b3f5e38c79bab1cb0dd93dd051d49b4c.jpeg"]],
  ["Motorola Moto G35","5G · 128 GB","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/smartphone-motorola-moto-g35-5g-128gb-tela-6-7-1-000-nits-8gb-ramboost-camera-50mp-selfie-16mp/p/dhf143b6dh/te/mg35/",["https://a-static.mlcdn.com.br/800x560/smartphone-motorola-moto-g35-5g-128gb-tela-6-7-1-000-nits-8gb-ramboost-camera-50mp-selfie-16mp/oficialamericanas/1661901/aa9b09b200917980a3559a8db6f03aa5.jpeg","https://a-static.mlcdn.com.br/800x560/smartphone-motorola-moto-g35-5g-128gb-tela-6-7-1-000-nits-8gb-ramboost-camera-50mp-selfie-16mp/oficialamericanas/1661901/295f3c886ac9d8c4787f456e5fe12239.jpeg"]],
  ["Motorola G56","5G · 256 GB · Cinza","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/smartphone-motorola-g56-256gb-cinza-5g-8gb-de-ram-67-full-hd-cam-dupla-selfie-32mp/p/240247800/te/mg56/",["https://a-static.mlcdn.com.br/800x560/smartphone-motorola-g56-256gb-cinza-5g-8gb-de-ram-67-full-hd-cam-dupla-selfie-32mp/magazineluiza/240247800/1e349acbdb057784af73df6ba15c2edb.jpg","https://a-static.mlcdn.com.br/800x560/smartphone-motorola-g56-256gb-cinza-5g-8gb-de-ram-67-full-hd-cam-dupla-selfie-32mp/magazineluiza/240247800/e03ca036c1702764b48b2d5ec7f84021.jpg"]],
  ["Apple iPhone 17","256 GB · Azul névoa","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-17-256gb-azul-nevoa-63-48mp-ios-5g/p/241268300/te/ip17/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-azul-nevoa-63-48mp-ios-5g/magazineluiza/241268300/40edfff48b6998d510de0ba845e761cc.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-azul-nevoa-63-48mp-ios-5g/magazineluiza/241268300/09ba0c0eecc5e7d0a2d72282b90b0630.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-azul-nevoa-63-48mp-ios-5g/magazineluiza/241268300/1a6cab20f6da6979d7c1d89cc6a4a0be.jpg"]],
  ["Apple iPhone 16e","128 GB · Preto","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-16e-128gb-preto-61-48mp-ios-5g/p/240060000/te/i16e/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-16e-128gb-preto-61-48mp-ios-5g/magazineluiza/240060000/7fe460f151da3de368cff1e38778189d.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-16e-128gb-preto-61-48mp-ios-5g/magazineluiza/240060000/8f99d6331e83fdd9b5a7381e5b3be374.jpg"]],
  ["Samsung Galaxy S25","5G · 256 GB · Azul","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/p/238922700/te/gs25/",["https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/magazineluiza/238922700/ffd2cfec8b28e92f5e95b20940bb46e2.jpg","https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/magazineluiza/238922700/912a0172b00af7f17a3826d83915492d.jpg"]],
  ["Apple AirPods 4","Fones sem fio","Tecnologia",null,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/apple-airpods-4/p/238741300/ea/fngm/",["https://a-static.mlcdn.com.br/800x560/apple-airpods-4/magazineluiza/238741300/0689295595ac982708fbcbf26d961b4b.jpg","https://a-static.mlcdn.com.br/800x560/apple-airpods-4/magazineluiza/238741300/2fc64de43764b2d91f0e7cad43efa70d.jpg"]],
  ["AirPods 4 com ANC","Cancelamento ativo de ruído","Tecnologia",null,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/apple-airpods-4-com-cancelamento-ativo-de-ruido/p/238741200/ea/aair/",["https://a-static.mlcdn.com.br/800x560/apple-airpods-4-com-cancelamento-ativo-de-ruido/magazineluiza/238741200/8aafcf924ebe9bbfe710f768ee861521.jpg","https://a-static.mlcdn.com.br/800x560/apple-airpods-4-com-cancelamento-ativo-de-ruido/magazineluiza/238741200/34ba8d767112516b4a343e8cc55402da.jpg"]],
  ["Philips TAT1209","Bluetooth · Preto","Tecnologia",null,"fone","#e6eaff","https://www.magazinevoce.com.br/magazinelionellojas/fone-de-ouvido-bluetooth-philips-tat1209bk-00-tws-preto/p/ha70hh29a4/ea/fobt/",["https://a-static.mlcdn.com.br/800x560/fone-de-ouvido-philips-tws-bluetooth-5-3-tat1209bk-00-ipx4-18h-preto/zshops-alojadetudo/e-fonephstat1209bkp/b089a1bf45ec7a908ff88e1e8d01ffdb.jpeg","https://a-static.mlcdn.com.br/800x560/fone-de-ouvido-philips-tws-bluetooth-5-3-tat1209bk-00-ipx4-18h-preto/zshops-alojadetudo/e-fonephstat1209bkp/bbde97380019bf2d149e6a67cd37fa2c.jpeg","https://a-static.mlcdn.com.br/800x560/fone-de-ouvido-philips-tws-bluetooth-5-3-tat1209bk-00-ipx4-18h-preto/zshops-alojadetudo/e-fonephstat1209bkp/95cc10ee349a05e96e74eb2f0beba35b.jpeg"]],
  ["Ventilador Arno Xtreme Force","Parede · 40 cm","Climatização",null,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-de-parede-arno-vb4p-xtreme-force-breeze-40cm/p/hb97j4d574/ar/arvp/",["https://a-static.mlcdn.com.br/800x560/ventilador-de-parede-arno-vb4p-xtreme-force-breeze-40cm/homepoint/sg9419/a4cfc4f4b2401e5e7cac83e3e8b05ef9.jpeg","https://a-static.mlcdn.com.br/800x560/ventilador-de-parede-arno-vb4p-xtreme-force-breeze-40cm/homepoint/sg9419/4c05e89e43650bb7d88b338aacf04957.jpeg","https://a-static.mlcdn.com.br/800x560/ventilador-de-parede-arno-vb4p-xtreme-force-breeze-40cm/homepoint/sg9419/706013d8290f23a3fb643bd8e41f006b.jpeg","https://a-static.mlcdn.com.br/800x560/ventilador-de-parede-arno-vb4p-xtreme-force-breeze-40cm/homepoint/sg9419/5859c765751d1cc62a4b615abe9b9201.jpeg"]],
  ["Grill Britânia Press","BGR27I · 850 W","Casa e cozinha",null,"grill","#ff9966","https://www.magazinevoce.com.br/magazinelionellojas/sanduicheira-grill-britania-press-bgr27i-850w-preto-inox-110v/p/dj296f4232/ep/epgr/",["https://a-static.mlcdn.com.br/800x560/sanduicheira-grill-britania-press-bgr27i-850w-preto-inox-110v/lojawebcontinentalmarketplace/mkp000321052764/4ca9e68f1d2bd489f9db2882fe19a8f2.jpeg","https://a-static.mlcdn.com.br/800x560/sanduicheira-grill-britania-press-bgr27i-850w-preto-inox-110v/lojawebcontinentalmarketplace/mkp000321052764/ca4d72ad29a5869c61138ef82c78b392.jpeg","https://a-static.mlcdn.com.br/800x560/sanduicheira-grill-britania-press-bgr27i-850w-preto-inox-110v/lojawebcontinentalmarketplace/mkp000321052764/aee0fd5b9e9102bc936b5afb88a71913.jpeg"]],
  ["Escova Mondial by Juliette","Golden Rose · 1200 W","Beleza",null,"escova","#ff92bc","https://www.magazinevoce.com.br/magazinelionellojas/escova-secadora-by-juliette-mondial-golden-rose-1200w-bivolt-es-ju-01/p/jf6kb4hca7/pf/esse/",["https://a-static.mlcdn.com.br/800x560/escova-secadora-by-juliette-mondial-golden-rose-1200w-bivolt-es-ju-01/jajamagazine/skuhj00000283/f998ec390c9aa0146ca7a2f08c2917fc.jpeg","https://a-static.mlcdn.com.br/800x560/escova-secadora-by-juliette-mondial-golden-rose-1200w-bivolt-es-ju-01/jajamagazine/skuhj00000283/1c4347ad6f196718511679f512c42aac.jpeg","https://a-static.mlcdn.com.br/800x560/escova-secadora-by-juliette-mondial-golden-rose-1200w-bivolt-es-ju-01/jajamagazine/skuhj00000283/609cb7725adc219b31e2fd253e6328dd.jpeg","https://a-static.mlcdn.com.br/800x560/escova-secadora-by-juliette-mondial-golden-rose-1200w-bivolt-es-ju-01/jajamagazine/skuhj00000283/82c1244e4e964b2a82f5029412790302.jpeg"]],
  ["Xiaomi Redmi Note 14","256 GB · 8 GB RAM","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/xiaomi-redmi-note-14-256gb-8gb-camera-108mp-20mp-tela-6-67-amoled-120hz-fhd-plus-dual-sim-chip-ip54/p/cg0e0210jb/te/rn14/",["https://a-static.mlcdn.com.br/800x560/xiaomi-redmi-note-14-256gb-8gb-camera-108mp-20mp-tela-6-67-amoled-120hz-fhd-plus-dual-sim-chip-ip54/multipresenteseprodutos/note14verde256gb8gb/de12581f5fe0b839ce818f9ad06c53d9.jpeg","https://a-static.mlcdn.com.br/800x560/xiaomi-redmi-note-14-256gb-8gb-camera-108mp-20mp-tela-6-67-amoled-120hz-fhd-plus-dual-sim-chip-ip54/multipresenteseprodutos/note14verde256gb8gb/7df70611a5fb1884b922d62b6ac9d01d.jpeg"]],
  ["Xiaomi POCO X7 Pro","5G · 256 GB · Preto","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/smartphone-xiaomi-poco-x7-pro-5g-8gb-ram-256gb-rom-dual-sim-tela-6-67-black-preto/p/je600bb793/te/pc7p/",["https://a-static.mlcdn.com.br/800x560/smartphone-xiaomi-poco-x7-pro-5g-8gb-ram-256gb-rom-dual-sim-tela-6-67-black-preto/compustar/93f5175c130c11f1bf2942010a480d0c/774be738c6cbfe22bd60fde5bea8b7c9.jpeg","https://a-static.mlcdn.com.br/800x560/smartphone-xiaomi-poco-x7-pro-5g-8gb-ram-256gb-rom-dual-sim-tela-6-67-black-preto/compustar/93f5175c130c11f1bf2942010a480d0c/bb2a55137d8e203d85079a4ed584fd67.jpeg","https://a-static.mlcdn.com.br/800x560/smartphone-xiaomi-poco-x7-pro-5g-8gb-ram-256gb-rom-dual-sim-tela-6-67-black-preto/compustar/93f5175c130c11f1bf2942010a480d0c/aedb315fe04e9da12fe0cadd064c2c1c.jpeg"]],
  ["Ar portátil Philco PAC12QN","12.000 BTUs · Quente e frio","Climatização",null,"ar","#86cfff","https://www.magazinevoce.com.br/magazinelionellojas/ar-condicionado-portatil-philco-12-000-btus-quente-e-frio-4-em-1-pac12qn-branco/p/ek7bg7j8k0/ar/arpr/",["https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-quente-e-frio-4-em-1-pac12qn-branco/fidcomex/phpac12qn2br/05199965dfc10071f8d145ee3ffb2822.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-quente-e-frio-4-em-1-pac12qn-branco/fidcomex/phpac12qn2br/ea5e538c9a5bf5429e241d949a862824.jpeg","https://a-static.mlcdn.com.br/800x560/ar-condicionado-portatil-philco-12-000-btus-quente-e-frio-4-em-1-pac12qn-branco/fidcomex/phpac12qn2br/4ed97a1b65815df4460a5417e773e023.jpeg"]],
  ["Apple iPhone 17 · Sálvia","256 GB · 5G","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-17-256gb-salvia-63-48mp-ios-5g/p/241267200/te/ip17/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-salvia-63-48mp-ios-5g/magazineluiza/241267200/7f9238f51143ac79b63a192931aade8f.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-salvia-63-48mp-ios-5g/magazineluiza/241267200/02cf5f9f847ff8548e7572cddc1132dd.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-salvia-63-48mp-ios-5g/magazineluiza/241267200/1a6cab20f6da6979d7c1d89cc6a4a0be.jpg"]],
  ["Apple iPhone 17 · Lavanda","256 GB · 5G","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/apple-iphone-17-256gb-lavanda-63-48mp-ios-5g/p/241267500/te/ip17/",["https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-lavanda-63-48mp-ios-5g/magazineluiza/241267500/fc98a757f5cc9e01884cb39c48f64be0.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-lavanda-63-48mp-ios-5g/magazineluiza/241267500/a4acdce9a5d22e04364dfa2801ddaaf8.jpg","https://a-static.mlcdn.com.br/800x560/apple-iphone-17-256gb-lavanda-63-48mp-ios-5g/magazineluiza/241267500/1a6cab20f6da6979d7c1d89cc6a4a0be.jpg"]],
  ["Ventilador Arno Xtreme Force 2 em 1","40 cm · Preto e azul","Climatização",null,"ventilador","#64e0ff","https://www.magazinevoce.com.br/magazinelionellojas/ventilador-2-em-1-desmontavel-40-cm-arno-xtreme-force-breeze-preto-com-azul/p/gjb27015hj/ar/arvc/",["https://a-static.mlcdn.com.br/800x560/ventilador-2-em-1-desmontavel-40-cm-arno-xtreme-force-breeze-preto-com-azul/centerkennedycomercioltda/129193p/f0734eea58bc245210b1338abfce4693.jpg","https://a-static.mlcdn.com.br/800x560/ventilador-2-em-1-desmontavel-40-cm-arno-xtreme-force-breeze-preto-com-azul/centerkennedycomercioltda/129193p/5f6a646968292b382b88967c7b5e8a3d.jpg","https://a-static.mlcdn.com.br/800x560/ventilador-2-em-1-desmontavel-40-cm-arno-xtreme-force-breeze-preto-com-azul/centerkennedycomercioltda/129193p/f2794d43ce2785f2842eb45dbc163ea2.jpg"]],
  ["Motorola Moto G35 · Grafite","128 GB · 5G","Tecnologia",null,"celular","#a7acbc","https://www.magazinevoce.com.br/magazinelionellojas/smartphone-motorola-moto-g35-128gb-grafite-5g-4gb-ram-8gb-ram-boost-67-cam-dupla-selfie-16mp/p/238760600/te/mg35/",["https://a-static.mlcdn.com.br/800x560/smartphone-motorola-moto-g35-128gb-grafite-5g-4gb-ram-8gb-ram-boost-67-cam-dupla-selfie-16mp/magazineluiza/238760600/ba12f37080f56d50af4da6142cc84757.jpg","https://a-static.mlcdn.com.br/800x560/smartphone-motorola-moto-g35-128gb-grafite-5g-4gb-ram-8gb-ram-boost-67-cam-dupla-selfie-16mp/magazineluiza/238760600/2e8ae4ddd798d9b85fdb3abacc9adb31.jpg"]],
  ["Samsung Galaxy S25 Azul Marinho","5G · 256 GB · 12 GB RAM","Tecnologia",null,"celular","#68d9aa","https://www.magazinevoce.com.br/magazinelionellojas/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-marinho-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/p/238921100/te/gs25/",["https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-marinho-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/magazineluiza/238921100/b3a77acaa46d6b4acbb8d8fabab1c92e.jpg","https://a-static.mlcdn.com.br/800x560/celular-samsung-galaxy-s25-5g-256gb-galaxy-ai-azul-marinho-62-12gb-ram-cam-tripla-50-12-10mp-bateria-4000mah-dual-chip/magazineluiza/238921100/be9250e2fea52fd7bfb7c4c771c909ac.jpg"]]
].map(([nome,detalhe,grupo,preco,tipo,cor,url,img])=>({nome,detalhe,grupo,preco,tipo,cor,url,imgs:Array.isArray(img)?img:img?[img]:[],loja:"Magalu"}));

function ImagemMagalu({url,nome,ampliada=false,indisponivel}){
 const [tentativa,proxima]=useState(0);
 const fontes=[
  ...(ampliada?[url.replace("/800x560/","/1200x1200/")]:[]),
  url,url.replace("/800x560/","/420x420/"),
  url.replace("a-static.mlcdn.com.br/800x560/","m.magazineluiza.com.br/a-static/420x420/")
 ];
 return <img src={fontes[tentativa]} alt={nome} loading={ampliada?"eager":"lazy"} decoding="async"
  onError={()=>{if(tentativa+1<fontes.length)proxima(t=>t+1);else indisponivel()}}/>;
}
function dadosMeta(valor){
 if(typeof valor==="number")return {alvo:valor,original:null};
 return {alvo:valor?.alvo??null,original:valor?.original??null};
}
function precoInicial(metaSalva,produto,vigente){
 if(metaSalva!=null)return dadosMeta(metaSalva).original;
 return vigente?produto.preco:null;
}
function converterMeta(alvo,original){
 const desejado=centavos(alvo),base=centavos(original);
 if(!desejado||Number.isNaN(base))return null;
 return {alvo:desejado/100,original:base===null?null:base/100};
}
function valorCampo(n){
 return n==null?"":n.toFixed(2).replace(".",",");
}
function MiniaturaMeta({p}){
 const [i,avancar]=useState(0);
 return <a className="meta-foto" aria-label={"Ver "+p.nome+" na Magalu"} href={p.url} target="_blank" rel="sponsored noopener">
 {p.imgs[i]?<ImagemMagalu key={p.imgs[i]} url={p.imgs[i]} nome={p.nome} indisponivel={()=>avancar(v=>v+1)}/>:<Arte p={p}/>}
 </a>
}
function FormularioMeta({p,salva,vigente,gravarMeta,voltar}){
 const [erro,mensagem]=useState("");
 const original=precoInicial(salva,p,vigente);
 function salvar(e){
  e.preventDefault();
  const campos=e.currentTarget.elements;
  const valores=converterMeta(campos.alvo.value,campos.original.value);
  if(!valores)return mensagem("Use preços maiores que zero, como 149,90. O preço original pode ficar em branco.");
  if(!gravarMeta(valores))mensagem("Não foi possível salvar neste navegador.");
 }
 return <form onSubmit={salvar} className="meta-form">
  <div className="meta-item"><MiniaturaMeta p={p}/><div><h3>{p.nome}</h3><small>{p.detalhe}</small><br/><a href={p.url} target="_blank" rel="sponsored noopener">Consultar na Magalu ↗</a></div></div>
  <label>Preço original (R$)<input name="original" inputMode="decimal" maxLength={18} placeholder="Opcional" defaultValue={valorCampo(original)}/></label>
  <small>{original==null?"Se souber, informe quanto o produto custava quando você definiu a meta.":"O preço original é sua referência e não muda com a loja."}</small>
  <label>Minha meta (R$)<input name="alvo" inputMode="decimal" required maxLength={18} placeholder="Ex. 149,90" defaultValue={valorCampo(dadosMeta(salva).alvo)}/></label>
  {erro&&<p role="alert">{erro}</p>}
  <div className="row"><button className="cta" type="submit">Salvar meta</button><button type="button" onClick={voltar}>Voltar</button></div>
 </form>
}
function ItemMeta({p,salva,vigente,editar,remover}){
 const {alvo,original}=dadosMeta(salva);
 return <div className="meta-item line">
  <MiniaturaMeta p={p}/><div>
  <strong>{p.nome}</strong>
  <div className="meta-valores">
   <span>Preço original<b>{original!=null?brl(original):"Não registrado"}</b></span>
   <span>Minha meta<b>{brl(alvo)}</b></span>
  </div>
  {vigente&&p.preco!=null&&<small>Preço consultado no Pix · {brl(p.preco)}{p.preco<=alvo?" · Meta atingida":""}</small>}
  <div className="meta-acoes"><button onClick={editar} aria-label={"Editar meta de "+p.nome}>Editar</button><button onClick={remover} aria-label={"Remover meta de "+p.nome}>Remover</button></div>
  </div>
 </div>
}
function FotoProduto({p}){
 const modal=useRef(null);
 const [aberto,abrir]=useState(false),[idx,setIdx]=useState(0),[falhas,F]=useState([]);
 const fotos=p.imgs.filter(url=>!falhas.includes(url));
 const atual=Math.min(idx,fotos.length-1),url=fotos[atual];
 const passo=d=>setIdx((atual+d+fotos.length)%fotos.length);
 function falhou(){
  if(fotos.length===1)modal.current?.close();
  F(lista=>lista.includes(url)?lista:[...lista,url]);
 }
 if(!url)return <a className="desenho" href={p.url} target="_blank" rel="sponsored noopener" aria-label={"Ver "+p.nome+" no Magalu"}><Arte p={p}/></a>;
 const imagem=grande=><ImagemMagalu key={url} url={url} nome={p.nome+" · foto "+(atual+1)} ampliada={grande} indisponivel={falhou}/>;
 const controles=fotos.length>1&&<>
  <button type="button" className="g-nav prev" aria-label="Foto anterior" onClick={()=>passo(-1)}>‹</button>
  <button type="button" className="g-nav next" aria-label="Próxima foto" onClick={()=>passo(1)}>›</button>
 </>;
 return <div className="galeria">
  <a className="desenho" href={p.url} target="_blank" rel="sponsored noopener" aria-label={"Ver "+p.nome+" no Magalu"}>{imagem(false)}</a>
  <button type="button" className="ampliar" aria-label={"Ampliar fotos de "+p.nome} title="Ampliar fotos" onClick={()=>{abrir(true);modal.current.showModal()}}>
   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>
  </button>
  {controles}
  {fotos.length>1&&<div className="g-dots">{fotos.map((src,i)=><button type="button" key={src} className={i===atual?"on":""} aria-label={"Foto "+(i+1)} aria-pressed={i===atual} onClick={()=>setIdx(i)}/>)}</div>}
  <dialog className="foto-modal" ref={modal} aria-label={"Fotos de "+p.nome} onClose={()=>abrir(false)}
   onKeyDown={e=>{if(e.key==="ArrowRight")passo(1);if(e.key==="ArrowLeft")passo(-1)}}>
   {aberto&&<>
    <div className="row spread"><strong>{p.nome}</strong><button type="button" aria-label="Fechar fotos" onClick={()=>modal.current.close()}>Fechar ×</button></div>
    <div className="foto-grande">{imagem(true)}{controles}</div>
    <div className="row spread"><span aria-live="polite">Foto {atual+1} de {fotos.length}</span><a className="store-cta" target="_blank" href={p.url} rel="sponsored noopener">Ver no Magalu ↗</a></div>
   </>}
  </dialog>
 </div>;
}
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
 const atalhos=useRef(null);
 function recolher(){if(atalhos.current)atalhos.current.open=false}
 useEffect(()=>{
  const fora=e=>{if(!atalhos.current?.contains(e.target))recolher()};
  const tecla=e=>{if(e.key==="Escape"&&atalhos.current?.open){recolher();atalhos.current.querySelector("summary").focus()}};
  const tela=window.matchMedia("(max-width: 960px)");
  document.addEventListener("pointerdown",fora);
  document.addEventListener("focusin",fora);
  document.addEventListener("keydown",tecla);
  tela.addEventListener("change",recolher);
  return ()=>{
   document.removeEventListener("pointerdown",fora);
   document.removeEventListener("focusin",fora);
   document.removeEventListener("keydown",tecla);
   tela.removeEventListener("change",recolher);
  };
 },[]);
 const [vigente,V]=useState(false);
 const [user,setUser]=useState(null),[emailLogin,setEmailLogin]=useState(""),[authMsg,setAuthMsg]=useState("");
 const authDialog=useRef(null),painel=useRef(null);
 const [legado,existeLegado]=useState(false);
 function importar(){
  if(!user||!ok||!window.confirm("Importar os links, favoritos e metas da versão anterior deste navegador? Confirme apenas se esses dados são seus."))return;
  try{
   const anteriores=JSON.parse(localStorage.getItem("rasstro:links:v2")||localStorage.getItem("rasstro:links:v1")||"[]").map(restaurar).filter(Boolean);
   const antigos=JSON.parse(localStorage.getItem("rs:fav")||"[]");
   const alvos=JSON.parse(localStorage.getItem("rs:metas")||"{}");
   const nomes=catalogo.map(p=>p.nome);
   if(gravar(chave,[...links,...anteriores.filter(a=>!links.some(l=>l.chave===a.chave))],setLinks)&&
    gravar(favoritos,[...new Set([...fav,...antigos.filter(n=>nomes.includes(n))])],F)&&
    gravar(metasKey,{...Object.fromEntries(Object.entries(alvos).filter(([n,v])=>nomes.includes(n)&&Number.isFinite(v))),...metas},M)){
    localStorage.setItem("rs:importado","1");existeLegado(false)
   }
  }catch{D("Não foi possível importar os dados antigos.")}
 }
 const [preferencia,setPreferencia]=useState(false);
 const dono=user?.id||"visitante";
 const chave="rasstro:links:v3:"+dono;
 const favoritos="rs:fav:"+dono, metasKey="rs:metas:"+dono;
 useEffect(()=>{
  const sb=getSupabase();if(!sb)return;
  const {data}=sb.auth.onAuthStateChange((_ev,session)=>setUser(session?.user||null));
  return ()=>data.subscription.unsubscribe();
 },[]);
 useEffect(()=>{setPreferencia(false);dialog.current?.close();if(user)authDialog.current?.close()},[dono]);
 function abrirConta(whatsapp=false){
  if(!user)return abrirLogin();
  dialog.current?.close();painel.current?.showModal();
  if(whatsapp)requestAnimationFrame(()=>painel.current?.querySelector("input[type=tel]")?.focus());
 }
 function abrirLogin(motivo=""){setAuthMsg(motivo);authDialog.current?.showModal()}
 async function entrarGoogle(){
  const sb=getSupabase();
  if(!sb)return setAuthMsg("Login indisponível neste ambiente.");
  setAuthMsg("Redirecionando para o Google...");
  const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{queryParams:{prompt:"select_account"},redirectTo:"https://www.rasstro.com.br"}});
  if(error)setAuthMsg("Não foi possível iniciar o login com Google: "+error.message);
 }
 async function entrarEmail(e){
  e.preventDefault();const sb=getSupabase();
  if(!sb)return setAuthMsg("Login indisponível neste ambiente.");
  const addr=emailLogin.trim();if(!addr)return;
  const {error}=await sb.auth.signInWithOtp({email:addr,options:{emailRedirectTo:"https://www.rasstro.com.br"}});
  setAuthMsg(error?"Erro: "+error.message:"Enviamos um link de acesso para "+addr+".");
 }
 useEffect(()=>{
  const atualizar=()=>V(new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date())===consulta);
  atualizar();const timer=setInterval(atualizar,30000);return ()=>clearInterval(timer);
 },[]);
 useEffect(()=>{
  K(false);setLinks([]);F([]);M({});D("");A(null);
  try{
   const read=(k,d)=>JSON.parse(localStorage.getItem(k)||d);
   existeLegado(!localStorage.getItem("rs:importado")&&["rasstro:links:v1","rasstro:links:v2","rs:fav","rs:metas"].some(k=>localStorage.getItem(k)?.length>2));
   setLinks(read(chave,"[]").map(restaurar).filter(Boolean));
   F(read(favoritos,"[]").filter(n=>catalogo.some(p=>p.nome===n)));M(Object.fromEntries(Object.entries(read(metasKey,"{}")).filter(([n])=>catalogo.some(p=>p.nome===n))));K(true);
  }catch{D("Não foi possível ler os dados deste navegador.")}
 },[dono]);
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
 function buscarProduto(e){buscar(e,qTopo)}
 function buscar(e,entrada=q){
  e.preventDefault();const v=entrada.trim();
  if(/^(https?:|www\.)/i.test(v)){
   if(!user){abrirLogin("Faça login com Google para salvar links e monitorar preços.");return}
   const item=restaurar(v);if(item)item.nome=catalogo.find(p=>p.url===item.url)?.nome||"";
   if(!item)return D("Use o endereço completo do produto, com https://. Abra links curtos na loja antes de copiar.");
   if(links.some(x=>x.chave===item.chave))return D("Esse produto já está nos seus links.");
   if(gravar(chave,[item,...links],setLinks)){
    const sb=getSupabase();
    if(sb&&user)void sb.from("links_monitorados").upsert({user_id:user.id,chave:item.chave,loja:item.loja,url:item.url,nome:item.nome},{onConflict:"user_id,chave"}).then(({error})=>{if(error)D("Link salvo apenas neste navegador.")});
    Q("");D("Link salvo neste navegador para sua conta. Registre o preço em Meus links.");document.getElementById("salvos").scrollIntoView();
   }
  }else{
   const dest=pesquisaMagalu(v);
   if(dest&&!catalogo.some(p=>corresponde(p,v))){window.location.assign(dest);return}
   filtrar("Destaques");T(v);QT(v);Q(v);document.getElementById("vitrine").scrollIntoView()
  }
 }
 const mostrar=(p)=>{if(!user){abrirLogin("Entre com Google para criar metas e monitorar preços.");return}A(p);dialog.current.showModal()};
 const lista=catalogo.filter(p=>(cat==="Destaques"||(cat==="Favoritos"&&fav.includes(p.nome))||(cat==="Até R$ 100"&&(!vigente||(p.preco!=null&&p.preco<=100)))||cat===p.grupo)
 &&(loja==="Todas"||p.loja===loja)&&corresponde(p,termo))
 .sort((a,b)=>ordem==="Nome"?a.nome.localeCompare(b.nome,"pt-BR"):vigente&&ordem==="Menor preço"?(a.preco??Infinity)-(b.preco??Infinity):0);
 function salvarMeta(valores){
  if(!gravar(metasKey,{...metas,[ativo.nome]:valores},M))return false;
  A(null);return true;
 }
 return <div id="rs">
 <header><div className="scroll-bar" aria-hidden="true"/><nav className="wrap row spread">
 <a href="#" className="logo-mark" aria-label="RASSTRO • Início"><svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#073ff5"/><path d="M9 22V10h7.2c3.2 0 5.3 1.7 5.3 4.5 0 2-1.1 3.5-3 4.1l3.5 3.4h-4.1l-3-3.1h-2.1V22H9zm3.8-6.4h3c1.3 0 2-.6 2-1.6s-.7-1.5-2-1.5h-3v3.1z" fill="#fff"/><circle cx="24" cy="22.5" r="2.6" fill="#b5ff16"/></svg><img className="rs-wordmark" src="/rasstro-marca.svg" width="129" height="16" alt="RASSTRO"/></a>
 <form className="nav-search" onSubmit={buscarProduto} role="search">
 <input aria-label="Buscar produtos" maxLength={160} value={qTopo} onChange={e=>QT(e.target.value)} placeholder="Buscar"/>
 <button type="submit" aria-label="Buscar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
 </form>
 <div className="rs-atalhos">
 <a href="#vitrine" onClick={()=>filtrar("Destaques")}>Vitrine</a>
 <button onClick={()=>mostrar(null)}>Minhas metas{Object.keys(metas).length>0&&<small>{Object.keys(metas).length}</small>}</button>
 <a href="#salvos">Meus links{links.length>0&&<small>{links.length}</small>}</a>
 <a aria-label={"Favoritos ("+fav.length+")"} title="Favoritos" href="#vitrine" onClick={()=>filtrar("Favoritos")}><svg width="19" height="19" viewBox="0 0 24 24" fill={fav.length?"#b5ff16":"none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21 3.8 13C-2 7 5.6-1 12 5.7 18.4-1 26 7 20.2 13Z"/></svg>{fav.length>0&&<small>{fav.length}</small>}</a>
 </div>
 {user?<Conta key={dono} user={user} painel={painel} onPreferencia={setPreferencia} trocar={()=>{setEmailLogin("");abrirLogin("Escolha outra conta para entrar.")}}/>:<button className="btn-login" onClick={()=>abrirLogin("")}>Entrar</button>}
 <details ref={atalhos} className="rs-mob">
 <summary aria-label="Menu de navegação"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary>
 <div className="rs-pop">
 <a href="#vitrine" onClick={()=>{recolher();filtrar("Destaques")}}>Vitrine</a>
 <a href="#salvos" onClick={recolher}>Meus links <span>{links.length}</span></a>
 <button onClick={()=>{recolher();atalhos.current.querySelector("summary").focus();mostrar(null)}}>Minhas metas <span>{Object.keys(metas).length}</span></button>
 <a href="#vitrine" onClick={()=>{recolher();filtrar("Favoritos")}}>Favoritos <span>{fav.length}</span></a>
 </div>
 </details>
 </nav></header>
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
 </form><small>Sem resultados? A busca continua na Magalu.</small><div role="status" style={{marginTop:10}}>{msg}</div></div>
 <div className="glass hero-in"><strong className="lime">Seleção Magalu</strong><div style={{height:138}}><Arte p={catalogo[0]}/></div><a href="#vitrine" onClick={()=>filtrar("Destaques")}>Ver os {catalogo.length} produtos ↓</a></div>
 </div></div>
 <div className="wrap">
 <section className="section" id="vitrine" aria-label="Vitrine">
 {!termo&&cat==="Destaques"&&<section className="rs-rank"><strong>Mais vendidos na Magalu ↗</strong><small>Ofertas do dia por volume de vendas · abre na Lionellojas</small><div>{maisVendidos.map(([label,filtro])=><a key={label} href={lojaMagalu+"selecao/ofertasdodia/?sortOrientation=desc&sortType=soldQuantity&filters="+filtro} target="_blank" rel="sponsored noopener">{label} ↗</a>)}</div></section>}
 <div className="row controls">
 {["Destaques",...(vigente?["Até R$ 100"]:[]),"Tecnologia","TV e áudio","Setup gamer","Casa e cozinha","Climatização","Beleza","Esporte","Ferramentas","Móveis","Livros","Pet Shop","Saúde","Favoritos"].map(c=><button key={c} className={cat===c?"on":""} aria-pressed={cat===c} onClick={()=>filtrar(c)}>{c}</button>)}
 <select aria-label="Ordenar por" value={vigente?ordem:ordem==="Nome"?"Nome":"Padrão"} onChange={e=>O(e.target.value)}><option value="Padrão">Ordenar</option>{vigente&&<option>Menor preço</option>}<option>Nome</option></select>
 </div>
 {termo&&<div className="rs-results"><p>{lista.length} resultado(s) para “{termo}”</p>{pesquisaMagalu(termo)&&<a className="store-cta" href={pesquisaMagalu(termo)} target="_blank" rel="noopener sponsored">Ver mais na Magalu ↗</a>}</div>}
 {!lista.length&&<p>Nenhum produto nesta seleção. <button onClick={()=>filtrar("Destaques")}>Mostrar todos</button></p>}
 <div className="cards">{lista.map((p,idx)=>{
 const f=fav.includes(p.nome);
 return <article key={p.nome} className="reveal" style={{"--d":Math.min(idx*55,330)+"ms"}}>
 <div className="photo magfoto-real">
 <FotoProduto p={p}/>
 <button className="heart" disabled={!ok} aria-pressed={f} aria-label={"Favoritar "+p.nome} onClick={()=>gravar(favoritos,f?fav.filter(n=>n!==p.nome):[...fav,p.nome],F)}>{f?"♥":"♡"}</button></div>
 <div className="info"><small>{p.grupo}</small><h3>{p.nome}</h3><small>{p.detalhe}</small>
 {vigente&&p.preco!=null?<div className="pix"><strong className="value">{brl(p.preco)}</strong> no Pix</div>:<small>Consultar preço na loja</small>}
 <div className="row actions"><a className="magbuy" href={p.url} target="_blank" rel="sponsored noopener">Ver no Magalu ↗</a>
 <button aria-label={"Definir meta para "+p.nome} onClick={()=>mostrar(p)} style={{color:metas[p.nome]?"#073ff5":"inherit"}}><Sino/></button></div></div>
 </article>})}</div></section>
<section className="sheet reveal" id="salvos"><div className="row spread"><h3>Meus links e alertas ({links.length})</h3>{!user&&<button className="btn-login-dark" onClick={()=>abrirLogin("Entre com Google para acompanhar preços e definir metas.")}>Entrar com Google</button>}</div>
 <p>{user?"Sua conta está conectada ("+user.email+"). Os links e as metas ficam neste navegador. Registre os preços manualmente.":"Entre para salvar links e metas neste navegador. Os avisos automáticos ainda não estão ativos."}</p>
 {user&&<button onClick={()=>abrirConta(true)}>{preferencia?"Gerenciar WhatsApp":"Configurar WhatsApp (opcional)"}</button>}
 {user&&legado&&<button onClick={importar}>Importar meus dados da versão anterior</button>}
 {user&&links.map(p=><Registro key={p.chave} item={p} salvar={novo=>gravar(chave,links.map(x=>x.chave===p.chave?novo:x),setLinks)} remover={()=>gravar(chave,links.filter(x=>x.chave!==p.chave),setLinks)}/>)}
 </section>
 <footer>RASSTRO · Compra, pagamento e entrega pela loja de destino. Podemos receber comissão pelas compras feitas pelos links. {vigente?"Preços no Pix consultados em 24/12/2026, sem frete. ":""}Confira preço e disponibilidade na loja.</footer>
 </div></main>
 <dialog ref={dialog} className="metas-painel" aria-label="Metas de preço">
 <div className="row spread"><strong>{ativo?"Definir meta":"Minhas metas"}</strong><button onClick={()=>dialog.current.close()}>Fechar ×</button></div>
 {user&&<div className="rs-remind">{preferencia?"Preferência de WhatsApp salva. O envio ainda não está ativo.":"Salve sua meta mesmo sem WhatsApp. Para futuros avisos, cadastre o número e autorize o envio."}<br/><button onClick={()=>abrirConta(true)}>{preferencia?"Editar WhatsApp":"Configurar WhatsApp (opcional)"}</button></div>}
 {ativo?<FormularioMeta key={ativo.nome} p={ativo} salva={metas[ativo.nome]} vigente={vigente} gravarMeta={salvarMeta} voltar={()=>A(null)}/>
 :<div>{!Object.keys(metas).length&&<p>Use o sino de um produto para definir uma meta.</p>}
 {catalogo.filter(p=>metas[p.nome]).map(p=><ItemMeta key={p.nome} p={p} salva={metas[p.nome]} vigente={vigente} editar={()=>A(p)} remover={()=>{const nova={...metas};delete nova[p.nome];gravar(metasKey,nova,M)}}/>)}</div>}
 <p><small>Metas salvas neste navegador. Não enviamos notificações.</small></p>
 </dialog>
 <dialog ref={authDialog} className="auth-dialog" aria-label="Entrar na RASSTRO">
 <div className="row spread"><strong>Entrar na RASSTRO</strong><button onClick={()=>authDialog.current.close()}>Fechar ×</button></div>
 <p className="auth-sub">{authMsg||"A vitrine é aberta. Faça login apenas para salvar links e definir metas."}</p>
 <button type="button" className="google-btn" onClick={entrarGoogle}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.9-5H1.1v3.1C3.1 21.4 7.2 24 12 24Z"/><path fill="#FBBC05" d="M5.1 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.1C.4 8.2 0 10.1 0 12s.4 3.8 1.1 5.4l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.2 0 3.1 2.6 1.1 6.6l4 3.1c1-2.9 3.7-4.9 6.9-4.9Z"/></svg>Continuar com Google</button>
 <div className="auth-sep"><span>ou por e-mail</span></div>
 <form onSubmit={entrarEmail} className="auth-email"><input type="email" required value={emailLogin} onChange={e=>setEmailLogin(e.target.value)} placeholder="seuemail@exemplo.com"/><button type="submit" className="cta">Enviar link</button></form>
 </dialog></div>
}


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
