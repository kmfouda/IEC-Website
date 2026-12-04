# Energy Concepts website

Source files for the Integrated Energy Concepts Engineering, P.C. website redesign and the CHP Savings Calculator.

## What's here

- `design/` holds the website pages exported from the Claude Design canvas ("Energy Concepts Website Redesign").
  - **Direction A** (the chosen direction): `Main.dc.html` (home) and the `A-*.dc.html` inside pages, with the shared `HeaderA.dc.html` and `FooterA.dc.html`.
  - **Direction B** (alternative): `Light.dc.html` and the un-prefixed inside pages, with `Header.dc.html` and `Footer.dc.html`.
  - `Plato5XDiagram.dc.html` is the data-center diagram component, shared by both directions.
  - `canvas.json` is the canvas layout index.
  - `assets/` holds the logos and photos. Image references in the pages point here.
  - These `.dc.html` files are Claude Design component pages. They use `<dc-import>`, `<sc-for>` and `{{ }}` template holes, so they need the Design runtime to render and are not plain static HTML yet.
- `chp-calculator/index.html` is the CHP Savings Calculator, a single self-contained page (fonts and logo embedded). Open it directly in a browser.

## Live versions

- Design canvas: https://claude.ai/artifact/F3fLen9LpyRSwMPmEJsbCo
- CHP Savings Calculator: https://claude.ai/artifact/N8LaQrpbFFv6dqrUTmo6hw

## Shareable site

`site/` is a standalone copy of the Direction A website plus the calculator. Each page has its images built in and opens directly in a browser, and the pages link to each other. Start with `site/index.html`.
