# MR EXPORT — B2B Cooperation Journey (Elementor)

Self-contained Persian/RTL section: two equal selection cards, a compact horizontal gold
**serpentine** journey on desktop, a vertical timeline on mobile, and a unique animated 3D
illustration on every stage. The section has **no background of its own** — it sits on
whatever section background you give it.

## Files

| File | Purpose |
| --- | --- |
| `mr-b2b-elementor.html` | **Copy-paste block for one Elementor HTML widget.** Markup + all CSS in `<style>` + all JS in `<script>`. Nothing external except the Vazirmatn font link. |
| `mr-b2b-elementor-template.json` | Elementor template export: a full-width, zero-padding section containing one HTML widget. |
| `../index.html`, `../assets/css/mr-b2b.css`, `../assets/js/mr-b2b.js` | Same component as separate source files. |

## Option A — Import the template

1. WordPress admin → **Templates → Saved Templates → Import Templates**.
2. Upload `mr-b2b-elementor-template.json`.
3. In Elementor: **Add Template** (folder icon) → **My Templates** → insert **MR Export – B2B Journey (RTL)**.
4. Replace the two CTA links (see below) and publish.

## Option B — HTML widget (manual)

1. Add a **Section** with one column.
2. Section → **Layout**: Content Width = `Full Width`; **Advanced → Padding = 0** on all sides.
3. Set the section's own background to the site's dark emerald (the component is transparent).
4. Drag an **HTML** widget into the column.
5. Paste the entire contents of `mr-b2b-elementor.html` into it and click **Update**.

> Elementor's editor canvas may not execute widget scripts until you click **Preview changes**.
> The published page is fully interactive.

Do **not** use the Text Editor widget — it strips `<style>` and `<script>`.

## What is inside

- **Cards** — real `<button>`s with `aria-expanded` / `aria-controls`. Clicking the active card
  again closes its journey; opening one closes the other.
- **Desktop serpentine** — four stage cards in a single row; stages 2 and 4 sit lower, and the
  gold route runs through curved SVG connectors in the gaps. The connector geometry is derived
  from two CSS variables (`--mr-gap`, `--mr-shift`), so it stays perfectly aligned at any width.
- **Mobile timeline** — below 900px the stages stack into a vertical rail with the same nodes,
  illustrations and animations.
- **3D illustrations** — inline SVG, one per stage: certificate, product boxes, gold
  verification badge, shipping container, globe with supplier points, cart with order slip,
  stamped document, delivery parcel. Motion is transform/opacity only (float, slow spin, stamp
  press, shine sweep), and it stops for `prefers-reduced-motion`.

## Customising

**CTA links** — replace the two `href="#supplier-signup"` / `href="#buyer-shop"` values.

**Stage copy** — each stage is one `<li class="mr-stage">`; edit `.mr-stage__title` and
`.mr-stage__text`. Keep four stages per journey (the serpentine alternates by `nth-child`).

**Colours** — change the tokens at the top of the `<style>` block:

```css
--mr-forest: #063b2e;   /* forest green  */
--mr-emerald: #0b4c3a;  /* deep emerald  */
--mr-gold: #c6a45b;     /* champagne gold*/
--mr-gold-light: #e6cf9c;
--mr-ivory: #f4f0e7;    /* warm white    */
```

**Fonts** — Vazirmatn loads from Google Fonts. Delete the three `<link>` lines to inherit the
theme's Persian font; the CSS already falls back to `Segoe UI, Tahoma, sans-serif`.

**Height / compactness** — `--mr-shift` controls how far the alternating stages drop and
`--mr-gap` the space between them; `--mr-node-y` moves the gold nodes up or down the cards.

**Reveal speed** — search for `grid-template-rows 0.75s`.

## Notes

- Multiple copies on one page are safe: each `.mr-export` initialises once (`data-mr-ready`).
- The section keeps the two selection cards visible while a journey is open.
- No background video, no image files, no external JS.
- `prefers-reduced-motion` collapses every animation and transition.
