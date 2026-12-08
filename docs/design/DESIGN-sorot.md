# DIVHENCY — Design System

## World

"Sorot": a warm light thrown on built space. The page behaves like a lit
exhibition hall at load-in — deep ink ground, one ember light, bone paper where
the reading happens. The brand's sun-and-eye mark appears only as an aperture:
a circular image, a rim of light, a lens that brightens where the pointer rests.

Anti-reference: the Canva deck (black slides, orange bars, centred white type).
We keep its palette and its "Design & Build" line; we drop its layout grammar.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#0b0a0c` | ground, nav, dark sections |
| `--ink-2` | `#131116` | raised dark surface |
| `--bone` | `#f3ede3` | reading ground |
| `--bone-2` | `#e7ddce` | image ground |
| `--ember` | `#ff4d1c` | one accent: CTA, active state, light |
| `--amber` | `#ffb03a` | secondary warmth (sparingly) |
| `--indigo` | `#5446b8` | brand echo, unused on the surface |
| `--muted` | `#a49a90` | secondary text on ink |
| `--muted-dark` | `#5f554b` | secondary text on bone |

No gradient text, no glass, no coloured glows. Depth is border or shadow, never both.

## Typography

- Display: **Bricolage Grotesque** 700, tracking -0.03 to -0.035em, opsz 48.
- Body: **Schibsted Grotesk** 400/500, 17–21px, measure 44–48ch.
- Meta and measurement: **Fragment Mono** 400, 11–12px, tracked caps.

Display sizes: h1 `clamp(46px, 7.2vw, 104px)`, h2 `clamp(34px, 4.6vw, 66px)`.
Headings balance; body never exceeds 75ch.

## Composition

- 1280px container, 20–64px gutters, 60–96px section rhythm.
- Alternating 7/4 work rows: image plate one side, ruled caption block the other.
- Capabilities are ruled rows, not cards. Process is a five-column sequence
  because the order carries meaning.
- The first viewport is a thesis: headline left, circular plate right, service
  line and CTA visible without scrolling.

## Imagery

Source photos are low-resolution archive images. Rules:
- Never stretch one past ~800px wide; place them as plates.
- Warm grade (the build pipeline applies brightness 0.96, contrast 1.10,
  colour 1.04, +5.5% ember tint).
- Prefer images without legible dates or logos in the crop.
- Real photography is the first upgrade; everything here is labelled as archive.

## Motion

One authored moment: the hero lens light follows the pointer on hover-capable
devices. Everything else is a single reveal on entry (900ms, exponential
ease-out) and a 1.035 image scale on work hover. All of it disappears under
`prefers-reduced-motion`.

## Voice

Short declaratives, warm, no superlatives. Speak about what the visitor will
see and what happens next. Indonesian; English only for trade terms (booth,
backdrop, fit-out).

## Accessibility

Body and meta text at or above 11px; contrast checked for ink and bone grounds;
focus rings 2px ember with 3px offset; slider and segmented controls are real
buttons with `aria-pressed`; result panel is an `aria-live` region.

## Known gaps

- Photos need a real shoot (wide, detail, process, team).
- Client names are taken from the company profile; confirm publication rights.
- Calculator rates are illustrative and need the owner's approval.
