# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal academic website served by GitHub Pages at `vikramramavarapu.org` (see `CNAME`). It is plain static HTML/CSS/JS: there is no build step, package manager, linter, or test suite. The libraries the first paint and the content depend on (KaTeX's script, MDB UI Kit CSS, marked) are served from `vendor/`, with the version in the file name, because waiting on a CDN connection delayed the whole page. three.js and cannon-es (background only, through the import map) and KaTeX's stylesheet and fonts come from a CDN.

## Running locally

Content is loaded with `fetch()`, so opening `index.html` via `file://` won't work. Serve the repo root instead:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Deploying means pushing to `main`.

## Files

- `index.html`: the page shell. It holds the nav links (one element `id` per section), the mobile dot nav, the title `<h1 id="title">`, the settings panel, the footer icons (inline Font Awesome SVGs), and the empty `.card-container-home` that all content is rendered into. It also has an early inline script that applies bright mode before first paint, the import map, and an inline script that swaps the title text on hover over nav and footer icons (it calls `window.getCurrentDefaultTitle`).
- `js/`: ES modules, no bundler. `index.html` loads `js/main.js` and `js/background.js`.
  - `main.js`: entry point. Starts the settings panel, starts loading all sections at once, and starts navigation without waiting for them.
  - `state.js`: state shared across modules (`state.contentData`, `state.currentSection`), plus the `reducedMotion` and `phoneLayout` media queries. Modules can't reassign each other's variables, so shared mutable state goes on `state`.
  - `content.js`: loading content (`loadContent(section)` starts a section's load once and returns its promise; `loadAllContent` starts them all: `content/<section>.json` for `about`/`experience`, `loadMarkdownSection` for `research`/`projects`/`journal`) and turning JSON paragraphs into HTML (`paragraphsToHTML`, KaTeX, the research-interests tab widget).
  - `markdown.js`: `parseFrontmatter` and `markdownToHTML` for the markdown sections (marked from the import map, KaTeX math stashed as placeholders around it, regex post-processing to add the site's `card-text`/list/code styling).
  - `pdf.js`: the résumé page's PDF viewer. `renderPDFViewer` writes an empty holder and `showPDF` draws every page into it with PDF.js (legacy build, imported from a CDN the first time it's needed), plus clickable areas for the PDF's links, redrawing when the width changes. It replaces the browser's own viewer, which shows a sidebar on desktop and doesn't work on phones.
  - `render.js`: pure HTML for cards (`renderCard`), entry lists and detail views, and interest tags; `LIST_SECTIONS` configures the list sections.
  - `router.js`: `loadSection`, `loadEntryList`/`loadEntryDetail`, hash routing, and navigation by nav links, dots, arrow keys, side arrows and swipes (`initNavigation`).
  - `title.js`: each section's default title (`getCurrentDefaultTitle`) and the arrow-key hint shown on desktop at startup.
  - `settings.js`: the settings panel and its mode switches.
  - `background.js`: the animated WebGL background (independent of the other modules).
- `css/`: linked from `index.html` in cascade order, so later files win ties. `mobile.css` (the main phone overrides) is first on purpose; feature files keep their own phone rules, sometimes with extra specificity to beat the later desktop rules. Then `layout.css` (page, title, nav, footer, side arrows), `cards.css`, `content.css` (entry lists, detail views, tags, tabs), `themes.css` (dark/bright cards) and `settings.css`.
- `content/`: the site's text (see below): `about.json` and `experience.json`, plus a folder of markdown files each for `research`, `projects` and `journal`. `assets/`: images and the CV PDF.

## Architecture

- On load, all content (`content/<section>.json`, or for the markdown sections `content/<section>/index.json` plus its `.md` files) is fetched into `state.contentData`, all sections in parallel, and one section at a time is rendered into `.card-container-home`. A section shows as soon as its own content is ready (`showWhenLoaded` in `router.js`); navigating to one that is still loading leaves the column empty until it arrives. Section ids are `about`, `research`, `projects` (labelled "software"), `experience` (labelled "resume"), and `journal`. They appear in `sectionOrder` and `initNavigation` (`router.js`), `loadAllContent` (`content.js`), `sectionTitles`/`sectionTitlesMobile` (`title.js`), and the `index.html` nav and dots. Adding or renaming a section means updating all of those places. `projects` is currently switched off: its nav link, dot and hover handlers are commented out in `index.html`, and it's left out of `sectionOrder`.
- Entrance: an inline script in `index.html` puts `loading` on `<html>`, which pauses the logo in the center of the page and keeps the title and content hidden (`css/layout.css`). `startEntrance` in `router.js` removes it when the first section is shown, so the logo moves to the corner as the content fades in; a 5-second timeout in `index.html` removes it if loading stalls. Phones keep their own logo animation (`css/mobile.css`).
- Each section has its own rendering mode:
  - `about`: stacked cards with an image on the left (`renderCard(..., true)`). A card with `research_short` and `research_long` gets a Short/Long tab widget in place of its `"[[research-tabs]]"` paragraph (`buildCardBody` in `content.js`). Blank `""` paragraphs are ordinary spacers. `research_short` and `research_long` can each be a string or a list of strings (one per paragraph).
  - `research`, `projects` and `journal` (configured in `LIST_SECTIONS`): a list of translucent tiles; clicking one opens a detail view with a back button. A tile's title is the card's `header`, or else its first paragraph with tags stripped. The lines underneath come from the section's `meta` function: for research, every venue (the italic line right after each author line containing "Ramavarapu"); for journal, the bold first paragraph (byline and date); nothing for projects. Research detail views use `renderStackedDetailCard`: a centered monospace title with its tags under it, the image large and centered, then the body (minus the first paragraph, which is the title). Other detail views render the full card with `renderCard`. Entries are addressed by `#<section>/<index>`, for example `#research/knight`, where `index` is the card's slug field (falling back to its array position).
  - `experience` (labelled "resume" in the nav): switches between the documents in `experience.json`, each with an `index` (its URL slug), a `header` (its switch label) and a `pdfUrl`; the first is the default. `renderDocumentPage` (`render.js`) draws the switch, "Open in new tab" and "Download" buttons above the viewer (`pdf.js`, on phones too), and `loadDocument` (`router.js`) handles `#experience/resume` and `#experience/cv`. The files are always `assets/Vikram_Ramavarapu_Resume.pdf` and `assets/Vikram_Ramavarapu_CV.pdf`: overwrite them to update. The public copies must not include a phone number (it was scrubbed from git history). A local `.git/hooks/pre-commit` blocks commits whose staged PDFs or text files contain it. It isn't versioned (the number can't be in the repo), so it's missing in fresh clones; bypass once with `--no-verify`.
- Background (`js/background.js`): a three.js scene of wireframe convex polyhedra, simulated as rigid bodies by cannon-es. The pointer acts as a kinematic sphere that pushes them, and nearby bodies are joined by links. The default scene, `fall`, drops the shapes onto a grid floor, and each section is viewed from its own camera angle (`SECTION_VIEWS`): `router.js` dispatches a `sectionchange` event on `window` (`announceSection`), and the camera eases to that section's view. `?scene=drift` switches to zero gravity, with invisible walls that match the viewport.
- Bright mode: on by default. Its setting comes from the URL parameter first (`?theme=bright|dark`), then the visitor's saved choice in `localStorage` (`brightMode`), then the default. The parameter is only kept in the URL while the mode differs from its default, so the default link stays clean (hash navigation preserves the query string). The default lives in two places that must agree: the early inline script in `index.html` and the `modeSwitch` call in `js/settings.js`.
- Settings hint: on every load, a lavender speech bubble (`#6D5C89`, a darker shade of the shapes' color, with white text) over the gear ("click me to switch appearance modes", `showSettingsHint` in `settings.js`, styled in `css/settings.css`) pops in after about a second, stays a few seconds, and is dismissed early when the gear is clicked. Its tail is aligned to the gear through the `--tail` and `--tail-inset` custom properties.
- Theme: in dark mode (bright mode off), cards are dark and translucent (`css/themes.css`, scoped to `html:not(.bright-mode)`). The gear button in the footer dock opens the settings panel, whose "Bright mode" switch toggles `.bright-mode` on `<html>`, which gives white cards and white list tiles.
- Routing is hash-based (`#section` or `#section/<slug>`) and uses `history.replaceState` plus a `hashchange` listener. Arrow keys, swipes, and the side arrows cycle through `sectionOrder`.

## Content

`content/README.md` documents the formats.

### Markdown sections (`content/research/`, `content/projects/`, `content/journal/`)

One `<slug>.md` per entry, with simple frontmatter (`title`, `date` for journal, `venue` as a list for research, `image`, `imageAlt`, `interests: [A, B]`) and a markdown body. `content/<section>/index.json` lists the entry slugs in display order under `entries` (a static site can't list a folder), so adding an entry means writing the `.md` file and adding its slug there. Missing files are skipped with a console warning. The slug is the URL (`#research/knight`). Journal bylines are built from `date` and `JOURNAL_AUTHOR` in `render.js`. Body rules (`markdownToHTML`): `$...$`/`$$...$$` render with KaTeX, fenced code becomes a code box, raw HTML (such as `<a class="btn btn-primary">` buttons) passes through, and a blank line is just a paragraph break (no spacer paragraphs). A line `<!-- include: figures/x.html -->` inserts a file from the section folder: `.html` as-is, `.md` rendered as markdown. Included files can include others (paths stay relative to the section folder). `loadIncludes` fetches them all, recursively, in `loadMarkdownSection`; `markdownToHTML` sets each include aside like math, so markdown and the styling regexes never touch the inserted HTML. The journal's PRH flowchart (`content/journal/figures/prh-flowchart.html`, styled by `.prh-flow` in `css/content.css`) is one. So is the same post's spectrum of views on reality (`content/journal/figures/reality-spectrum.html`, styled by `.rs`): a map of Europe and Asia, the spectrum and folder tabs, linked through hidden radio buttons and CSS `:has()` rules with no JavaScript. Each card's text is its own markdown file in `content/journal/figures/reality-spectrum/`. The map is static SVG drawn from Natural Earth outlines (world-atlas, 1:110m, equirectangular, 5.06 units per degree from 25°W to 155°E) and shown zoomed in a smaller window; the per-view rules at the end of the `.rs` block pick each view's country, point and page, and the transform that pans the map to center the country.

### JSON sections (`about.json`, `experience.json`), via `paragraphsToHTML`
- A string containing both `<` and `>` is inserted as raw HTML. Any other string is wrapped in `<p class="card-text">`.
- A nested array becomes a bulleted list.
- A run of strings delimited by `"```"` entries becomes a `<pre><code>` block.
- `$...$` and `$$...$$` are rendered with KaTeX.
- The card-level image fields are `image` (a string, or an array for a gallery), `imageAlt`, `imageWidth`/`imageHeight`, and `imageScale` (a percentage, which takes precedence).
- `image` can also be a video (`.mp4`, `.webm`, `.mov`, `.m4v`; `isVideo`/`mediaTag` in `render.js`). Videos render as `<video>` that autoplays muted, looped and inline, like an animated image; with reduced motion they don't autoplay and show controls instead. Browsers pause muted autoplay video while it's off-screen. Keep videos small: GitHub rejects files over 100 MB, so re-encode screen recordings first, e.g. `ffmpeg -i in.mov -vf "scale=1600:-2,fps=30" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an out.mp4` (H.264 MP4 plays in every browser; `.mov` doesn't play in Firefox).
- `interests` on an entry is a list of tag names. A section's `index.json` can define them in a top-level `interests` table (name to `emoji` and `color`, as in `content/research/index.json`). Tags then show as colored chips on the list tiles and detail cards, and a filter bar above the list lets visitors show one interest at a time (`renderInterestChips`, `renderInterestFilter`, `applyInterestFilter` in `render.js`). The filter bar is currently switched off: its rendering in `renderEntryList` and its click handling in `loadEntryList` are commented out, to be restored once there are enough papers to need it. A tag missing from the table still shows, in gray, with no emoji.

## Cache busting

- CSS: each `<link>` in `index.html` has its own `?v=N`. Bump it on the file you change.
- JS: `js/main.js` and `js/background.js` are versioned on their `<script>` tags; the other modules are versioned in the import map (`"./js/router.js": "./js/router.js?v=N"`). Modules import each other with plain relative paths, and the import map adds the version, so bump the module's entry there when you change it.
- JSON is fetched with `cache: 'no-store'`.
- Images aren't cache-busted automatically. When you replace an image in `assets/` without renaming it, add or bump a `?v=N` on its path in the content JSON (for example `assets/reccs.jpeg?v=2`); otherwise browsers keep showing the cached copy.
