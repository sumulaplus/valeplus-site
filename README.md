# valeplus-site

Site da Vale Plus Tecnologia (www.valeplustecnologia.com): apresenta a empresa e os produtos
(Súmula Plus, Turma Plus, Controle de Cheias e Portal Turismo) e recebe pedidos de contato.
Angular 21 com pré-renderização: o build gera HTML estático de todas as páginas.

| Página | O que tem |
|---|---|
| `/` | a empresa, os produtos, os vídeos e o formulário de contato |
| `/sumula-plus` | Súmula Plus (mesmo conteúdo da página inicial do www.sumulaplus.com) |
| `/turma-plus` | Turma Plus, com os planos e o link de compra (`turmaUrl` + `comecar`) |
| `/apresentacao` | vídeo do Súmula Plus (mesmo caminho do www.sumulaplus.com) |
| `/privacidade` | política de privacidade |

O site antigo do Súmula Plus (www.sumulaplus.com, repositório `site-frontend`) continua no ar
por enquanto e será descontinuado depois. Como os dois mandam visitas para a mesma gestão, este
site registra as páginas com o prefixo `/valeplus` (ex.: `/valeplus/turma-plus`).

## Rodar

```bash
npm install
npm start        # http://localhost:4204
npm test         # Vitest
npm run build    # gera dist/valeplus-site/browser
```

O formulário de contato chama `POST /publico/contato-site` da gestão central (`apiUrl` em
`src/environments`). O produto escolhido vai na primeira linha da mensagem
("Produto de interesse: ..."). Os pedidos aparecem no gestao-frontend e, se o SMTP estiver
configurado, chegam por e-mail.

## Contato comercial

WhatsApp, e-mail e a lista de produtos do formulário ficam em `src/app/core/contato.config.ts`.
Campo vazio esconde o botão correspondente.

## Vídeos

Ficam em `public/videos` (MP4 + capa em JPG), gerados no repositório `video-apresentacao`. O
componente `app-video-apresentacao` conta o primeiro play no contador de visitas.

## Preços do Turma Plus

Os valores mostrados ficam em `components/turma-plus/turma-plus.ts` e precisam bater com
`TURMA_VALOR_MENSAL` / `TURMA_VALOR_ANUAL` da gestão, que é quem cobra.

## Publicar

Hospedagem estática: suba o conteúdo de `dist/valeplus-site/browser`. Cada página já vem
pronta (`index.html`, `turma-plus/index.html`...); configure o fallback de 404 para o
`index.html` da raiz.
