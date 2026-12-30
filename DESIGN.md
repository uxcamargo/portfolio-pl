---
name: Felipe Camargo Portfolio
description: A multilingual type specimen in proof white, ink, violet, green and yellow.
colors:
  proof: "#F7F7F5"
  ink: "#0B0B0C"
  violet: "#5B2BE0"
  green: "#00A676"
  yellow: "#FFD000"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(5rem, min(10vw, 17vh), 11rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  hero-numeral:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 40cqi, 12rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.04em"
  numeral:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  lead:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  3xl: "56px"
  page: "clamp(20px, 4vw, 56px)"
  section: "clamp(64px, 9vw, 128px)"
components:
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.proof}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.proof}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-solid-hover:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
  button-solid-on-ink:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
  button-solid-on-ink-hover:
    backgroundColor: "{colors.proof}"
    textColor: "{colors.ink}"
  language-toggle-selected:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
  specimen-row-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.proof}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "44px"
  tag:
    rounded: "{rounded.none}"
    padding: "4px 12px"
  hero-panel:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(20px, 2vw, 32px)"
  highlight:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 0.12em"
  logo-mark:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    size: "40px"
---

# Design System: Felipe Camargo Portfolio

## Overview

**Creative North Star: "The Multilingual Type Specimen"**

The portfolio presents a person the way a foundry presents a type family: one variable face shown at many weights, widths and languages, on proof paper. Words and numbers are the imagery. Flat blocks of violet, green, yellow and ink divide the page, and 2px rules organize what sits on proof white.

Density alternates. Oversized words and figures give a fast reading for screening, and short ruled lists carry the detail for a technical reader. Product screenshots appear as plain, ink-bordered evidence.

The build refuses the split hero with a generic card grid. Where two columns or tiles exist, they are specimen blocks, each with its own color or weight.

**Key Characteristics:**
- One variable family for everything, with weight and width as the expressive axes.
- Flat full-bleed color blocks.
- 2px rules as the only structure.
- Square corners and no shadows.
- Real figures set very large in tabular numerals.

## Colors

Five flat colors plus pure white for type and rules on violet.

### Primary
- **Specimen Violet** (#5B2BE0): the featured case tile, case hero,  logo mark, selected site language, the flexing word in the headline, default focus ring, text caret and the solid button hover.

### Secondary
- **Specimen Green** (#00A676): the language tester block, the screenshot band on the case page, one tile, one flow step, text selection, and the primary action and focus ring on ink. Type on it is always ink.

### Accent
- **Marker Yellow** (#FFD000): the hero numbers panel, the highlighter behind key words (the name in the hero; role, employer, UX Writer and the postgraduate course in About) and the right half of the link preview. Type on it is always ink. Violet is its opposite on the color wheel, so it stays an accent: one block and a few highlights per page.

### Neutral
- **Proof White** (#F7F7F5): page background and type on ink.
- **Ink** (#0B0B0C): text, rules, borders, solid buttons, the contact block.
- **White** (#FFFFFF): type, rules and focus rings on violet.

### Named Rules
**The Flat Block Rule.** Color arrives as a solid field. No gradients, tints or washes as surfaces; the only translucency in use as a state is a 12% ink hover on the green tester rows.

**The Paired Ink Rule.** Violet carries white. Green, yellow and proof carry ink. Ink carries proof.

**The Highlighter Rule.** Yellow behind text marks only names and titles a recruiter scans for. Never yellow text, and never on body paragraphs.

## Typography

**Display Font:** Bricolage Grotesque variable, opsz 12-96, wdth 75-100, wght 200-800 (with system-ui, sans-serif)
**Body Font:** the same family

**Character:** One family does every job. Contrast comes from pushing its weight and width, from thin condensed to heavy full width.

### Hierarchy
- **Display** (800, `typography.display`; below 700px `clamp(3.75rem, 16vw, 6rem)`; 0.9): the opening specimen headline. The case page title uses 800 at `clamp(3rem, 8vw, 6rem)`, 0.94.
- **Headline** (800, 0.98): section headings. Headings inside case chapters step down to about `clamp(2.25rem, 4vw, 3.5rem)`.
- **Title** (700, 1.1): tile and flow-step headings.
- **Hero numeral** (800, 0.85, `typography.hero-numeral`): the rotating figure in the yellow panel. It scales with the panel width (container units), so the widest figure, 30M+, nearly fills the line.
- **Numeral** (800, tabular): result figures; sizes range from 3rem to 6rem by block.
- **Lead** (400, 1.4, 38-46ch): hero and case introductions.
- **Body** (400, 1.55, max 65ch): running text.
- **Label** (700, 1rem): buttons. Navigation is 600 at 1rem.

### Named Rules
**The One Family Rule.** Hierarchy comes from size, weight and width of Bricolage Grotesque. No second face.

**The Specimen Cycle Rule.** A set of peers may be told apart by rotating the axes: 800 at full width, 200 at 75%, 500 at 87% (brand list, skill headings).

## Layout

Full-width stacked bands with no centered container. Side padding is `spacing.page` and vertical band padding is `spacing.section`. Reading width is held by `ch` and `em` limits on the text itself.

Columns are asymmetric and collapse to one: the hero splits text and the yellow panel at φ² : 1 (2.618fr / 1fr, panel at least 300px) from 1000px, and the panel never stretches the hero; About is 1.2fr / 1fr from 1000px; chapters are 2fr / 3fr and skill rows 3fr / 2fr from 900px; the three-step flow becomes three columns at 900px. Case tiles use 1, 2 (from 700px) or 3 (from 1000px) columns with a 16px gap; the featured Unilever tile spans the row, and the last tile also spans it in the 2-column layout; facts use auto-fit at 220px; result figures wrap from a 190px basis.

The header is one wrapping row of wordmark, navigation and language selector over a 2px rule.

## Elevation & Depth

The system is flat. There are no shadows. Separation comes from color fields and 2px rules, and state is shown by color inversion or a small press scale.

### Named Rules
**The No Shadow Rule.** Nothing floats. A surface is told apart by its fill or its rule.

## Shapes

Every corner is square. Rules and borders are 2px solid: ink on proof and green, white on violet, `currentColor` on outline buttons and tags. Focus is a 3px outline offset 3px. The flow diagram draws its rules with a 2px gap over an ink ground. Screenshots get a 2px ink border and no device frame.

## Components

### Buttons
Square, heavy and direct.
- **Shape:** square, 2px border, minimum height 56px, padding 0 28px, 10px icon gap.
- **Outline:** transparent, inherits the block's text color. Hover fills ink with proof text.
- **Solid:** ink with proof text; hover turns violet with white.
- **On color:** on violet, hover fills proof with ink text. On ink, the solid button is green with ink text and hovers to proof.
- **Active:** scales to 0.97. Color transitions take 150ms and transform 120ms on `cubic-bezier(.16, 1, .3, 1)`.
- **Icons:** 20px inline SVG, 2.5 stroke.

### Tags
- **Style:** 2px `currentColor` border, 4px 12px padding, 0.875rem at 700. Used for the "Ler o case" action on the featured tile; unavailable cases show plain bold text with no border.

### Specimen Tiles
- **Structure:** minimum 360px, 24px padding, 2px ink border. A huge typographic mark (`clamp(5rem, 9vw, 7.5rem)`) on top, title, one line and a tag below.
- **Variants:** a full-width violet featured tile with figures as its mark, which links to the case; ink with a 200-weight mark; green with a stacked weight-and-width progression; proof with a violet 800 mark. Each tile is set differently.

### Navigation
- Text links at 600, no underline at rest; 2px underline on hover and for the current page.

### Language Selector
- Three 700-weight text buttons at 0.875rem; the selected one is a violet square with white text. A status line below announces unavailable languages.

### Wordmark
- A 40px violet square holding a thin condensed "f" and a heavy "c", followed by the name with the first name at 200 / 75% and the surname at 800.

### Ruled Lists
- Rows divided by 2px rules, used for the language tester, brands, skills, result figures and case prose lists.

### Language Specimen (signature)
The headline, a large sample glyph and a list of languages work as one tester. Choosing a row swaps the headline text, glyph and `lang` attribute; the selected row inverts to ink. With a fine pointer, moving across the hero drives the violet word from weight 200 to 800 and width 75% to 100%, with the glyph weight running opposite (200ms). The pointer effect is off under reduced motion and all transitions are removed.

## Do's and Don'ts

### Do:
- **Do** set everything in Bricolage Grotesque and use weight and width to create contrast.
- **Do** use flat color fields and 2px rules to separate content.
- **Do** keep corners square.
- **Do** set real figures large, heavy and in tabular numerals.
- **Do** switch the focus ring color with the block: violet on proof, ink on green and yellow, white on violet, green on ink.
- **Do** mark `lang` on any text in another language.
- **Do** honor `prefers-reduced-motion`.

### Don't:
- **Don't** add shadows, rounded corners or gradients.
- **Don't** introduce a second typeface or a sixth brand color.
- **Don't** put white text on green or yellow, or yellow text on proof.
- **Don't** fall back to a split hero with a grid of identical cards.
- **Don't** invent figures or case claims to fill a specimen (PRODUCT.md).

<!-- Idiomas: pt na raiz; en/ e es/ sao copias traduzidas. Ao mudar texto ou estrutura, atualize as tres. -->

## Navegação e estados (dezembro de 2026)

- Cabeçalho fixo no topo. Abaixo de 700 px ele some ao descer e volta ao subir; o menu fica numa segunda linha, com toques de 44 px.
- O menu e o índice dos cases marcam a seção atual com sublinhado violeta grosso (`aria-current`), via `assets/site.js`.
- Cases sem página usam `article.tile.is-soon`: a mesma arte, apagada. Para publicar um case, troque o `article` por `<a href>` e tire `is-soon`.
- Case Psyalive Conexa (dezembro de 2026) entrou no lugar do card da LATAM: fundo claro com números violeta finos (`.tile-conexa`). O case usa `.flow-4` (quatro fases com etapas), `.compare-words` (barras com números maiores) e `.shot-wide` (imagem em largura cheia).
- Case In Pulse (dezembro de 2026): card amarelo (`.tile-inpulse`) ao lado da Unilever na primeira linha; a home usa grade de 6 colunas a partir de 1000px (Unilever e In Pulse ocupam 3, os outros 2). O case traz o botão amarelo do protótipo no hero (`.btn-proto`) e na faixa final (`.proto-band`), além de `.flow-5`, `.flow-cost`, `.callout`, `.decisions`, `.data-table` (vira cartões abaixo de 700px), `.shot-duo` e a tabela de rodadas com barra na mediana (`.cell-bar`).
- Grade dos cases longos (`main.case-grid`, Psyalive e In Pulse): só duas larguras. A partir de 900px, blocos estreitos (`.compare`, `.doc-sample`, `.callout`) alinham à coluna do texto; prints, tabelas e listas de decisões ocupam a largura toda. `.sub` tem o mesmo tamanho de `.prose h3` e se alinha ao bloco que titula. Em `.shot-duo`, as colunas seguem a proporção das imagens para que as duas tenham a mesma altura.
- `404.html` na raiz serve os três idiomas: o idioma vem do endereço (`/en/`, `/es/`) e os caminhos são absolutos (`/portfolio-pl/...`). Só frase de efeito ("Essa conversa saiu do roteiro") e dois botões, sem bloco verde.

## Hero e destaques (dezembro de 2026)

- Hero: texto à esquerda e quadro amarelo à direita, na razão φ² : 1. No celular o quadro vem logo abaixo dos botões.
- O quadro "Em números" mostra um número por vez: 15 anos, 20+ produtos, 30M+ usuários, 20+ marcas, 10 países. O número entra com o peso indo de 200 a 800 e a largura de 75% a 100%, igual à palavra violeta do título; a legenda sobe 8 px logo depois.
- Barras de progresso embaixo marcam o tempo (4,5 s) e servem de navegação; botões de pausar e avançar no topo. O rodízio para com mouse ou foco no quadro e não roda com movimento reduzido. O leitor de tela só ouve a troca quando a pessoa pede.
- Marca-texto amarelo (`<mark>`) no nome do hero e, no Sobre, em UX Product Lead, NTT DATA Europe & LATAM, UX Writer e no nome da pós.
- Prévia de link (`assets/og-home-*.png`, 1200 × 630): título do hero à esquerda, quadro amarelo com 30M+ à direita. Ao mudar a imagem, troque o `?v=` no `og:image` para as redes buscarem de novo.
