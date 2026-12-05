# Rhema Entregas — pacote inicial

## Importante
Este ZIP contém uma primeira versão técnica do sistema, ainda não pronta para operação real. O backend precisa ser publicado no Cloudflare Pages e o banco D1 precisa ser criado e vinculado. Não use para distribuir 200 pedidos até concluir os testes.

## Conteúdo
- `public/`: interface web e logo original.
- `functions/api/[[path]].js`: API do Cloudflare Pages.
- `schema.sql`: estrutura do banco D1.
- `wrangler.toml`: configuração inicial.

## Implantação resumida
1. Crie um repositório GitHub chamado `rhema-entregas`.
2. Envie todo o conteúdo desta pasta para a raiz do repositório.
3. No Cloudflare, abra Workers & Pages > Create > Pages > Connect to Git.
4. Selecione o repositório.
5. Build command: deixe vazio.
6. Build output directory: `public`.
7. Faça o deploy.
8. Crie um banco D1 chamado `rhema-entregas`.
9. Execute o conteúdo de `schema.sql` no console SQL do D1.
10. Em Pages > Settings > Functions > D1 database bindings, crie o binding `DB` apontando para o banco.
11. Faça novo deploy.
12. Abra o endereço do site e confira se o indicador mostra “Banco conectado”.

## Limitações desta primeira versão
- A atribuição automática atual equilibra quantidade de pedidos, não otimiza geograficamente.
- Não há autenticação de usuários nesta versão inicial.
- Não há geocodificação nem cálculo de tempo/distância via Google Maps.
- O botão de navegação abre o Google Maps com o endereço.
- A tela do motorista é uma visualização inicial; ainda precisa de controle de acesso por motorista.
- Não há avaliações de clientes nesta versão.

## Segurança
Antes de cadastrar dados reais, implementar login, autorização por perfil, validação adicional, proteção contra abuso e política de privacidade. Não publique dados pessoais em repositórios ou arquivos estáticos.
