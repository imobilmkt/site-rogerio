# Site Roger Silva (rogermiami.com)

Site one-page em Astro + Tailwind CSS para Roger Silva, corretor de imóveis licenciado em
Miami, FL. Todo o conteúdo e as decisões de design seguem `docs/briefing.md` (briefing extraído
da reunião de onboarding) e o manual de identidade visual do cliente.

## Rodar localmente

```sh
npm install
npm run dev
```

Abre em `http://localhost:4321`.

## Build de produção

```sh
npm run build    # gera ./dist (saída estática)
npm run preview  # serve o build de ./dist localmente, para conferir antes de publicar
```

## Publicar

`dist/` é 100% estático (HTML/CSS/JS + imagens) — pode ser publicado em qualquer hospedagem
estática (Vercel, Netlify, Cloudflare Pages, S3+CloudFront, etc.). Build command: `npm run
build`. Output directory: `dist`.

Antes de publicar em produção, conferir:
- `astro.config.mjs` → `site` está como `https://www.rogermiami.com` (usado no sitemap, OG
  image e canonical). Ajustar se o domínio final for outro.
- `src/lib/site.ts` → dados centrais do site (telefone, WhatsApp, e-mail, brokerage).

## Estrutura

- `src/layouts/Layout.astro` — shell HTML, meta tags, SEO, schema.org, fontes.
- `src/components/` — uma seção por arquivo (Hero, Sobre, Servicos, FAQ, etc.), todas
  compostas em `src/pages/index.astro`.
- `src/lib/site.ts` — tokens de contato/negócio (telefone, e-mail, WhatsApp, brokerage) usados
  em todo o site — editar aqui para propagar uma mudança.
- `src/styles/global.css` — tokens de cor/tipografia do manual de marca (Tailwind v4 `@theme`).
- `public/logo/` — SVGs originais do logo (assinatura e monograma), usados diretamente.
- `public/favicons/`, `public/favicon.svg`, `public/og-image.png` — gerados a partir do
  monograma e da assinatura (ver `Roger Silva - arquivos do logo/` na pasta do projeto).

Não há formulário de contato — todo CTA do site abre uma conversa direta no WhatsApp
(`wa.me/17865644310`) com uma mensagem pré-preenchida por seção.

## Pendências (placeholders no site)

Tudo que está entre colchetes no site, ou listado abaixo, depende de informação do cliente:

1. **Nº da licença de corretor do Roger na Flórida** — aparece como `[Nº DA LICENÇA]` no
   rodapé e na seção "Sobre".
2. ~~Fotos profissionais do Roger~~ — resolvido: fotos reais dele em `public/photos/` (Hero,
   Sobre). A seção Serviços usa uma foto real de uma cozinha de alto padrão visitada por ele
   (`servicos-imovel-pronto.webp`, recortada para remover a placa "Display Kitchen" do estande
   de vendas visível na foto original).
3. **Um 4º projeto na seção Projetos** — removido o card placeholder; a seção hoje mostra só
   os 3 projetos confirmados. Adicionar um 4º quando houver catálogo/material oficial.
4. **Depoimentos reais com autorização do cliente** — 3 blocos placeholder
   `[DEPOIMENTO REAL]` / `[NOME DO CLIENTE]` na seção Depoimentos. Não publicar nada ali sem
   autorização explícita de quem depõe.
5. **Vídeos institucionais/depoimento em vídeo** — mencionados na reunião como planejados,
   ainda não gravados. Não incluídos nesta versão do site.
6. **Endereço físico** — não foi fornecido na reunião; necessário para o Google Meu Negócio
   (fora do escopo deste site, mas relacionado).
7. **Preço e data de entrega do Kempinski Residences Miami Design District** — não são
   públicos (o site oficial do empreendimento direciona para a equipe de vendas). O valor de
   "a partir de US$ 4 milhões" citado por Roger na reunião é uma estimativa dele, não um preço
   oficial publicado — não está no site.
8. **Atribuição de incorporador do Kempinski Residences** — o site oficial do empreendimento
   tem uma inconsistência entre a página de FAQ (cita a DaGrosa Capital Development como
   incorporadora) e o disclaimer legal (que nomeia a Biscayne Residences Holdings LLC como
   incorporadora e exclui a DaGrosa). O site usa a versão do disclaimer legal; vale confirmar
   com o Roger/incorporadora antes de qualquer peça impressa ou paga.

Confirmado com o cliente: idioma único pt-BR, sem formulário de contato (CTA direto para
WhatsApp em todas as seções), e-mail de contato `roger@rogermiami.com`, brokerage
"The Florida Lounge Realty".

## Projetos (seção "Projetos")

Conteúdo extraído de material oficial fornecido pelo cliente (catálogos em PDF/PPTX) e do
site oficial de um dos empreendimentos — não são textos inventados:

- **619 Brickell by Nobu** (Brickell, Miami) — fonte: catálogo `Floor Plan Navigator .pdf`
  (não versionado no git — ver `.gitignore`).
- **Gaia Residences** (Hollywood, FL) — fonte: `Gaia Sales Presentation - English 8.4.pptx`
  (não versionado no git — arquivo de ~900MB por causa de um vídeo embutido).
- **Kempinski Residences Miami Design District** (Miami Design District) — fonte:
  https://bio.site/kempinskidesigndistrict e https://kempinskidesigndistrict.com/.

Os catálogos originais (PDF/PPTX) ficam na raiz do projeto, mas estão no `.gitignore` por
serem material comercial do incorporador, não do site do Roger. As imagens já tratadas
(cortadas, com o aviso "renderização conceitual, sujeita a alterações") estão em
`public/photos/projetos/` e essas sim fazem parte do site.
