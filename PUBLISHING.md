# Publishing Flameback Labs research

Run commands from the `site` directory. On a fresh checkout run `bun install --frozen-lockfile`.

## Start a draft

Create `src/content/research/your-title.md` for a written note, or use `.mdx` to include components. Use a unique lowercase filename with hyphens. It sets the permanent URL, for example `/research/your-title/`.

```markdown
---
title: "Your title"
description: "A one-sentence summary for the index, RSS and social previews."
date: 2026-12-31
category: Engineering
tags: [Inference, Evaluation]
draft: true
---

Open with the question and why it matters.

## Method

Describe the setup, assumptions and limits.

## What we learned

Distinguish measurements from hypotheses. Link to sources and supporting materials.
```

The default byline is **Flameback Labs Research**. Leave out the optional `author` field to use it. Before sharing, check filenames, screenshots, embedded links, PDF metadata and commit attribution for personal details.

### Preview locally

Run `bun run drafts` and open `/research/` at the local address printed in the terminal. The draft list and unpublished articles are labelled. Normal development and production builds exclude unpublished articles. The homepage, RSS and sitemap always use the public list.

Draft status controls site output. Anyone with access to the source repository can still read committed drafts. This site repository is public. Keep private material out of source control and out of `public/`, which is copied directly to the site.

### Write and illustrate

The article template includes a downloadable BibTeX citation, links to each section, copy buttons for code blocks and print styles. To record corrections, add a list of changes to the header.

```yaml
revisions:
  - date: 2026-12-31
    note: "Clarified which costs the example includes."
```

- The template adds the title, date, estimated reading time and byline. Two or more `##` headings generate a section menu.
- Use standard Markdown tables, fenced code blocks with a language name, and footnotes such as `[^1]` with a matching `[^1]: Source` at the end.
- Prices use ordinary dollar signs. Wrap inline math in `$$x^2$$`. For a displayed equation put `$$` on its own line above and below the formula.
- Use `BarChart` from `../../components/BarChart.astro` in MDX for nonnegative values. MDX also supports inline SVG diagrams. Include a caption and a text explanation for each figure.
- To offer a paper, create `src/papers/` if needed, save the PDF as `src/papers/your-title.pdf` and set `paper: true` in the header. The basename must match the article ID. The PDF is served alongside the article at `/research/your-title/paper.pdf`.

### Release

1. Check the byline and date. Review the article on desktop and mobile.
2. Set `draft: false` when ready. A missing flag keeps the entry in draft. A future date withholds it until the first build on or after that date in UTC. There is no scheduled rebuild.
3. Run `bun run astro check`, `bun run build` and `bun run preview`. Check the generated article and `/rss.xml`.
4. Deploy through the existing site workflow when ready. In the site repository, a push to `main` triggers GitHub Pages.

The first publication appears on the research index, in RSS and in the sitemap. Once two articles are public, the homepage shows the newest three at most. The social preview uses each article’s own title and description with a generated, article-specific `cover.png`.
