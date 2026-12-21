# Content

## Markdown sections: research, projects, journal

Each entry is one markdown file in `content/<section>/`, and `content/<section>/index.json` lists the entries in display order (a static site can't list a folder):

```json
{
  "interests": { "Scalable Graph Algorithms": { "emoji": "⚡", "color": "#f9a8d4" } },
  "entries": ["mach2", "knight", "cm-plus-plus"]
}
```

`interests` (the tag table) is only used by research. The file name (without `.md`) is the entry's URL slug: `#research/knight` is `content/research/knight.md`.

### Adding an entry

1. Create `content/<section>/<slug>.md`.
2. Add `<slug>` to `entries` in `content/<section>/index.json`.

### Entry format

```markdown
---
title: My Paper Title
venue:
  - Journal Name (2025)
image: assets/figure.png
imageAlt: Figure description
interests: [Scalable Graph Algorithms]
---
**Vikram Ramavarapu**, [Coauthor](https://example.com)

Body text in markdown. Math works: $x^2$ and $$E = mc^2$$.
```

Frontmatter fields:

- `title`: the entry title (required).
- `date`: journal only. Shown in the byline, e.g. `10/26/2025`.
- `venue`: research only. One line per venue, shown under the title on the list tile.
- `image`, `imageAlt`: thumbnail and detail image. `image` can be a video (`.mp4`, `.webm`, ...). Add `?v=N` to the path when you replace an image in place.
- `interests`: tag names, as `[A, B]`.

Body: ordinary markdown. `$...$` and `$$...$$` are rendered with KaTeX, fenced code blocks become code boxes, and raw HTML works (for example `<a class="btn btn-primary" href="...">Paper</a>`).

A larger piece of HTML (a figure, a diagram, a widget) can live in its own file and be included on a line of its own:

```markdown
<!-- include: figures/prh-flowchart.html -->
```

The path is relative to the section folder (this one is `content/journal/figures/prh-flowchart.html`). An `.html` file is inserted as-is: markdown and `$` math don't apply inside it, and it can contain blank lines. An `.md` file is rendered as markdown. Included files can include other files the same way, with paths still relative to the section folder, so a widget's HTML can pull its text from markdown files. If a file can't be loaded, nothing is shown and the console gets a warning.

For example, the cards of the reality spectrum in the PRH journal post are `content/journal/figures/reality-spectrum/<view>.md` (plain markdown, no frontmatter), included from `figures/reality-spectrum.html`. Edit those to change a card's text; the tab names, regions, map countries and spectrum positions live in the HTML.

## JSON sections: about, experience

`about.json` and `experience.json` use cards with a `paragraphs` array. A string containing both `<` and `>` is used as raw HTML; any other string becomes a paragraph. A nested array is a bulleted list. See `CLAUDE.md` for the card fields (`image`, `imageAlt`, `research_short`/`research_long`, `pdfUrl`, ...).
