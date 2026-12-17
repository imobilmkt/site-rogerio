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
2. **Fotos profissionais do Roger** — bloco placeholder "Retrato do Roger Silva" na seção
   Sobre. Nenhuma foto dele estava na pasta do projeto.
3. **Fotos/renders dos projetos de pré-construção e de imóveis de alto padrão** — blocos
   placeholder na seção Serviços e nos 4 cards da seção Projetos.
4. **Nomes exatos dos projetos de pré-construção** citados na reunião (grafia incerta por
   erro de transcrição automática) — hoje aparecem como `[NOME DO PROJETO 1..4 — a confirmar
   com o Roger]`.
5. **Depoimentos reais com autorização do cliente** — 3 blocos placeholder
   `[DEPOIMENTO REAL]` / `[NOME DO CLIENTE]` na seção Depoimentos. Não publicar nada ali sem
   autorização explícita de quem depõe.
6. **Vídeos institucionais/depoimento em vídeo** — mencionados na reunião como planejados,
   ainda não gravados. Não incluídos nesta versão do site.
7. **Endereço físico** — não foi fornecido na reunião; necessário para o Google Meu Negócio
   (fora do escopo deste site, mas relacionado).

Confirmado com o cliente: idioma único pt-BR, sem formulário de contato (CTA direto para
WhatsApp em todas as seções), e-mail de contato `roger@rogermiami.com`, brokerage
"The Florida Lounge Realty".
