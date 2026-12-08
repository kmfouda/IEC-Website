# Energy Concepts website

Source files for the Integrated Energy Concepts Engineering, P.C. website redesign and the CHP Savings Calculator.

## What's here

- `design/` holds the website pages exported from the Claude Design canvas ("Energy Concepts Website Redesign").
  - **Direction A** (the chosen direction): `Main.dc.html` (home) and the `A-*.dc.html` inside pages, with the shared `HeaderA.dc.html` and `FooterA.dc.html`.
  - **Direction B** (alternative, "drafting table" theme: paper, ink and safety orange; Space Grotesk, IBM Plex Sans and IBM Plex Mono): `Light.dc.html` and the un-prefixed inside pages, with `Header.dc.html` and `Footer.dc.html`.
  - `Plato5XDiagram.dc.html` is the data-center diagram component, shared by both directions.
  - `canvas.json` is the canvas layout index.
  - `assets/` holds the logos and photos. Image references in the pages point here.
  - These `.dc.html` files are Claude Design component pages. They use `<dc-import>`, `<sc-for>` and `{{ }}` template holes, so they need the Design runtime to render and are not plain static HTML yet.
- `design/assets/Plato5X-System-Deck.pdf` is the Plato5X deck that the Data Centers page's "Plato5X deck" button opens.
- `chp-calculator/index.html` is the CHP Savings Calculator, a single self-contained page (fonts and logo embedded). Open it directly in a browser.

## Live versions

- Design canvas: https://claude.ai/artifact/F3fLen9LpyRSwMPmEJsbCo
- CHP Savings Calculator: https://claude.ai/artifact/N8LaQrpbFFv6dqrUTmo6hw

## Direction C

Direction C (`C-*.dc.html`, `HeaderC.dc.html`, `FooterC.dc.html`) uses Direction B's drafting-table layout with Direction A's brand blues.

## Direction D

Direction D ("Arc", inspired by solenis.com) is `public/direction-d.html`: a navy hero panel over project photos, the logo's elliptical swoosh as a recurring arc, pillar cards, wave-cut case-study cards and market tabs. Inter Tight headings with Source Serif 4 body text, in the brand blues with small teal and amber accents. It reuses the same calculator, microgrid simulator, photos and Plato5X deck as the other directions. The new photo `assets/d3542c25d65e23f982f535d855d240c1.jpg` (The Aurum, Harlem) was copied from `design/assets/` for the hero.

All four directions also share: a 5-step Plato5X closed loop (step 5, "Eliminate noise"), the reworked microgrid simulator (season and time across the top with a ×2 speed button, building choice stacked above the energy list), and a Plato5X "As featured in" logo strip on the Home and Data Centers pages (logos in `public/assets/feat-*.png`). Direction D also adds BRP residential projects, a NYISO source box on Microgrids, and a client-stories video tile.

## Netlify test site

`public/` is the ready-to-host version of the site, and `netlify.toml` tells Netlify to publish it as-is (no build step). `public/index.html` is a landing page that links to `direction-a.html`, `direction-b.html`, `direction-c.html` and `direction-d.html`. Images and the Plato5X deck load from `public/assets/`. The test site is marked `noindex` so search engines skip it.

## Shareable previews

`previews/` holds the latest one-file versions of both directions (Direction A and Direction B). Each file has all pages, images, the calculator and the Plato5X deck built in, and works on phones. These are the files to send to coworkers.

## Shareable site (older)

`site/` is an earlier standalone copy of the Direction A website plus the calculator. It predates the latest changes; use `previews/` for the current version. Each page has its images built in and opens directly in a browser, and the pages link to each other. Start with `site/index.html`.
