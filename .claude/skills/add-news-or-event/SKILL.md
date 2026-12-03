---
name: add-news-or-event
description: >
  Use when asked to add, update or remove a news item or event on the NCDN
  Ireland website, for example "add this announcement to the news page",
  "post the CANDLE open day", "add the cancer data meeting on 12 March", or
  when given a press release, event listing or LinkedIn post to turn into a
  site entry.
---

# Add a news item or event

News and events are data, not pages. Edit `src/data/news.yaml` or
`src/data/events.yaml`; the News & events page and the home page's
"Latest" block update themselves. There are no per-story pages.

## 1. Gather the facts

You need: date, title, one to three sentences, and (usually) a link.

- **Link out** to the canonical source (Zenodo record, partner news page,
  registration page). Open it first and confirm it loads.
- No public page yet? Leave `url` out. Do not invent a URL or slug.
- Only use material that is public. If the source is a draft, a slide deck
  or an internal email, ask before publishing anything from it.

## 2. News item

Add to `src/data/news.yaml` (order in the file does not matter; the page
sorts newest first):

```yaml
- id: candle-open-day-dublin        # unique, lowercase-hyphenated
  date: 2027-03-12                  # YYYY-MM-DD, the date it happened or was published
  title: CANDLE open day comes to Dublin
  summary: >-
    One to three plain sentences. Who, what, why it matters for Ireland's
    cancer data community.
  url: https://example.org/real-page/   # optional, https only
```

## 3. Event

Add to `src/data/events.yaml`. If the file is the empty list `[]`, replace
`[]` with the first entry.

```yaml
- id: cancer-data-meeting-2027
  date: 2027-03-12
  end_date: 2027-03-13              # optional, multi-day events only
  title: All-island cancer data meeting
  location: University of Limerick   # or "Online"
  summary: >-
    One or two sentences: who it is for and what will happen.
  url: https://example.org/register/  # optional
```

Events move from "Upcoming" to "Past" on their own after the end date: the
deploy workflow rebuilds daily.

## 4. Style

- Plain English, Irish/UK spelling, no em dashes, "Aedín" with the fada.
- Describe Ireland's standing as the eCancer recommendation does: the
  ELIXIR-IE node is the favoured organisation for Ireland. No disclaimers,
  and no claims of a Government appointment. See `site.status` in
  `src/lib/site.ts`.
- Name organisations as they name themselves.

## 5. Check

Run the build from the `verify-site` skill. `src/lib/data.ts` fails the
build with the file and entry number if a field is missing or a date is
malformed. Look at `/news/` (and the home page for news) before pushing.
