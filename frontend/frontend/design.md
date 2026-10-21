---
version: alpha
name: Epic Games Dark Store
description: A dark, game-forward commerce system with high-contrast surfaces, restrained motion, and clear promotional hierarchy.
colors:
  primary: "#FFFFFF"
  secondary: "#B7B7BD"
  tertiary: "#3B82F6"
  neutral: "#101014"
  surface: "#1A1A20"
  on-surface: "#FFFFFF"
  error: "#EF4444"
  accent: "#0000EE"
  background: "#101014"
  text: "#FFFFFF"
  border: "#374151"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0px
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 29px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26.4px
    letterSpacing: 0px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
  nav-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0px
  overline:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 24px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 46px
  xl: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
    height: "48px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "12px 16px"
    height: "40px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "8px 12px"
  hero-panel:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "0px"
---

# Epic Games Dark Store

## Overview
This interface feels premium, cinematic, and game-first, with a strong bias toward contrast and visual drama. It is designed for players browsing featured titles and for returning users who want quick access to search, discovery, and purchase actions. The tone is confident and efficient rather than playful, with a dense information layout balanced by large hero media.

## Colors
- **Primary (#FFFFFF):** Crisp white used for the strongest call-to-action surfaces, key text, and iconography that needs immediate visibility on dark backgrounds.
- **Secondary (#B7B7BD):** A muted cool gray for secondary navigation and less prominent labels when the interface needs hierarchy without losing legibility.
- **Tertiary (#3B82F6):** A vivid blue accent that can support interactive emphasis or highlight states when a saturated link or utility cue is needed.
- **Neutral (#101014):** The near-black core background that establishes the storefront’s dramatic, theater-like mood and lets artwork carry the visual weight.
- **Surface (#1A1A20):** A slightly lifted dark surface for inputs, chips, and nested UI regions that need separation from the background without breaking the dark theme.
- **On-surface (#FFFFFF):** The default text and icon color on dark surfaces, ensuring high contrast and clear readability.
- **Error (#EF4444):** Reserved for destructive or invalid states; it should stay rare to preserve the otherwise restrained palette.
- **Accent (#0000EE):** A traditional link-blue used for tertiary navigation or text links when the UI needs a recognizable interactive affordance.
- **Border (#374151):** A subtle cool border tone for cards and delineation where the design relies on fine edges instead of shadow.

## Typography
Inter is the sole typographic voice, giving the product a modern, highly legible, platform-neutral feel. Headings are bold and compact, with h1 at 32px/38px and h2 at 24px/29px to create strong editorial hierarchy without becoming decorative. Body copy stays at 16px with comfortable line height for promotional descriptions, while smaller utility labels use 14px and 12px weights with slightly increased letter spacing for overlines and navigation clarity. Uppercase treatment appears in small promotional labels like “NOW AVAILABLE,” where tighter, heavier letterforms reinforce urgency.

## Layout
The layout uses a wide, fixed-max-width style composition with strong horizontal structure: global navigation at the top, a large hero module in the center, and a narrower discovery rail to the right. Spacing is stepped and generous, following the observed 8px, 16px, 24px, 46px, and 80px rhythm rather than a dense micro-grid. Section padding should remain roomy around major promotional modules, while individual cards and inputs can stay compact to keep the storefront efficient. The page feels intentionally asymmetrical, with large media surfaces offset by lightweight lists and small utility controls.

## Elevation & Depth
The system is mostly flat, with almost no shadow usage; hierarchy comes from color contrast, image composition, and tonal layering instead of elevation blur. Dark surfaces are separated by subtle border tones and slightly lighter fills, especially for cards, search fields, and hoverable utility elements. Overlaid gradients and image darkening are important in hero placements so that white text remains readable against artwork. If depth is needed, prefer tonal contrast and edge definition over soft shadows.

## Shapes
The shape language is calm and rounded, with a mix of full-pill controls and modest 8px cards. Primary actions, search fields, and chips lean into circular or pill-like forms that feel approachable and modern. Larger media containers use the 12px–24px range to soften the cinematic presentation without making the interface playful. Overall, the corners should feel smooth and polished rather than sharp or industrial.

## Components
Buttons are highly differentiated by emphasis. Use `button-primary` for the main purchase action: white background, dark text, pill radius, and a 48px height with 12px 20px padding. Use `button-secondary` for dark contextual actions and keep it outlined in feel through contrast rather than heavy styling. Use `button-tertiary` for lightweight text-only actions such as links or utility affordances; it should stay transparent and visually quiet. Disabled or inactive states should reduce contrast, not add decoration.

Cards should use `card` with a dark background, 8px rounding, and a subtle border for separation. They should stay image-forward and avoid shadows. Inputs should follow the same dark surface logic as `input`, with a pill shape, restrained padding, and clear placeholder contrast; the search field is a good reference. Chips and small filter pills should use `chip`, keeping text compact and surfaces slightly lighter than the page background. Hero promotional panels can use `hero-panel` with minimal internal padding so artwork can run edge-to-edge.

Navigation and utility controls should remain compact and readable, with labels in `nav-md` or `label-md`. Icon buttons and list rows should feel light, not boxed, and can use the same surface and border treatment as cards when a container is necessary. Avoid introducing complex component layering unless it supports content scannability.

## Do's and Don'ts
- Do keep the UI dark-first and let white text and bright game imagery drive focus.
- Do use bold, compact headlines for featured content and keep body copy concise.
- Do prefer pill-shaped controls for primary actions, search, and chips.
- Do separate surfaces with subtle borders and tonal shifts instead of heavy shadows.
- Don't introduce bright backgrounds that compete with the hero artwork.
- Don't overuse accent blue; reserve it for links or secondary interactive cues.
- Don't make cards highly decorative or deeply elevated.
- Don't use decorative display fonts or overly wide letter spacing outside small uppercase labels.