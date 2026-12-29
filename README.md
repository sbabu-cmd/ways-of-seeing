# Ways of Seeing

[Open the live portfolio](https://sbabu-cmd.github.io/ways-of-seeing/)

I’m Sanmita Babu. This is a small interactive museum about perception, my projects and the places I like to explore.

[![Ways of Seeing homepage with an interactive kaleidoscope](outputs/preview.webp)](https://sbabu-cmd.github.io/ways-of-seeing/)

- **Kaleidoscope** — Move the pointer or drag to turn the mosaic.
- **Closure** — Select a circle to break the triangle illusion and reveal a project.
- **Proximity** — Scroll to move nineteen dots onto the map. Each entry pairs a suggested hike with a food stop and a song.

Use the arrow keys to switch exhibits. Tab to a control and press Enter or Space to use it. Escape closes a dialog or park note. The gallery follows the device’s reduced motion setting.

## Run locally

Open [outputs/index.html](outputs/index.html) in a browser. The site has no build step. The HTML loads [styles.css](outputs/styles.css) and [gallery.js](outputs/gallery.js). The latter draws the artwork, handles interactions and stores the park notes. The embedded state outlines come from [US Atlas](https://github.com/topojson/us-atlas).

## Test and publish

With Node.js 22 or newer and Google Chrome installed, run:

```sh
npm ci
./test.sh
```

Set `CHROME_BIN` to use a different Chromium executable. The browser tests cover navigation, keyboard controls, accessibility and map interactions at three viewport widths. GitHub Actions runs them on every push. Passing builds on `main` publish only `outputs/` to GitHub Pages.

## Park photography

Photos via the [National Park Service](https://www.nps.gov/). The gallery shows a monochrome crop of each image.

- [Mesquite Flat Sand Dunes](https://www.nps.gov/common/uploads/structured_data/65DDA8C1-A47E-F7C3-656E1533A0ECD4C0.jpg) — NPS
- [Rocks and Joshua Trees](https://www.nps.gov/common/uploads/structured_data/94563175-E49B-7FC9-C054DDB9EB3B4217.jpg) — NPS Photo / Samantha Laarman
- [Kings Canyon](https://www.nps.gov/common/uploads/structured_data/3C7A250B-1DD8-B71B-0BCF61A89A8B2970.jpg) — NPS/Rick Cain
- [High Peaks with Condors Above](https://www.nps.gov/common/uploads/structured_data/9CCA8ED3-ABB9-CB69-EF4B32F2ADACEC47.jpeg) — NPS Photo/ Katherine Fielding
- [Fish-eye view of Redwood canopy](https://www.nps.gov/common/uploads/structured_data/CD69DD56-E050-4F4E-DDF622317D38250E.jpg) — NPS Photo / Steve Olson
- [Giant Sequoia in Winter](https://www.nps.gov/common/uploads/structured_data/3C7A301B-1DD8-B71B-0B8311F9B0AC4F69.jpg) — NPS
- [Half Dome](https://www.nps.gov/common/uploads/structured_data/3C84CF74-1DD8-B71B-0B9C7FF83F7C68EB.jpg) — NPS / Cindy Jacoby
- [Grinnell Glacier from Lower Grinnell Ridge in 2016](https://www.nps.gov/common/uploads/structured_data/52AA1BF2-F8F7-F07B-0B0DA9EBED705589.jpg) — NPS
- [Grand Prismatic Spring](https://www.nps.gov/common/uploads/structured_data/3C7D5920-1DD8-B71B-0B83F012ED802CEA.jpg) — NPS/Jim Peaco
- [Moulton Barn](https://www.nps.gov/common/uploads/structured_data/30DE9836-DB10-F135-17C721D9E0FCAF9D.jpg) — NPS Photo/Adams
- [Wheeler cirque](https://www.nps.gov/common/uploads/structured_data/FD29737E-9549-8EF4-90C1076486DE559A.jpeg) — NPS Photo
- [Double O Arch](https://www.nps.gov/common/uploads/structured_data/3C79931C-1DD8-B71B-0BF201E3DB540D04.jpg) — NPS Photo
- [Bryce Amphitheater from Inspiration Point](https://www.nps.gov/common/uploads/structured_data/61F08520-E14F-18F2-BF5F3D89482631BD.jpg) — NPS Photo / Peter Densmore
- [Mesa Arch](https://www.nps.gov/common/uploads/structured_data/3C7A525D-1DD8-B71B-0B8E59D2EB39F6D0.jpg) — NPS/Neal Herbert
- [The Watchman](https://www.nps.gov/common/uploads/structured_data/68BFC1AC-BF96-629F-89D261D78F181C64.jpg) — NPS Photo / Shane Carte
- [Mount Rainier at sunset](https://www.nps.gov/common/uploads/structured_data/3C7C68E6-1DD8-B71B-0B42E9A3C7ECA52D.jpg) — NPS Photo / Emily Brouwer
- [Jagged Mountain Peaks](https://www.nps.gov/common/uploads/structured_data/3C7A5FF6-1DD8-B71B-0BAAFB88D0A3DC08.jpg) — NPS Photo/T. Baldwin
- [Hurricane Ridge](https://www.nps.gov/common/uploads/structured_data/3C7B1F36-1DD8-B71B-0B367264CE3B4EE8.jpg) — NPS Photo/Dave Turner
- [Fall Colors Near Newfound Gap](https://www.nps.gov/common/uploads/structured_data/3C80F1CC-1DD8-B71B-0B784AC1BCA74166.jpg) — NPS Photo
