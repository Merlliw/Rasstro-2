# RASSTRO

Vitrine Magalu com histórico manual. Nenhum preço é coletado em tempo real. Em app/page.js, atualize consulta apenas junto com preços verificados. Use null para valores não verificados. Fora da data de São Paulo a vitrine oferece consulta na loja.

## Desenvolvimento

Node 24 e pnpm 11.25.0. Execute pnpm install --frozen-lockfile, pnpm test, pnpm audit e pnpm build. Use pnpm dev para desenvolvimento. O build obtém fontes Google. Os testes usam armazenamento simulado.

Para autenticação use NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY de homologação em .env.local. Nunca use chave administrativa. Autorize apenas as origens exatas de retorno no Supabase e use projetos separados por ambiente. Sem essas variáveis, a vitrine funciona sem login.

## Dados

Favoritos e metas da vitrine permanecem no navegador, por usuário. A leitura converte nomes conhecidos para IDs da loja e conserva chaves desconhecidas. A importação de dados antigos requer confirmação do titular em cada conta. Em navegador compartilhado, não importar dados de terceiros.

Links e histórico também são locais por usuário. Não há sincronização entre dispositivos. A remoção afeta apenas este navegador. A aplicação não envia links ao banco nem altera linhas remotas antigas. O perfil continua usando perfis_alerta com autenticação e políticas de acesso por titular.
