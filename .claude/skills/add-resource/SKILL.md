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
grouped by `kind` in this order: policy, output, standard, tool, training.

## Rules

- **Public material only.** A resource must already be published. Drafts,
  slides shared in meetings and internal documents are not resources until
  they are on Zenodo or another public site. Ask before publishing a draft.
- **Prefer a DOI link** (`https://doi.org/...`) over a landing page URL.
  Open the link first.
- **Never commit the file itself.** Link to it. `.gitignore` blocks PDFs,
  slide decks and Word files.
- For Zenodo records, the API gives exact metadata:
  `curl -s https://zenodo.org/api/records/<id>` (title, creators, date, licence).

## Fields

```yaml
- id: hiqa-data-standards-review       # unique, lowercase-hyphenated
  title: Exact title as published
  kind: policy                         # policy | output | standard | tool | training
  source: Who published it             # e.g. "Health Information and Quality Authority"
  year: 2026                           # optional
  summary: >-
    One or two sentences: why it matters for a National Cancer Data Node.
  url: https://doi.org/...             # required, https only
```

Use `output` for work produced by CANDLE Ireland or ELIXIR Ireland people.

## Check

Build (see `verify-site`) and look at `/resources/`. A new group appears in
the jump links at the top automatically.
