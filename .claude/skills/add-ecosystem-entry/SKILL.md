---
name: add-ecosystem-entry
description: >
  Use when asked to add, correct or remove an organisation, programme,
  research hub, community or tool on the NCDN Ireland "Ireland" landscape
  page, for example "add the Irish biobank network", "NCCP's description is
  out of date", or "list OHDSI Ireland as all-island".
---

# Add or update an Ireland landscape entry

Entries live in `src/data/ecosystem.yaml`. They appear as cards on
`/ireland/` (with an anchor `#<id>`) and as short tiles on the home page.

## Rules

- **Describe, do not claim.** Say what the organisation is and does, in
  facts you can source from its own website. Do not write that it supports,
  endorses, partners with or has joined NCDN Ireland unless it has said so
  publicly. The page presents the list as a map of Ireland's cancer data
  landscape; keep the copy consistent with that.
- **Verified links only.** Open the website before adding it. If unsure,
  leave `website` out; the card still renders.
- **Logos from the source only.** Take the logo from the organisation's own
  website (header image, inline SVG or app bundle), never from a search
  result, and never redraw or recolour it. Prefer SVG; trim padding from
  PNGs and keep them under about 480×240 px. Save it as
  `public/img/logos/eco/<id>.<ext>` and set `logo:`. No logo? Leave `logo`
  out and the card shows the name as a wordmark. Check any SVG for
  `<script>` before committing.

## Fields

```yaml
- id: irish-cancer-biobank          # unique, lowercase-hyphenated; becomes the #anchor
  name: Full official name
  short: ABBR                        # optional
  kind: research                     # registry | programme | research | infrastructure | community | standards | tool
  summary: >-
    One or two sentences on what it is.
  ncdn: >-
    Optional: which NCDN function(s) it relates to, in plain words.
  website: https://verified.example/ # optional, https only
  logo: irish-cancer-biobank.svg     # optional, file in public/img/logos/eco/
  all_island: true                   # optional: spans the Republic and Northern Ireland
  northern_ireland: true             # optional: serves Northern Ireland alone (use one of the two)
```

A new `kind` needs adding in two places in `src/lib/data.ts`:
`ECOSYSTEM_KINDS` and `ecosystemKindLabel`. Prefer an existing kind.

## Check

Build (see `verify-site`), then open `/ireland/#<id>`: the card should be
highlighted and the logo sharp and readable. Check the home page tiles still sit in even rows.
