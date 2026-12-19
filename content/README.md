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

## JSON sections: about, experience

`about.json` and `experience.json` use cards with a `paragraphs` array. A string containing both `<` and `>` is used as raw HTML; any other string becomes a paragraph. A nested array is a bulleted list. See `CLAUDE.md` for the card fields (`image`, `imageAlt`, `research_short`/`research_long`, `pdfUrl`, ...).
