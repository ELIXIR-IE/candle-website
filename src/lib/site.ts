// Site-wide settings. Wording that appears on many pages lives here, so it is
// changed in one place. See AGENTS.md before editing `status`: it is the
// agreed public description of where Ireland's node stands.

export const site = {
  name: "NCDN Ireland",
  longName: "National Cancer Data Node Ireland",
  description:
    "Working towards a National Cancer Data Node for Ireland: connecting cancer data holders, researchers and patients with European standards. Hosted by ELIXIR Ireland, with the EU CANDLE project.",

  // Ireland's standing, from the European Commission's eCancer Working Group
  // recommendations (2026, section 2.3.3: "Specific organisations are
  // favoured in some countries ... Ireland: ELIXIR-IE node"). Shown by
  // in the footer. Keep the report's word, "favoured".
  status:
    "The European Commission's eCancer Working Group lists the ELIXIR-IE node as the favoured organisation for Ireland's National Cancer Data Node.",
  statusSource: "https://doi.org/10.2777/8011798",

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
  { slug: "elixir-ireland", label: "ELIXIR Ireland" },
  { slug: "candle", label: "CANDLE" },
  { slug: "resources", label: "Resources" },
  { slug: "news", label: "News" },
  { slug: "events", label: "Events" },
];

export const cta = { slug: "get-involved", label: "Get involved" };

export function mailto(subject = site.contact.subject): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
