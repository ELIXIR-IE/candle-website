// Site-wide settings. Wording that appears on many pages lives here, so it is
// changed in one place. See AGENTS.md before editing `status`: it is the
// agreed public description of where Ireland's node stands.

export const site = {
  name: "NCDN Ireland",
  longName: "National Cancer Data Node Ireland",
  description:
    "Working towards a National Cancer Data Node for Ireland: connecting cancer data holders, researchers and patients with European standards. Hosted by ELIXIR Ireland, with the EU CANDLE project.",

  // The node does not formally exist yet. Every page shows this line.
  status:
    "NCDN Ireland is a community initiative preparing for a National Cancer Data Node. No national designation has been made yet.",
  statusShort: "In development",

  contact: {
    email: "elixir@ul.ie",
    subject: "NCDN Ireland",
  },

  repo: "https://github.com/ELIXIR-IE/candle-website",

  host: { name: "ELIXIR Ireland", url: "https://elixir-ireland.ie/" },
  candle: { name: "CANDLE", url: "https://candle-project.eu/" },

  funding:
    "CANDLE (National CAncer data Node DeveLopErs) receives funding from the European Union's Horizon Europe programme under grant agreement No 101214368. Views and opinions expressed are those of the authors only and do not necessarily reflect those of the European Union or HaDEA. Neither the European Union nor the granting authority can be held responsible for them.",
};

export const nav = [
  { slug: "about", label: "What is an NCDN?" },
  { slug: "ireland", label: "Ireland" },
  { slug: "candle", label: "CANDLE" },
  { slug: "resources", label: "Resources" },
  { slug: "news", label: "News & events" },
];

export const cta = { slug: "get-involved", label: "Get involved" };

export function mailto(subject = site.contact.subject): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
