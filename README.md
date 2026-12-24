# RASSTRO
Site de monitoramento de preços. Os produtos atuais (data/produtos.js) são exemplos.
Próximo passo: ligar à API do Mercado Livre e a um banco de dados para atualizar os preços todo dia.

## Como testar o cadastro por link

1. Abra a prévia desta versão e copie o endereço completo de um produto da Amazon, Mercado Livre, Magalu ou Shopee. Se recebeu um link curto, abra-o primeiro e copie o endereço final.
2. Cole o endereço no campo de cadastro e clique em **Salvar produto**. Confira a loja e o código em **Links salvos**.
3. Recarregue a mesma página no mesmo navegador. O link deve continuar na lista.
4. Cole o mesmo endereço novamente. A lista deve manter apenas uma cópia.
5. Clique em **Remover** e confirme que o item desapareceu.

Esta versão reconhece formatos comuns de endereço. Ela não verifica se o anúncio existe nem consulta nome, estoque ou preço. Os links ficam no armazenamento local do navegador, separado por endereço da prévia. A lista não é enviada ao Supabase.
