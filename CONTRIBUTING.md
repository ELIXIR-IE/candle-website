# Contributing

Thanks for helping build the NCDN Ireland website.

## Suggest content (no coding needed)

- **On GitHub:** open an issue with the
  [Suggest content](https://github.com/ELIXIR-IE/candle-website/issues/new/choose)
  form for news, events, resources or organisations, or **Report a problem**
  for corrections.
- **By email:** elixir@ul.ie with "NCDN Ireland" in the subject.

Please only suggest material that is already public, with a link.

## Change the site

1. Read [AGENTS.md](AGENTS.md). Its content rules apply to people too:
   never describe the node as formally designated, never guess a link, and
   never commit draft documents.
2. Most changes are edits to a YAML file in `src/data/`. The comment at the
   top of each file explains its fields.
3. Work on a branch and open a pull request. The **Check pull request**
   workflow builds the site, checks internal links and runs the type check.
4. Preview locally with `docker compose up --build`
   (http://localhost:4321/).

## Style

Plain English, Irish/UK spelling, short sentences, no em dashes. Name
sources for every statistic.
