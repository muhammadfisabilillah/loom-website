# Loom Website

Marketing site and documentation hub for [Loom](https://github.com/muhammadfisabilillah/loom-memory), an open-source context graph for coding agents.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Marketing homepage: hero, how it works, features, comparison, quickstart, CTA |
| `/introduction/` | What Loom is, what it is not, who it helps |
| `/quickstart/` | Install 0.4.4, `loom setup`, verify with `loom doctor`, optional `loom watch`, open the UI, connect an MCP client |
| `/reference/cli/` | Verified CLI commands and examples |
| `/guides/web-ui/` | Graph, search, selection summary, saved memories |
| `/guides/mcp/` | How coding agents connect and what they can do |
| `/guides/concepts/` | Context graph, nodes, relationships, project-local store, memory |
| `/reference/troubleshooting/` | Setup, PATH, store, and MCP issues |
| `/faq/` | When Loom is useful, limitations, language support |

Docs search is powered by Pagefind (built automatically during `npm run build`).

## Develop

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Build

```bash
npm run build
```

Static output goes to `dist/`. Preview the production build:

```bash
npm run preview
```

## Structure

```
src/
  assets/          Logo, favicon, hero UI mockup (all original SVG)
  components/      (reserved)
  content/docs/    Markdown documentation (Starlight content collection)
  layouts/         BaseLayout for marketing pages
  pages/           index.astro (homepage)
  scripts/         graph-canvas.js (animated hero background)
  styles/          global.css (marketing), custom.css (Starlight theme)
public/            favicon.svg
```

## Notes

- All claims about Loom follow the loom-memory repository (README, CHANGELOG, and the CLI in `loom/cli.py`) for version 0.4.4 (`loom-context-graph` on PyPI). Package install command: `pip install loom-context-graph`.
- Fonts: Space Grotesk and IBM Plex Mono via Fontsource (open source, bundled locally).
- Animations respect `prefers-reduced-motion`.
