# CHANGELOG_IA — Registro Compartilhado de Alterações (RASSTRO)

Arquivo mantido por **todas as IAs** que editam este repositório (`Antigravity` e `GPT`).

## Protocolo para IAs
Sempre que alterar código neste repositório:
1. Adicione uma nova entrada no **topo** da seção `## Histórico` (mais recente primeiro).
2. Informe: `data (ISO)`, `agente`, `branch`, `commits`, `arquivos`, `resumo técnico` e `status de deploy` (`preview` vs `production`).
3. **Nunca** sobrescreva entradas anteriores e **não** publique em produção (`www.rasstro.com.br`) sem aprovação explícita do usuário — use sempre branch/deploy de prévia.

---

## Estado Atual dos Ambientes
- Produção de referência: www.rasstro.com.br, projeto rasstro-2-ro2h, base cd9554c.
- Vitrine Magalu preparada para prévia e publicação autorizada. Conferir o deploy ativo na Vercel.
- Histórico pessoal e metas permanecem locais. Sem sincronização automática de preços.

---

## Histórico

### 2026-12-25 — GPT — vitrine-magalu-24dez
- **Commit** Aplicar marca da RASSTRO no cabeçalho e na aba (base e24f84e).
- **Arquivos** app/page.js, app/vitrine.css, app/icon.svg, public/rasstro-marca.svg e CHANGELOG_IA.md.
- **Resumo** Símbolo azul preservado e afastado do nome vetorial transparente. Favicon com seta em degradê. Galaxy S25 azul marinho com duas fotos e preço sob consulta.
- **Deploy** Prévia para validação antes da publicação em produção.

### 2026-12-25 — GPT — vitrine-magalu-24dez
- **Commit** Fotos e preço original em Minhas metas, base c976698.
- **Arquivos** app/page.js, app/vitrine.css, CHANGELOG_IA.md.
- **Resumo** Miniatura vinculada à loja, valores original e desejado na lista e na edição. O preço original é preenchido com a última consulta válida do dia ou informado pela pessoa. Metas antigas mantêm o valor desejado e permitem completar o original. Dados locais separados por conta. Incluídos Arno Xtreme Force 2 em 1 e Moto G35 Grafite com cinco fotos oficiais. Cadastro da Meta adiado pelo usuário.
- **Deploy** Prévia e produção após validação.

### 2026-12-24 — GPT — vitrine-magalu-24dez
- **Commit** Simplificar abertura da vitrine (base 7653f1f).
- **Arquivos** app/page.js, CHANGELOG_IA.md.
- **Resumo** Removidos título, etiqueta e texto de abertura. A seção começa nos mais vendidos. Aviso de comissão e condições de preços no rodapé. Preservados os 72 itens, galerias, filtros e links conforme pedido de alterar somente o bloco de abertura.
- **Deploy** Prévia e produção após verificação.

### 2026-12-24 — GPT — vitrine-magalu-24dez
- **Commit** Cabeçalho compacto e menu móvel (base 3afe7f1).
- **Arquivos** app/page.js, app/vitrine.css, CHANGELOG_IA.md.
- **Resumo** Limite de largura e atalhos agrupados no desktop. Logo, busca, sessão e menu em linha única até 960px. Adicionadas duas variantes do iPhone 17 com fotos oficiais da Magalu. Total de 72 itens, 170 referências e 64 galerias múltiplas.
- **Deploy** Prévia e produção após validação.

### 2026-12-24 — GPT — vitrine-magalu-24dez
- **Commit** Galerias de produtos Magalu e ampliação, base 4a040c0.
- **Arquivos** app/page.js, app/vitrine.css, CHANGELOG_IA.md.
- **Resumo** 70 itens com 164 referências de fotos da Magalu. 62 galerias com múltiplas imagens. Lupa com navegação por setas, versões de 800×560 e 1200×1200 e alternativas em caso de erro. O Philips TAT1209BK/00 usa fotos do mesmo modelo preto em outra oferta Magalu. Dimensões finais dependem do servidor de imagens.
- **Próximas alterações** Para cada novo item, verificar foto oficial correspondente, preferencialmente vários ângulos, conferir código e evitar preços sem confirmação.
- **Deploy** Inclui o ajuste do botão de perfil sem seta. Produção autorizada após validação.

### 2026-12-24 — GPT — vitrine-magalu-24dez
- **Commit** Perfil sem seta e três itens adicionais, base 4a040c0.
- **Arquivos** app/Conta.js, app/page.js, CHANGELOG_IA.md.
- **Resumo** Nome e avatar continuam abrindo o menu. Adicionados Redmi Note 14, POCO X7 Pro e Philco PAC12QN sem preços presumidos. Conferir atribuição de comissão na loja.
- **Deploy** Prévia e produção após validação.

### 2026-12-24 — GPT — vitrine-magalu-24dez
- **Commit** Conta lateral, preferências e busca na Lionellojas (base 0dd1a5c).
- **Arquivos** app/page.js, app/Conta.js, app/conta.css, CHANGELOG_IA.md e migrações de perfil.
- **Resumo** Perfil com foto e telefone opcional, consentimento, troca de sessão, separação de dados locais por conta. 67 itens, 24 novos com base em páginas Magalu, sem preço presumido. Busca complementar e listas de vendas externas. Validar o ranking e a atribuição das vendas no painel. Em futuras atualizações, incluir produtos verificados sem duplicar códigos.
- **Deploy** Prévia e produção após validação, autorizadas pelo usuário.


### 2026-12-24 — GPT — branch `vitrine-magalu-24dez`
- **Commit** Publicar catálogo de 43 produtos e corrigir retorno da autenticação (base df572ce).
- **Arquivos** app/page.js, CHANGELOG_IA.md.
- **Resumo** Contagem automática da vitrine. Login Google e link por e-mail direcionados ao domínio canônico. Site URL do Supabase atualizado de localhost para https://www.rasstro.com.br. Verificar com login real do usuário. Sem alteração na coleta dos preços ou no envio de alertas.
- **Deploy** Publicado em produção (0dd1a5c).


### 2026-12-24 — Antigravity — branch `vitrine-magalu-24dez`
- **Commits:** `a457e18`, `dd2d0a6`, `0963125`, `de342a5`
- **Arquivos:** `package.json`, `lib/supabase.js`, `app/page.js`, `app/vitrine.css`, `CHANGELOG_IA.md`
- **Infraestrutura (Supabase + Vercel):**
  - Migration aplicada em `dzmoxqprkfeneolzsdib`: criadas `public.perfis_alerta` e `public.links_monitorados` com RLS estrito (`auth.uid() = user_id`).
  - Variáveis `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` configuradas na Vercel (`rasstro-2-ro2h`).
- **Alterações no app:**
  - Vitrine continua **100% aberta** sem login.
  - Adicionado botão **"Entrar"** no topo e modal com **"Continuar com Google"** (Supabase Auth OAuth) + opção **link mágico por e-mail**.
  - **Bloqueio de monitoramento:** colar link para monitorar ou clicar em metas/sino exige login.
  - Adicionada caixa de **WhatsApp opcional** com opt-in na seção *Meus links e alertas* (salva em `public.perfis_alerta`).
- **Pendência manual:** habilitar o provedor **Google** no painel Auth do Supabase (Client ID + Secret do Google Cloud Console, callback `https://dzmoxqprkfeneolzsdib.supabase.co/auth/v1/callback`).
- **Deploy:** `preview` automático na Vercel (`vitrine-magalu-24dez`).
### 2026-12-24 — Antigravity — branch `vitrine-magalu-24dez`
- **Commits:** `e60011e`, `514fd9b`
- **Arquivos:** `app/page.js`, `app/vitrine.css`, `CHANGELOG_IA.md`
- **Resumo:**
  - Todas as 23 imagens de produtos atualizadas de `/280x210/` (baixa resolução) para **`/800x560/`** (alta resolução, verificado HTTP 200 no CDN da Magalu).
  - Componente `<FotoProduto p={p}/>` transformado em **galeria interativa** (`p.imgs[]`) com setas prev/next, indicadores em pontos e fallback para SVG se alguma foto falhar.
  - Adicionadas **3 fotos reais de galeria** no Samsung Galaxy A07 como piloto; próximos passos incluem expandir galerias multi-foto nos demais produtos e adicionar +10–15 produtos por atualização.
  - Arquitetura combinada para alertas: vitrine livre sem login; **Google Login via Supabase Auth** exigido apenas para salvar links / monitorar preços / receber notificações.
- **Deploy:** `preview` na Vercel (branch `vitrine-magalu-24dez`).
### 2026-12-24 — Antigravity — branch `vitrine-magalu-24dez`
- **Commits:** `44553ec`, `e0d2d58`
- **Arquivos:** `app/page.js`, `app/vitrine.css`, `CHANGELOG_IA.md`
- **Resumo:**
  - Catálogo expandido de 8 para **23 produtos reais** coletados da vitrine pública `magazinevoce.com.br/magazinelionellojas/` (Tecnologia, Setup gamer, Casa e cozinha, Climatização e Beleza), mantendo Pix datado (`24/12/2026`), links Magazine Você e aviso de comissão.
  - Desenhos SVG substituídos por **fotos reais** (`a-static.mlcdn.com.br`) através do componente `<FotoProduto p={p}/>` com `object-fit: contain` em fundo branco (`.magfoto-real`) e fallback automático para `<Arte p={p}/>` caso alguma imagem falhe.
  - Adicionado filtro `Setup gamer` e atualizado o aviso para informar fotos obtidas em 24/12/2026.
- **Deploy:** `preview` automático na Vercel (branch `vitrine-magalu-24dez`).
### 2026-12-24 — GPT — branch `vitrine-magalu-24dez`
- **Commit:** Vitrine Magalu com oito produtos da Lionellojas (base cd9554c).
- **Arquivos:** app/page.js, app/vitrine.css, CHANGELOG_IA.md.
- **Resumo:** links diretos da loja, Pix datado com expiração em Brasília, desenhos ilustrativos, aviso de comissão e suporte a links Magazine Você. Removidas ofertas e comparações fictícias. Atualizar dados e data juntos somente após nova consulta.
- **Deploy:** preview primeiro, produção autorizada pelo usuário após verificação.

### 2026-12-24 — Antigravity — branch `busca-topo-v1`
- **Commits:** `ac93824`, `a3954a9`, `0a8a16b`
- **Arquivos:** `app/vitrine.css`, `app/page.js`, `CHANGELOG_IA.md`
- **Alterações:**
  - Removida a caixa preta do cabeçalho/logotipo: `#rs header` voltou a `#040508` sólido e a logo PNG com fundo preto foi substituída por logo vetorial **100% transparente** (`.logo-mark`: ícone R azul/limão + texto `RASSTRO`).
  - Removido o texto gigante `RASSTRO` do fundo do banner e substituído por **arte abstrata sutil** (`.hero-art`: anéis concêntricos + onda de rastro azul/verde-limão com ponto pulsante).
  - Corrigido o bug do **duplo contorno na barra de busca**: removido `outline` interno do `<input>` em `.nav-search` e `.search`; agora o foco aparece apenas como um brilho limpo no contorno externo (`:focus-within`).
  - Adicionadas **animações suaves ao rolar a página** via `IntersectionObserver` (`.reveal` com stagger nos cards + `.hero-in` no banner + respeito a `prefers-reduced-motion`).
  - Adicionado botão **"Ir para a loja ↗"** em cada loja dentro do modal *Comparar preços* (com destaque azul no menor preço), apontando para a busca oficial de cada marketplace.
- **Status:** `preview`.
### 2026-12-24 — Antigravity — branch `busca-topo-v1`
- **Commits:** `444d8d9`, `b899355`
- **Arquivos:** `app/vitrine.css`, `app/page.js`, `CHANGELOG_IA.md`
- **Alterações:**
  - Grade de produtos no mobile (`@media(max-width:560px)`) alterada de `1fr` para `repeat(2,minmax(0,1fr))` (2 produtos por linha), com espaçamento, padding e tipografia ajustados para celular.
  - Adicionados 4 novos produtos demonstrativos (total: 8, formando 2 linhas de 4 no desktop e 4 linhas de 2 no mobile): *Teclado Mecânico RGB* (Setup gamer, Shopee), *Smartwatch Amazfit Bip 5* (Tecnologia, Amazon), *Cafeteira Expresso Compact* (Casa e cozinha, Magalu) e *Cabo USB-C 2m 100W* (Tecnologia/Até R$ 100, Mercado Livre), cada um com ícone SVG customizado e fundo gradiente.
  - Refinamentos visuais: cabeçalho fixo (`position: sticky`) com leve transparência/blur, efeito hover de elevação nos cards (`translateY(-3px)`) e indicador verde-limão ao vivo (`.dot-live`) no card de vidro do banner.
  - Criado este arquivo `CHANGELOG_IA.md` para sincronizar alterações entre Antigravity e GPT.
- **Status:** `preview`.

### 2026-12-24 — Antigravity — branch `busca-topo-v1`
- **Commits:** `1dfe788`, `48d0177`
- **Arquivos:** `app/page.js`, `app/vitrine.css`
- **Alterações:**
  - Adicionada barra de busca dedicada a produtos no cabeçalho (`<form className="nav-search">`), sempre visível no topo preto, filtrando `#vitrine` sem aceitar links.
  - Mantida intacta a barra mista no banner (`<form className="search">`: busca produto ou salva link).
  - Substituída a imagem genérica do fone (`.headphones.rs-art`) por arte tipográfica da marca (`<div className="brand-art">` com `RASSTRO` em gradiente `#fff → #073ff5 → #b5ff16` e curva SVG de rastro de preço).
- **Status:** `preview`.

### 2026-12-24 — Antigravity — branch `cadastro-por-link-v1`
- **Commits:** `f3267a5`, `97b6ca1`
- **Arquivos:** `app/vitrine.css`, `app/icon.svg`
- **Alterações:**
  - Ampliada a largura do container principal `#rs .wrap` de `min(92%,1400px)` para `width:96%;max-width:1920px` (e `#rs .search` `max-width:760px`, `#rs .glass` `width:min(22%,320px)`).
  - Criado `app/icon.svg` (favicon minimalista: **R** branco sobre fundo `#040508`, brilho `#073ff5` e rastro verde-limão `#b5ff16`).
- **Status:** `production` em `www.rasstro.com.br` (`dpl_GM31iQMtMWFrGaZ44MdhMu6iaREA`, READY).
