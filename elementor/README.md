# MR Export — B2B Journey Section (Elementor)

Self-contained section: two 3D selection cards (Supplier / Buyer), each revealing its
own vertical gold path directly beneath itself, ending in a premium CTA.

Everything is scoped inside `.mr-export` — no global styles, no external libraries.

## Files

| File | Purpose |
| --- | --- |
| `mr-b2b-elementor.html` | **Copy-paste block for one Elementor HTML widget.** Contains the markup, all CSS in `<style>` and all JS in `<script>`. |
| `mr-b2b-elementor-template.json` | Elementor template export (a full-width section + HTML widget). Import it and you get the section ready to edit. |
| `../index.html` + `../assets/css/mr-b2b.css` + `../assets/js/mr-b2b.js` | The same design as separate source files (for the theme, a staging page, or for the ChatGPT optimisation pass). |

## Option A — Import the template (fastest)

1. WordPress admin → **Templates → Saved Templates → Import Templates**.
2. Upload `mr-b2b-elementor-template.json`.
3. Open the page you want in Elementor → **Add Template** (folder icon) → **My Templates** → insert **MR Export – B2B Journey**.
4. Edit the CTA links (see *Customising* below) and publish.

The template imports as a full-width section with zero padding and a single HTML widget,
so the section keeps its full-bleed dark background.

## Option B — HTML widget (manual, 4 steps)

1. In Elementor, add a **Section** → **Structure**: 1 column.
2. Section settings → **Layout**: Content Width = `Full Width`, and set **Padding to 0** on all sides (Advanced → Padding). This preserves the full-bleed background.
3. Drag the **HTML** widget into the column.
4. Open `mr-b2b-elementor.html`, copy **everything**, paste it into the widget's HTML field, then **Update**.

> The HTML widget renders the block as-is: `<style>`, markup and `<script>` all work on the
> published page. In the editor canvas Elementor may not execute the script until you click
> **Preview changes** — that is normal, the live page is interactive.

## Option C — Theme / child-theme enqueue (optional)

If you prefer to keep the code out of the database, copy `assets/css/mr-b2b.css` and
`assets/js/mr-b2b.js` into your child theme and enqueue them on the page where the section
lives, then paste only the markup (between `<!-- SECTION START -->` and `<!-- SECTION END -->`
in `index.html`) into the HTML widget.

```php
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('mr-b2b', get_stylesheet_directory_uri() . '/assets/css/mr-b2b.css', [], '1.0');
    wp_enqueue_script('mr-b2b', get_stylesheet_directory_uri() . '/assets/js/mr-b2b.js', [], '1.0', true);
});
```

## How it works

- **Only one path at a time.** Each card is a `<button>` with `aria-expanded` + `aria-controls`;
   the click handler adds `.is-open` to its own path and removes it from the other one.
  Nothing is visible until a card is clicked.
2. **Paths stay centred under their card.** Each path lives inside the same column as its
   card, so it is mathematically centred under that card at every breakpoint (verified: card
   centre and path centre match exactly on desktop and mobile).
3. **Reveal animation** — the path expands with a `grid-template-rows: 0fr → 1fr` transition
   (`cubic-bezier(.16,1,.3,1)`, 0.9s), the gold filament draws itself, the four stages fade up
   in sequence, and a light beam travels down the line.
3. **3D cards** — a pointer-tracked tilt (`rotateX` / `rotateY`, max ~7°) plus a moving sheen.
   Disabled on touch devices and when the visitor prefers reduced motion.
5. **Accessibility** — the cards are real `<button>`s with `aria-expanded` / `aria-controls`;
   the closed path is `visibility: hidden` + `aria-hidden="true"` so its links are not
   focusable; every control has a 3px gold `:focus-visible` outline.

## Customising

**CTA links** — in the pasted block, replace the two `href` values:

```html
<a class="mr-cta" href="#supplier-signup">…</a>
<a class="mr-cta" href="#buyer-shop">…</a>
```

Use any URL, or an Elementor anchor/ID on the same page.

**Stage copy** — each stage is one `<li class="mr-stage">` with a `.mr-stage__node` number,
a `.mr-stage__title` and a `.mr-stage__text`. Duplicate an `<li>` (bump `--mr-i` and the
number) or delete one; the filament, spacing and reveal animation adapt automatically.

**Colours** — all brand values are CSS custom properties on the `.mr-export` block at the top
of the stylesheet. Change them there and the whole section follows:

```css
.mr-export {
  --mr-emerald: #063b2e;   /* primary dark emerald  */
  --mr-forest: #031f19;    /* deep forest green     */
  --mr-gold: #c6a45b;      /* luxury gold           */
  --mr-gold-deep: #a88b4a; /* secondary gold        */
  --mr-ivory: #f4f0e7;     /* warm off-white text   */
}
```

**Fonts** — Playfair Display (headings) and Inter (labels) load from Google Fonts inside the
snippet. Delete the three `<link>` lines to fall back to the theme's fonts (the CSS already
has a serif/sans-serif stack behind them).

**Speed of the reveal** — search the `<style>` block for `grid-template-rows 0.9s` and change
the duration.

## Notes & troubleshooting

- **Only one path at a time** — the script toggles `.is-open` on the selected path and removes
  it from the other, so a path can never stay open behind the newly selected card.
- **Multiple sections on one page** — each `.mr-export` instance is initialised once
  (`data-mr-ready`), so duplicating the widget is safe.
- **Nothing appears interactive in the editor** — use *Preview changes*; the editor canvas
  sandboxes widget scripts in some Elementor versions.
- **Do not wrap the snippet in the Text Editor widget** — it strips `<style>`/`<script>`.
  Use the HTML widget.
- **Do not add Elementor padding to the section** — the section paints its own background and
  padding; extra padding breaks the full-bleed look.
- **Reduced motion** — animations collapse to near-zero for visitors with that OS setting.
