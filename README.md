# MR Export — B2B Journey Section

A premium, dependency-free interactive section for the MR Export website: two 3D selection
cards (**I Am a Supplier** / **I Am a Buyer**), each revealing its own vertical gold journey
path directly beneath itself, ending in a gold CTA.

- Palette: deep emerald `#063B2E` / `#031F19`, luxury gold `#C6A45B` / `#A88B4A`, warm off-white `#F4F0E7`.
- All CSS is scoped inside `.mr-export` — nothing global is touched.
- No libraries, no build step. Plain HTML, CSS and vanilla JS.

## Structure

```
index.html                      Demo page that renders the section (open it directly)
assets/css/mr-b2b.css           Section styles (scoped to .mr-export)
assets/js/mr-b2b.js             Interactions: card selection, path reveal, 3D tilt
elementor/mr-b2b-elementor.html Self-contained copy-paste block for an Elementor HTML widget
elementor/mr-b2b-elementor-template.json  Elementor template export
elementor/README.md             How to install it in WordPress/Elementor + customisation
```

## Run locally

Any static server works, e.g. `python3 -m http.server 8000` in the repository root, then open
`http://localhost:8000/`.

## Elementor

See [`elementor/README.md`](elementor/README.md). Short version: import the JSON template, or
paste `elementor/mr-b2b-elementor.html` into a full-width section's **HTML** widget.
