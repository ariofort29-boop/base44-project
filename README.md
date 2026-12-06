# MR EXPORT — B2B Cooperation Journey

A compact, premium B2B section for the MR EXPORT trading platform: two equal selection
cards (تأمین‌کننده / خریدار). Selecting one reveals its own journey — a horizontal gold
**serpentine** on desktop and a vertical timeline on mobile — with a unique animated 3D
illustration on every stage, ending in a gold CTA.

- Persian, full RTL, **Vazirmatn** typography.
- Palette: forest `#063B2E`, emerald `#0B4C3A`, champagne gold `#C6A45B`, light gold `#E6CF9C`, warm white `#F4F0E7`.
- **Transparent section background** — it sits on your own section surface.
- No libraries, no build step, no images: all illustrations are inline SVG animated with CSS.
- Every selector is scoped inside `.mr-export`.

## Structure

```
index.html                                 Demo page (dark backdrop) rendering the section
assets/css/mr-b2b.css                      Section styles, scoped to .mr-export
assets/js/mr-b2b.js                        Card selection / toggle, reveal, 3D tilt
elementor/mr-b2b-elementor.html            Self-contained block for one Elementor HTML widget
elementor/mr-b2b-elementor-template.json   Elementor template export (full-width section)
elementor/README.md                        Install + customisation guide
```

## Behaviour

| Interaction | Result |
| --- | --- |
| Click **من تأمین‌کننده هستم** | Supplier journey opens, buyer journey closes |
| Click **من خریدار هستم** | Buyer journey opens, supplier journey closes |
| Click the active card again | Its journey closes and the card returns to rest |

Only one journey is ever visible. The cards stay visible and aligned above the route.

## Run locally

Any static server works: `python3 -m http.server 8000` in the repository root, then open
`http://localhost:8000/`.

## Elementor

See [`elementor/README.md`](elementor/README.md). Short version: import the JSON template, or
paste `elementor/mr-b2b-elementor.html` into a full-width section's **HTML** widget with
padding set to 0.
