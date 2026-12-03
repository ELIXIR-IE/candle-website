---
name: verify-site
description: >
  Use before committing or pushing any change to the NCDN Ireland website,
  and whenever asked to "check the site", "test the build", "check the
  links" or "screenshot the pages". Covers the production build, type
  check, internal and external link checks, and visual checks.
---

# Verify the site

Nothing ships until the production build passes. `astro dev` alone is not
proof: data loading and base paths behave differently in a real build.

## 1. Build and type check (required)

No local Node needed:

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:22-slim \
  sh -c "npm ci && npm run build && npx astro check"
```

- `npm run build` runs `scripts/check-links.mjs` afterwards, which fails on
  any broken internal link, missing `#anchor` or path outside the base.
- Data errors name the file and entry, e.g.
  `src/data/news.yaml, entry 3: "date" must be a date like 2026-02-10`.
- `astro check` must report 0 errors.

Test the GitHub Pages sub-path as well, since that is where it is served:

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e BASE_PATH=/candle-website \
  -v "$PWD":/app -w /app node:22-slim sh -c "npm run build"
```

Rebuild without `BASE_PATH` afterwards if you then preview locally at `/`.

## 2. External links (when data files changed)

```bash
grep -rhoE 'https://[^" )]+' src/data src/pages src/lib | sort -u | while read u; do
  printf '%s  %s\n' "$(curl -sL -m 20 -A 'Mozilla/5.0' -o /dev/null -w '%{http_code}' "$u")" "$u"
done | grep -v '^200'
```

Some sites refuse scripts (`elixir-europe.org` returns 403, LinkedIn 999)
but work in a browser; open those by hand before deciding a link is broken.

## 3. Look at it (when layout, styles or the map changed)

```bash
docker compose up --build    # http://localhost:4321/
```

Check at about 390px and 1440px wide: the home hero map, the mobile menu
(opens, closes with Escape), and any page you touched. With "reduce motion"
turned on in the OS, everything should be visible and still.

Headless screenshots: the site fades sections in on scroll, so a capture
taken without scrolling shows empty bands. Scroll the page first, or add
the `in` class to every `[data-reveal]` element before capturing.

## 4. Before pushing

- `git status`: no `dist/`, `node_modules/`, `.astro/`, PDFs, slides or
  Word files staged.
- Copy follows the content rules in `AGENTS.md` (status wording, no
  invented links, listing is not endorsement).
- Open a pull request; `check.yml` repeats the build on GitHub.
