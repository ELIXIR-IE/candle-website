# AGENTS.md

Guidance for any coding agent (Claude Code, Copilot, Cursor and others)
working in this repository. Read it before making changes. It exists to keep
the site accurate, consistent and deployable, and to stop well-meant changes
from breaking things that were deliberately set up this way.

## What this is

The website for **NCDN Ireland**: the work towards a National Cancer Data
Node (NCDN) for Ireland, hosted by **ELIXIR Ireland** with the EU **CANDLE**
project (Horizon Europe grant 101214368).

- Repo: `ELIXIR-IE/candle-website`. Live at
  `https://ncdn.elixir-ireland.ie/` (GitHub Pages; the old
  `elixir-ie.github.io/candle-website/` address redirects there).
- Audience: Ireland's cancer data community, starting with ELIXIR Ireland
  members, plus policy readers who arrive from EU events.
- Sister sites with the same stack: `ELIXIR-IE/esfri-ireland` and
  `ELIXIR-IE/vibe-site-template`. Check them before inventing a new pattern.

## Content rules (most important)

1. **Status wording: lead with the recommendation.** The site's standing
   rests on one public fact: the European Commission's eCancer Working Group
   recommendations (2026, section 2.3.3) list the ELIXIR-IE node as the
   favoured organisation for Ireland. Say that, positively, using the
   report's word "favoured" (or "recommended") and linking the report. Do
   not add disclaimers or "not yet designated" warnings. Do not claim
   things the report does not say, such as a Government or Department of
   Health appointment. The agreed sentence is `site.status` in
   `src/lib/site.ts`, shown in the footer of every page. Do not repeat it in
   page heroes; the home page's ELIXIR Ireland section and the About page
   already explain it in context. Change it
   only when Aedín Culhane (ELIXIR Ireland Head of Node) asks.
2. **The node is being built: write about it in the future.** NCDN Ireland
   is the project to establish Ireland's National Cancer Data Node. The
   node itself is still to come. Write "will" and "would" for what a node
   does, and "working towards", "building" or "the project to establish"
   for NCDN Ireland. The header and footer line under the name reads
   "Towards a National Cancer Data Node". Never describe NCDN Ireland as
   the node, and never say a tool or dataset was made by "the NCDN". This
   sits beside rule 1: state the recommendation positively, with no
   warnings attached.
3. **CANDLE is the EU project; NCDN Ireland is the Irish work.** Keep the
   two apart. CANDLE is a European project (40 partners, 2025 to 2028)
   that supports node developers in every country. Ireland's CANDLE
   partner is the All-Island eHealth Hub for Cancer at the University of
   Limerick. Say "the EU CANDLE project" on first mention, credit CANDLE
   outputs (resource kit, Maturation Model) to CANDLE, and say which
   outputs were made in Ireland. The CANDLE page shows the two side by
   side, each with its own links.
4. **Never invent facts, URLs, logos or quotes.** Every external link must
   be one you have opened. Leave `website:` out of a data entry rather than
   guess it. Statistics must name their source on the page.
5. **Listing is not endorsement.** Organisations on the Ireland page are
   described as part of the landscape. Do not say they support, endorse or
   have joined NCDN Ireland unless they have said so publicly.
6. **Public sources only.** Draft documents, slide decks and internal notes
   are never committed and never quoted. `.gitignore` blocks `*.pdf`,
   `*.pptx` and `*.docx` for this reason; do not remove those lines. If
   source material is shared with you, paraphrase only what is also public,
   and leave the files out of the repo. A link must open for the public:
   a private GitHub repository shows a 404 to everyone else.
7. **House style.** Plain English, short sentences, Irish/UK spelling
   (organisation, programme). No em dashes. State what is true, directly
   and positively. Avoid these patterns, which read as filler:
   - "X, not Y" or "rather than" contrasts ("a node would connect them,
     not replace them"); negations where a plain statement works;
   - slogan headings ("A node is only as good as its community") and
     rhetorical questions ("Hold cancer data? ..."); headings say what the
     section contains;
   - stacked lists of three adjectives ("better, safer, shareable") and
     taglines ("from the clinic to the command line");
   - small uppercase "eyebrow" labels above headings (see Styling). "Aedín" keeps its fada. Say
   "the island of Ireland" or "all-island" for content spanning Northern
   Ireland.
8. **Every news item and event has a picture.** Use the source's own image
   (event banner, report photo, poster) and credit it in `image_credit`.
   When the source has none, make an illustration for that item in the site
   palette; do not reuse one picture across items. See the
   `add-news-or-event` skill.
9. **EU funding line.** The footer carries the EU emblem and the funding
   disclaimer (`site.funding`). Keep both on every page.

## Stack

Plain **Astro 7** static site, no UI framework. Node >= 22.12. Interactivity
is a few vanilla `<script>` blocks (mobile menu, scroll reveal, and the
interactive touches listed under "Interactive touches"). The hero map
is pure SVG and CSS, with no script: a pointer layer was tried and
removed at Gavin Farrell's request (December 2026). Do not add one back.
Three lines leave the island on the map, as Gavin Farrell asked (December
2026): Belfast to the UK, labelled "HDR UK infrastructure", and Dublin and
Limerick to Europe, with the "UNCAN.eu network" label between those two.

```
src/
  lib/site.ts         site name, status sentence, contact, nav, funding text
  lib/url.ts          url(): base-path-safe internal links (always use it)
  lib/data.ts         loads and validates every YAML file in src/data/
  data/*.yaml         content lists (schemas in each file's header comment)
  data/ireland-outline.json  generated by scripts/ireland-outline.mjs
  components/         Header, Footer, IrelandMap, Functions, PageHero, ...
  layouts/Base.astro  the one page shell (head, header, footer, reveal script)
  pages/*.astro       one file per page
  styles/global.css   the only global stylesheet: tokens and shared classes
public/               copied as-is: logos, favicon, social card
scripts/              check-links.mjs (runs after every build), outline generator
.claude/skills/       step-by-step recipes for recurring tasks (see below)
```

### Conventions

- **Links:** build every internal link and asset path with `url()` from
  `src/lib/url.ts`. The site is served under `/candle-website/` on GitHub
  Pages; a hard-coded `/about/` will 404 there. `scripts/check-links.mjs`
  fails the build on a broken internal link or anchor.
- **Data, not markup:** news, events, resources, the landscape and the five
  NCDN functions live in `src/data/*.yaml`. Add entries there, not in page
  files. `src/lib/data.ts` validates them and fails the build with a clear
  message on a missing field, a repeated or badly formed `id`, a date that
  is not a real year-month-day date, or a non-https URL. A failed build
  publishes nothing, so never merge a pull request whose check is red.
  Resources show standards and models first (`RESOURCE_KINDS`).
- **Load YAML with `?raw` imports** (see `data.ts`). Do not use
  `fs.readFileSync(new URL(...))`: it works in `astro dev` and breaks in
  production builds.
- **Styling:** reuse the tokens and classes in `global.css` (`.section`,
  `.night`, `.paper`, `.paper-2`, `.card`, `.btn-primary`, `.btn-ghost`,
  `.chip`, `.grid-*`, `data-reveal`). Page-specific CSS goes in
  that page's `<style>` block. Styles on an element rendered by a child
  component (for example an `<Icon>`) need `:global(...)`.
- **Colour and contrast:** CANDLE palette (navy `#000674`, lilac `#AF7DB9`,
  orange `#E57E01`, green `#87BA7F`), typeface Outfit (self-hosted via
  Fontsource). On light ("paper") sections never use `--orange` or `--lilac`
  for text: use `--orange-ink` / `--lilac-ink`, which pass WCAG AA.
- **No eyebrow labels.** Do not put small uppercase kicker text ("— LATEST",
  "THE IDEA") above headings. It was removed on purpose as a generic
  template motif. Let the heading do the work.
- **Motion:** every animation must stop under `prefers-reduced-motion`.
  Content revealed on scroll must stay visible without JavaScript (the
  `.js` class gates it). The global reduced-motion rule only stops CSS, so
  scripted motion must check `prefersStill()` from `src/lib/motion.ts`
  itself. Name new keyframes uniquely (`dl-`, `mk-`): Astro does not scope
  keyframe names, and `flow`, `pulse` and `twinkle` are already taken.
- **No tracking.** No analytics, cookies, external fonts or third-party
  embeds.
- **Logos:** `public/img/logos/` holds the CANDLE and EU logos (from
  candle-project.eu) and the white ELIXIR Ireland logo for the dark footer.
  The CANDLE page hero uses CANDLE's own banner artwork (the glowing
  ribbon held over two hands), taken unchanged from candle-project.eu:
  `public/img/candle-hero.webp` (their whole banner, shown at the full
  height of the hero so there is no seam) and `candle-hero-mobile.webp`. Gavin
  Farrell asked for exactly this image (December 2026). Do not swap in a
  drawn ribbon or the flat ribbon from the logo. It is third-party
  artwork, outside the repo licence;
  `public/img/logos/eco/` holds the logos of organisations on the Ireland
  page, each taken from that organisation's own website (NCCP uses the HSE
  logo). `public/img/logos/synergy/` holds the CANDLE synergy project logos
  (EU-CiP and ECHoS from their own sites; UNCAN-Connect from its partner
  Cyfronet's project page, because uncan.eu does not resolve). ELIXIR
  Ireland's logos come from its own repo,
  `ELIXIR-IE/elixir-ireland.github.io` (`assets/images/newsletter/`): the
  full-colour version on light backgrounds, the white one on dark. Check a
  logo on the background it will sit on: a white wordmark disappears on a
  white card. Third-party logos are
  not covered by the repo licence. Do not recolour or redraw them. The Ireland
  page presents the list as a map of the landscape.

## Interactive touches

Small, deliberate extras. Keep them. Each one is decoration: the page is
complete without JavaScript, nothing runs under reduced motion, pointer
effects run only for a mouse (`finePointer()`), and every frame loop stops
when its springs settle.

- **Logo** (`Mark.astro`): the cancer awareness ribbon drawn as a data
  network, chosen by Gavin Farrell from a set of options (December 2026).
  Hovering lights its nodes in turn, CSS only. Do not redraw it unasked.
- **Page banners** (`PageHero.astro`): the constellation drifts against the
  pointer and the nearest point turns into a small database icon.
- **404**: one unlinked light; hovering or focusing the home button draws
  its link.
- **Typing `candle`** (`Base.astro`): candlelight follows the pointer for
  20 seconds. Escape ends it.
- **Also:** home page numbers count up once (`data-count`), pages
  cross-fade (`@view-transition` in `global.css`), and the console prints
  the repo link.

## Recurring tasks: use the skills

| Task | Skill |
| --- | --- |
| Add a news item or event | `.claude/skills/add-news-or-event/SKILL.md` |
| Add an organisation to the Ireland landscape | `.claude/skills/add-ecosystem-entry/SKILL.md` |
| Add a report, standard, tool or course | `.claude/skills/add-resource/SKILL.md` |
| Check a change before pushing | `.claude/skills/verify-site/SKILL.md` |

## Local dev and verification

Docker is the documented path (no local Node needed):

```
docker compose up --build        # live dev server at http://localhost:4321/
```

Before pushing, build exactly as CI does and run the type check:

```
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:22-slim \
  sh -c "npm ci && npm run build && npx astro check"
```

`npm run build` also runs the internal link check. To test the GitHub Pages
sub-path, add `-e BASE_PATH=/candle-website`. `astro dev` alone is not proof
that a change works.

If host commands fail with `EACCES` on `dist/` or `.astro/`, the Docker dev
container left root-owned files. Remove them with a throwaway container:
`docker run --rm -v "$PWD":/app -w /app node:22-slim rm -rf .astro dist`.

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main` (and daily at
05:17 UTC so past events move automatically) and publishes with the official
GitHub Pages actions. Pages source must be set to "GitHub Actions".
`.github/workflows/check.yml` builds and type-checks every pull request.

Custom domain: the planned address is `ncdn.elixir-ireland.ie`, a CNAME
record to `elixir-ie.github.io` in ELIXIR Ireland's DNS (Blacknight). Set the
domain under Settings, Pages (or `gh api -X PUT repos/ELIXIR-IE/candle-website/pages -f cname=...`),
re-run the deploy workflow so links are rebuilt for the new address, then
enforce HTTPS once the certificate is issued. No `public/CNAME` file is
needed: GitHub ignores it for Actions deployments. `SITE_URL` and
`BASE_PATH` come from `actions/configure-pages`, so no code change is
needed. Update the URL in `README.md`, `CITATION.cff`, this file and
`public/img/news/site-launch.svg`.

### Search engines

- Each page sets its own `title` and `description` on `<Base>`; keep them
  unique and specific. Pass `noindex` for pages that should stay out of
  search results (the 404 page does).
- `src/pages/robots.txt.ts` writes `robots.txt` with the live sitemap URL;
  `@astrojs/sitemap` builds the sitemap (404 page excluded in
  `astro.config.mjs`).
- The home page carries schema.org JSON-LD (the site, published by ELIXIR
  Ireland), in `Base.astro`. Add only facts that are already on the site.
- Icons: `favicon.svg` is the source. `favicon.ico` (16/32/48),
  `favicon-96x96.png`, `icon-192.png` and `icon-512.png` are rendered from
  it; re-render them if the logo changes. `site.webmanifest` lists them.

## Guardrails

- Keep it small. Pages: Home, What is an NCDN?, Ireland, ELIXIR Ireland,
  CANDLE, Get involved, Resources, News, Events. News and Past events are
  paginated, nine cards a page (`src/lib/paginate.ts`), so neither list
  grows into an endless scroll. Discuss before adding or removing a page,
  and update `nav` in `src/lib/site.ts` when you do.
- Do not add a UI framework, CSS framework, CMS or analytics.
- Do not commit `dist/`, `node_modules/`, `.astro/`, or any PDF, slide deck
  or Word file.
- Do not push to `main` directly for anything beyond a typo: open a pull
  request so `check.yml` runs.

## Contact

Maintained by ELIXIR Ireland (`elixir@ul.ie`). Content decisions: Aedín
Culhane, Head of Node. Site maintenance: Gavin Farrell.
