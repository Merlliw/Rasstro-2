# CHANGELOG_IA — Registro Compartilhado de Alterações (RASSTRO)

Arquivo mantido por **todas as IAs** que editam este repositório (`Antigravity` e `GPT`).

## Protocolo para IAs
Sempre que alterar código neste repositório:
1. Adicione uma nova entrada no **topo** da seção `## Histórico` (mais recente primeiro).
2. Informe: `data (ISO)`, `agente`, `branch`, `commits`, `arquivos`, `resumo técnico` e `status de deploy` (`preview` vs `production`).
3. **Nunca** sobrescreva entradas anteriores e **não** publique em produção (`www.rasstro.com.br`) sem aprovação explícita do usuário — use sempre branch/deploy de prévia.

---

## Estado Atual dos Ambientes
- **Produção (`www.rasstro.com.br`):** projeto Vercel `rasstro-2-ro2h` (`prj_M79i1J3vhsdWCN1UkOLyxsJx6uWl`), atualmente na base de `cadastro-por-link-v1` (commit `97b6ca1`: layout largo + favicon `app/icon.svg`).
- **Prévia ativa (`busca-topo-v1`):** contém busca no topo, arte tipográfica `RASSTRO`, grade mobile 2 colunas, 8 produtos demonstrativos e refinamentos visuais — aguardando aprovação do usuário para subir para produção.
- **Projeto duplicado na Vercel:** `rasstro-2` (`prj_HsOdaT6TZEvyD3EC4aneQNTBY8Oh`) — **mantido intacto por segurança**.
- **Supabase:** `Merlliw's Project` (`dzmoxqprkfeneolzsdib`, Postgres 17). Tabelas `public.produtos` (8 rows, RLS on) e `public.historico_precos` (96 rows, RLS on). **Ainda não conectado na Vercel** (`envs` vazio; app usa dados demonstrativos/`localStorage`).

---

## Histórico

### 2026-12-24 — Antigravity — branch `busca-topo-v1` → **production**
- **Commits:** `eacd17d`, `cd9554c`
- **Arquivos:** `app/page.js`, `app/vitrine.css`, `CHANGELOG_IA.md`
- **Alterações:**
  - Adicionado parallax interativo dirigido pelo scroll (`--sy` / `--sp` via `requestAnimationFrame`): título `.copy`, card de vidro `.glass` (com leve rotação) e arte `.hero-art` se movem em velocidades diferentes conforme o usuário rola a página.
  - Adicionada barra de progresso luminosa azul-limão (`.scroll-bar`) no topo do cabeçalho e redução sutil da logo ao rolar (`.scrolled .logo-mark`).
  - Desativada a proteção SSO (`ssoProtection: null`) no projeto `rasstro-2-ro2h` para que prévias abram apenas com o link, sem exigir login na Vercel.
  - Publicado em **produção** no domínio oficial `www.rasstro.com.br` a pedido explícito do usuário.
- **Status:** `production`.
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
