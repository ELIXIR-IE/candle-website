---
name: add-news-or-event
description: >
  Use when asked to add, update or remove a news item or event on the NCDN
  Ireland website, for example "add this announcement to the news page",
  "post the CANDLE open day", "add the cancer data meeting on 12 March",
  "pull in the cancer events from ELIXIR Ireland", or when given a press
  release, event listing or LinkedIn post to turn into a site entry.
---

# Add a news item or event

News and events are data. Edit `src/data/news.yaml` or
`src/data/events.yaml`; the News and Events pages and the home page's
"News and events" block update themselves. Each entry is a card with a
picture. An entry with a `body` also gets its own page
(`/news/<id>/` or `/events/<id>/`); without one, the card links to `url`.

## 1. Gather the facts

You need: date, title, one to three sentences, a link (usually), and a
picture.

- **Link out** to the canonical source (Zenodo record, partner news page,
  registration page). Open it first and confirm it loads.
- No public page yet? Leave `url` out. Do not invent a URL or slug.
- Only use material that is public. If the source is a draft, a slide deck
  or an internal email, ask before publishing anything from it.

### Where to look for Irish cancer data news and events

- **ELIXIR Ireland**: `ELIXIR-IE/elixir-ireland.github.io`,
  `assets/js/events_items.js` and `assets/js/news_items.js`. Each entry has
  a title, date, location, summary, link and an `image` under
  `assets/images/`. Fetch files with
  `gh api repos/ELIXIR-IE/elixir-ireland.github.io/contents/<path> -H "Accept: application/vnd.github.raw"`.
  Pick the cancer ones (All-Island Cancer Data Forum, AICRI, biobank and
  cancer research events), rewrite the summary in house style and link to
  the organiser's page.
- **All-Island eHealth Hub for Cancer**: https://www.ehealth4cancer.ie/
  (forum, OHDSI Ireland seminars).
- **Zenodo**: CANDLE and eHealth Hub reports and posters
  (`https://zenodo.org/api/records/<id>` lists the files and licence).

## 2. The picture (required)

Every card has a picture; the build fails without `image` and `image_alt`.

1. **Use the source's own image** where there is one: the event banner, a
   photo from the report, the poster. Put it in `public/img/news/` or
   `public/img/events/` as WebP, about 1200 px wide (Pillow:
   `im.save(path, "WEBP", quality=80)`). For a PDF, render page one with
   `pdftoppm -png -r 150` and crop, or extract a photo with `pdfimages`.
   Set `image_credit` (who made it, and the licence if stated).
2. **Otherwise make an illustration for that item**, so cards do not all
   look alike. Write an SVG at `viewBox="0 0 1200 675"` in the site palette
   (navy `#000674`/`#02031c`, lilac `#AF7DB9`, orange `#E57E01`, green
   `#87BA7F`) showing what the item is about: the place (the Ireland outline
   in `src/data/ireland-outline.json` has city coordinates), the kind of
   output (report, poster, website, abstract) or the network it joins. Keep
   text in the picture short. Examples: `public/img/news/site-launch.svg`,
   `ecancer-recommendations.svg`, `abstracts-cancer-data-forum-2027.svg`.
3. Cards show the whole picture over a blurred copy of itself, so banners
   with text are never cropped. 16:9 fills the frame exactly.
4. `image_alt` says what the picture shows, in one sentence.

## 3. News item

Add to `src/data/news.yaml` (order in the file does not matter; the page
sorts newest first, and the newest is shown large):

```yaml
- id: candle-open-day-dublin        # unique, lowercase-hyphenated
  date: 2027-03-12                  # YYYY-MM-DD, the date it happened or was published
  title: CANDLE open day comes to Dublin
  summary: >-
    One to three plain sentences. Who, what, why it matters for Ireland's
    cancer data community.
  url: https://example.org/real-page/   # optional, https only
  image: candle-open-day-dublin.webp    # in public/img/news/
  image_alt: Delegates at the CANDLE open day in Dublin.
  image_credit: Photo from the CANDLE project, CC BY 4.0   # if not ours
  body: |                               # optional: gives the item its own page
    First paragraph.

    Second paragraph, with a [link](https://example.org/) if needed.
```

## 4. Event

Add to `src/data/events.yaml`:

```yaml
- id: cancer-data-meeting-2027
  date: 2027-03-12
  end_date: 2027-03-13              # optional, multi-day events only
  title: All-island cancer data meeting
  location: University of Limerick   # or "Online"
  summary: >-
    One or two sentences: who it is for and what will happen.
  url: https://example.org/register/  # optional
  image: cancer-data-meeting-2027.webp  # in public/img/events/
  image_alt: Banner for the all-island cancer data meeting, 12 March 2027.
  image_credit: Event banner from the organisers
```

Events move from "Upcoming" to "Past events" on their own after the end
date: the deploy workflow rebuilds daily.

## Pages

Both lists paginate on their own (`src/lib/paginate.ts`): News page 1 shows
the newest item large plus six cards, later pages nine (`/news/page/2/`);
Events shows every upcoming event, then past events nine a page
(`/events/past/2/`). Nothing to do when adding an entry. The ids `page`
(news) and `past` (events) are reserved for these routes. Write the summary of a past event
in the past tense.

## 5. Style

- Plain English, Irish/UK spelling, no em dashes, "Aedín" with the fada.
- Describe Ireland's standing as the eCancer recommendation does: the
  ELIXIR-IE node is the favoured organisation for Ireland. No disclaimers,
  and no claims of a Government appointment. See `site.status` in
  `src/lib/site.ts`.
- Name organisations as they name themselves.
- Write about Ireland's node in the future: it is being built. Say "the EU
  CANDLE project" for CANDLE, and keep its work apart from NCDN Ireland's.

## 6. Check

Run the build from the `verify-site` skill. `src/lib/data.ts` fails the
build with the file and entry number if a field is missing, a date is
malformed or an image name is wrong; the link check fails if the image file
is missing. Look at `/news/`, `/events/` and the home page before pushing.
