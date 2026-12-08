---
name: add-resource
description: >
  Use when asked to add, update or remove a report, policy document,
  standard, data model, tool, training course or CANDLE output on the NCDN
  Ireland Resources page, for example "add the HIQA standards report",
  "list our new Zenodo poster", or "link the OMOP training course".
---

# Add a resource

Resources live in `src/data/resources.yaml` and render on `/resources/`,
grouped by `kind` in this order: standard, policy, output, tool, training.

## Rules

- **Public material only.** A resource must already be published. Drafts,
  slides shared in meetings and internal documents are not resources until
  they are on Zenodo or another public site. Ask before publishing a draft.
- **Prefer a DOI link** (`https://doi.org/...`) over a landing page URL.
  Open the link first.
- **The link must open for the public.** A private GitHub repository
  returns 404 to everyone outside the organisation. Check with
  `curl -sL -o /dev/null -w '%{http_code}' <url>` (no login).
- **Plain text only** in `summary`: no HTML. Every `id` must be unique and
  lowercase-hyphenated, or the build fails.
- **Never commit the file itself.** Link to it. `.gitignore` blocks PDFs,
  slide decks and Word files.
- For Zenodo records, the API gives exact metadata:
  `curl -s https://zenodo.org/api/records/<id>` (title, creators, date, licence).

## Fields

```yaml
- id: hiqa-data-standards-review       # unique, lowercase-hyphenated
  title: Exact title as published
  kind: policy                         # standard | policy | output | tool | training
  source: Who published it             # e.g. "Health Information and Quality Authority"
  year: 2026                           # optional
  summary: >-
    One or two sentences: why it matters for a National Cancer Data Node.
  url: https://doi.org/...             # required, https only
```

Use `output` for CANDLE work. List what was produced in Ireland first,
then the EU project's own deliverables, and make `source` say which it is
(for example "CANDLE consortium, EU project").

## Check

Build (see `verify-site`) and look at `/resources/`. A new group appears in
the jump links at the top automatically.
