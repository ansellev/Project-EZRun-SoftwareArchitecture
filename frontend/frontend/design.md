---
version: alpha
name: Epic Dark Arcade
description: A high-contrast, game-forward dark system with crisp typography, electric blue accents, and restrained chrome-like controls.
colors:
  primary: "#33BFFF"
  secondary: "#FFFFFF"
  tertiary: "#374151"
  neutral: "#101014"
  surface: "#1A1A20"
  on-surface: "#FFFFFF"
  on-primary: "#000000"
  border: "#374151"
  muted: "#A1A1AA"
  overlay: "#0B0B0F"
  error: "#FF5A5F"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 29px
    letterSpacing: 0px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.16px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.12px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.12px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  nav-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  button-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 14px
  md: 20px
  lg: 40px
  xl: 80px
  gutter: 24px
  margin: 32px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 13px 16px
    height: 40px
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 13px 16px
    height: 40px
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 0px
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: 11px 16px
    height: 40px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px 12px
  nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.nav-sm}"
    rounded: "{rounded.none}"
    padding: 0px
---

# Epic Dark Arcade

## Overview
Epic’s store experience feels cinematic, modern, and unapologetically game-centric. The interface uses a dark canvas with bright artwork and sparse chrome, creating a premium but energetic tone that suits a broad gaming audience. Density is moderate: navigation and utility controls are compact, while featured content gets generous breathing room and large visual panels.

## Colors
- **Primary (#33BFFF):** A vivid electric blue used as the main action accent for highlights, active states, and promotional energy. It reads as tech-forward and arcade-like without overpowering the art.
- **Secondary (#FFFFFF):** Pure white for primary buttons, logos, and the highest-contrast text. It gives the UI a clean, storefront-like clarity against the dark background.
- **Tertiary (#374151):** A slate border and neutral control tone used to separate cards, panels, and subtle UI shells. It keeps structure visible without becoming visually loud.
- **Neutral (#101014):** The deep background foundation for the entire experience. This near-black base lets colorful game art and bright controls dominate.
- **Surface (#1A1A20):** A slightly lifted dark surface for inputs, chips, and secondary containers. It creates depth through tonal variation rather than shadow.
- **On-surface (#FFFFFF):** The default text and icon color on dark surfaces. It preserves legibility in dense navigation and card layouts.
- **On-primary (#000000):** Dark text used on bright button fills to maintain contrast and keep calls to action crisp.
- **Border (#374151):** The standard outline color for cards and structural dividers. It is intentionally low-key and functional.
- **Muted (#A1A1AA):** A subdued gray for supporting copy, secondary navigation, and de-emphasized metadata.
- **Overlay (#0B0B0F):** A nearly black overlay tone for modal or hover layering where a deeper recess is needed.
- **Error (#FF5A5F):** A clear alert color reserved for destructive states and validation feedback; it should remain rare.

## Typography
Inter is the sole voice of the system: geometric, highly legible, and neutral enough to sit beside energetic game imagery. Headings are bold and compact, with `headline-display` through `headline-sm` handling section titles, feature headlines, and card labels. Body text stays readable at 16px and 14px with slightly increased line height for long-form descriptions, while labels and navigation use medium weight to feel crisp but not heavy. The source shows no uppercase tracking convention as a core rule, so uppercase should be used sparingly for branding only, not as a default UI pattern.

## Layout
The layout is a wide, fluid storefront composition with a strong central content column and large edge padding. Sections are spaced generously using the 4/14/20/40/80 rhythm, with `lg` and `xl` gaps separating major content bands and `sm` spacing used for local stacks like nav items and list rows. Cards and panels should remain visually restrained, typically with 16px internal padding and rounded corners, while hero modules can span broad horizontal space to emphasize artwork. The system favors asymmetry in content weight, not in alignment: text blocks stay aligned and orderly, while visual tiles can vary in size.

## Elevation & Depth
The experience is mostly flat, relying on contrast, borders, and tonal layering instead of dramatic shadow. Depth comes from the distinction between the near-black background, slightly lifted dark surfaces, and bright media panels, plus the occasional subtle shadow on small controls. Use borders and transparency to separate regions rather than stacked z-depth. Keep shadows minimal and restrained so the game art remains the primary source of visual drama.

## Shapes
The shape language is controlled and modern, with medium rounding on primary surfaces and softer full-radius pills for search fields and chips. `rounded.md` and `rounded.sm` are the default family for cards and buttons, while `rounded.full` is used for compact controls that need a friendly, touchable feel. Avoid overly ornate curves; the overall impression should stay architectural and practical.

## Components
Buttons should feel efficient and high-contrast. `button-primary` uses a white fill, black text, 40px height, and 13px/16px padding for prominent calls to action. `button-secondary` is transparent with a white border and white text, suitable for less dominant actions while preserving visibility on dark backgrounds. `button-link` is text-only and borderless for navigation or utility actions. Keep button labels concise and use `button-md` typography consistently.

Cards should use the `card` token: dark background, 1px border, 8px radius, and 16px padding. They should frame artwork and metadata without competing with the content inside. Inputs should use the `input` token with a dark surface, pill-like rounding, and compact height; search fields in particular should feel lightweight and embedded into the top bar. Chips and pills should use `chip` for category-like controls and quick filters. Navigation items should remain text-first via `nav-item`, with no pill background unless active or focused. Lists and sidebar rows should use clear spacing, subtle hover treatment, and strong contrast rather than large containers.

## Do's and Don'ts
- Do keep the background nearly black and let game artwork provide most of the color.
- Do use white for key actions and high-priority text to maintain the storefront’s sharp contrast.
- Do keep controls compact and consistent, especially in the top navigation and utility areas.
- Do rely on borders and tonal shifts for structure instead of heavy shadows.
- Don't introduce bright gradients or neon fills beyond the existing electric blue accent.
- Don't make cards overly rounded or soft; preserve the crisp, game-centric feel.
- Don't use dense paragraphs or large blocks of copy where a short label or teaser will do.
- Don't let secondary UI compete with featured content; the artwork should remain the visual hero.