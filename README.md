# NCDN Ireland website

Website for **NCDN Ireland**: the work towards a National Cancer Data Node
for Ireland, hosted by [ELIXIR Ireland](https://elixir-ireland.ie/) with the
EU [CANDLE](https://candle-project.eu/) project.

**Live:** https://elixir-ie.github.io/candle-website/

National Cancer Data Nodes are proposed in the European Commission's
[eCancer Working Group recommendations](https://doi.org/10.2777/8011798)
(2026), which list the ELIXIR-IE node as the favoured organisation for
Ireland. This site brings Ireland's cancer data community together around
that recommendation.

## Pages

| Page | Content | Data |
| --- | --- | --- |
| Home | Hero, key numbers, the five NCDN functions, why ELIXIR Ireland, landscape, get involved, next event and latest news | all |
| What is an NCDN? | UNCAN.eu and the EHDS, the five functions in full, the four ways to set up a node | `functions.yaml` |
| Ireland | Strengths and the organisations a node would build on | `ecosystem.yaml` |
| ELIXIR Ireland | The host: who we are, the team, member institutes, how ELIXIR Ireland and this site are run, in ELIXIR Ireland's colours | |
| CANDLE | The EU project and Ireland's part in it, in CANDLE's own colours | |
| Get involved | Ways to contribute, for the ELIXIR Ireland cancer community | `functions.yaml` |
| Resources | Featured report, then a filterable, searchable library: reports, CANDLE Ireland outputs, standards, tools, training | `resources.yaml` |
| News | Picture cards, newest first, nine a page (`/news/page/2/` on); items with a `body` get their own page | `news.yaml` |
| Events | Upcoming cancer data events in Ireland, then past events nine a page (`/events/past/2/` on), as picture cards | `events.yaml` |

## Run it locally

Needs Docker only:

```bash
docker compose up --build
```

Open http://localhost:4321/. Edits to `src/` and `public/` reload live.

With Node 22.12 or later instead: `npm ci && npm run dev`.

## Update content

Edit the YAML files in `src/data/`; each starts with a comment describing
its fields. Step-by-step recipes (usable by people and coding agents) are in
`.claude/skills/`:

- `add-news-or-event`, `add-ecosystem-entry`, `add-resource`
- `verify-site`: build, link checks and visual checks before pushing

Rules for content and code are in [AGENTS.md](AGENTS.md). In short: base
claims about Ireland's node on the eCancer recommendation, only link to pages
you have checked, and never commit draft documents (PDFs, slides and Word files are
blocked by `.gitignore`).

## Build and deploy

- `npm run build` builds to `dist/` and then checks every internal link.
- `npm run check` runs the Astro type check.
- Pushing to `main` deploys to GitHub Pages
  (`.github/workflows/deploy.yml`). Pull requests are built and checked by
  `.github/workflows/check.yml`.

Stack: [Astro](https://astro.build/) 7, static output, no UI framework, no
tracking. Same approach as
[esfri-ireland](https://github.com/ELIXIR-IE/esfri-ireland) and
[vibe-site-template](https://github.com/ELIXIR-IE/vibe-site-template).

## Licence and funding

Code, text and data: [CC BY 4.0](LICENSE.md). Third-party logos are not
covered; see the licence file.

CANDLE receives funding from the European Union's Horizon Europe programme
under grant agreement No 101214368.
