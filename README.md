# Ways of Seeing

[Open the live portfolio](https://sbabu-cmd.github.io/ways-of-seeing/)

I’m Sanmita Babu. This is a small interactive museum about perception, my projects and the places I like to explore.

[![Ways of Seeing homepage with an interactive kaleidoscope](outputs/preview.webp)](https://sbabu-cmd.github.io/ways-of-seeing/)

- **Kaleidoscope** — Move the pointer or drag to turn the mosaic.
- **Closure** — Select a circle to break the triangle illusion and reveal a project.
- **Proximity** — Scroll to move thirty dots onto the map. The hikes, food stops and songs are sample pairings.

Use the arrow keys to switch exhibits. Tab to a control and press Enter or Space to use it. Escape closes a dialog or park note. The gallery follows the device’s reduced motion setting.

## Run locally

Open [outputs/index.html](outputs/index.html) in a browser. The site has no build step. The HTML loads [styles.css](outputs/styles.css) and [gallery.js](outputs/gallery.js). The latter draws the artwork, handles interactions and stores the sample trips. The embedded state outlines come from [US Atlas](https://github.com/topojson/us-atlas).

## Test and publish

With Node.js 22 or newer and Google Chrome installed, run:

```sh
npm ci
./test.sh
```

Set `CHROME_BIN` to use a different Chromium executable. The browser tests cover navigation, keyboard controls, accessibility and map interactions at three viewport widths. GitHub Actions runs them on every push. Passing builds on `main` publish only `outputs/` to GitHub Pages.
