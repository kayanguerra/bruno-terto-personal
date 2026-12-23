# Bruno Henrique Terto Personal

Site em [Astro](https://astro.build): páginas estáticas, sem banco de dados e sem servidor para manter.

## Rodar

Precisa do Node 22.12 ou mais novo.

```sh
npm install
npm run dev          # abre em http://localhost:4321
npm run build        # gera a pasta dist/
npm run pendencias   # lista o que falta antes de publicar
```

## Editar pelo painel (Pages CMS)

1. Entre em [app.pagescms.org](https://app.pagescms.org) com o GitHub e instale o app neste repositório.
2. Abra o repositório: o menu lateral já traz Abertura, Sobre, Serviços, Método, Resultados, Galeria, Contato e Fotos.
3. Edite e clique em salvar. Cada gravação vira um commit, e o site se atualiza em poucos minutos.

Para outra pessoa editar sem conta no GitHub, convide o e-mail dela em **Collaborators**.

As fotos podem ser JPG, PNG ou WebP de até 15 MB. O preto e branco e os tamanhos são aplicados sozinhos. O repositório é público: foto enviada fica visível para qualquer pessoa, mesmo que o site não a use.

## Editar pelo código

| O quê | Arquivo |
|---|---|
| Textos, contatos, listas | `src/content/dados/*.json` |
| Campos do painel | `.pages.yml` |
| Fotos | `src/assets/fotos/` |
| Logos | `src/assets/logo/` |
| Cores | topo de `src/styles/global.css` |

## Prévia e site público

Com o **Modo de prévia** ligado, o site mostra os espaços a preencher e pede para ficar fora do Google.
Desligado, esconde tudo que estiver vazio ou não confirmado. Um serviço só aparece quando está confirmado; o método, quando validado; um resultado, quando o aluno autorizou.

## Formulário

1. Com o endereço do formulário preenchido, envia para o endereço configurado (Formspree, por exemplo).
2. Sem ele e com WhatsApp, abre a conversa com a mensagem pronta.
3. Sem nenhum dos dois, avisa que o envio está desligado.

## Publicar

Serve qualquer hospedagem de site estático (Cloudflare Pages, Netlify, Vercel):

- comando de build: `npm run build`
- pasta de saída: `dist`
- variável de ambiente: `SITE_URL=https://www.seudominio.com.br`

No GitHub Pages, o arquivo `.github/workflows/publicar.yml` publica a cada mudança na branch `main` e já preenche `SITE_URL` e `BASE_PATH`.
