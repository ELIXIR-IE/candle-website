// Loads and checks the YAML data files in src/data/.
//
// Files are imported with Vite's `?raw` suffix, never read with
// fs.readFileSync(new URL(...)): that path breaks in production builds
// (see AGENTS.md). Every loader validates its file and throws with a clear
// message, so a mistake fails `npm run build` instead of shipping.

import yaml from "js-yaml";
import ecosystemRaw from "../data/ecosystem.yaml?raw";
import resourcesRaw from "../data/resources.yaml?raw";
import newsRaw from "../data/news.yaml?raw";
import eventsRaw from "../data/events.yaml?raw";
import functionsRaw from "../data/functions.yaml?raw";

type Dict = Record<string, unknown>;

function load(raw: string, file: string): Dict[] {
  const parsed = yaml.load(raw);
  if (parsed == null) return [];
  if (!Array.isArray(parsed)) throw new Error(`src/data/${file}: expected a list of entries`);
  return parsed as Dict[];
}

function req(e: Dict, key: string, file: string, i: number): string {
  const v = e[key];
  if (typeof v !== "string" || !v.trim()) throw new Error(`src/data/${file}, entry ${i + 1}: "${key}" is required`);
  return v.trim();
}

function opt(e: Dict, key: string): string | null {
  const v = e[key];
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

function link(e: Dict, key: string, file: string, i: number): string | null {
  const v = opt(e, key);
  if (v && !/^https:\/\//.test(v)) throw new Error(`src/data/${file}, entry ${i + 1}: "${key}" must start with https://`);
  return v;
}

function isoDate(e: Dict, key: string, file: string, i: number): string {
  // js-yaml turns unquoted 2026-02-10 into a Date; accept both.
  const v = e[key];
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "string" ? v.trim() : "";
  // The pattern alone lets 2025-18-02 (day and month swapped) through, so
  // check it is a real calendar date too.
  const real = /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
  if (!real) throw new Error(`src/data/${file}, entry ${i + 1}: "${key}" must be a real date written year-month-day, like 2026-02-10`);
  return s;
}

// Ids become page addresses and #anchors, so: lowercase letters, digits and
// single hyphens only.
function slug(e: Dict, file: string, i: number): string {
  const v = req(e, "id", file, i);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)) throw new Error(`src/data/${file}, entry ${i + 1}: "id" must be lowercase-hyphenated, like cancer-data-forum-2027 (got "${v}")`);
  return v;
}

function oneOf<T extends string>(e: Dict, key: string, allowed: readonly T[], file: string, i: number): T {
  const v = req(e, key, file, i);
  if (!(allowed as readonly string[]).includes(v)) throw new Error(`src/data/${file}, entry ${i + 1}: "${key}" must be one of ${allowed.join(", ")}`);
  return v as T;
}

function uniqueIds<T extends { id: string }>(items: T[], file: string, reserved?: string): T[] {
  const seen = new Set<string>();
  for (const it of items) {
    // News and events pages are listed under news/page/2/ and events/past/2/,
    // so an item cannot take that folder's name as its id.
    if (it.id === reserved) throw new Error(`src/data/${file}: the id "${reserved}" is reserved for page numbers`);
    if (seen.has(it.id)) throw new Error(`src/data/${file}: the id "${it.id}" is used by more than one entry; give each entry its own id`);
    seen.add(it.id);
  }
  return items;
}

function logoFile(e: Dict, file: string, i: number): string | null {
  // A file name in public/img/logos/eco/. The post-build link check fails if
  // the file is missing.
  const v = opt(e, "logo");
  if (v && !/^[a-z0-9-]+\.(svg|png|jpg|webp)$/.test(v)) throw new Error(`src/data/${file}, entry ${i + 1}: "logo" must be a file name like ncri.svg in public/img/logos/eco/`);
  return v;
}

/* ── Ecosystem: organisations and initiatives in Ireland ─────────────── */

export const ECOSYSTEM_KINDS = ["registry", "programme", "research", "infrastructure", "community", "standards", "tool"] as const;
export type EcosystemKind = (typeof ECOSYSTEM_KINDS)[number];
export const ecosystemKindLabel: Record<EcosystemKind, string> = {
  registry: "Registry",
  programme: "National programme",
  research: "Research hub",
  infrastructure: "Research infrastructure",
  community: "Community",
  standards: "Standards",
  tool: "Tool",
};

export interface EcosystemEntry {
  id: string;
  name: string;
  short: string | null;
  kind: EcosystemKind;
  summary: string;
  ncdn: string | null;
  website: string | null;
  logo: string | null;
  allIsland: boolean;
  northernIreland: boolean;
}

export function getEcosystem(): EcosystemEntry[] {
  const f = "ecosystem.yaml";
  return uniqueIds(
    load(ecosystemRaw, f).map((e, i) => ({
      id: slug(e, f, i),
      name: req(e, "name", f, i),
      short: opt(e, "short"),
      kind: oneOf(e, "kind", ECOSYSTEM_KINDS, f, i),
      summary: req(e, "summary", f, i),
      ncdn: opt(e, "ncdn"),
      website: link(e, "website", f, i),
      logo: logoFile(e, f, i),
      allIsland: e.all_island === true,
      northernIreland: e.northern_ireland === true,
    })),
    f,
  );
}

/* ── Resources: reports, outputs, standards and tools ─────────────────── */

// The order here is the order of the groups on the Resources page:
// standards and models lead.
export const RESOURCE_KINDS = ["standard", "policy", "output", "tool", "training"] as const;
export type ResourceKind = (typeof RESOURCE_KINDS)[number];
export const resourceKindLabel: Record<ResourceKind, string> = {
  standard: "Standards & models",
  policy: "Policy & reports",
  output: "CANDLE outputs",
  tool: "Tools",
  training: "Training & guidance",
};

export interface Resource {
  id: string;
  title: string;
  kind: ResourceKind;
  source: string;
  year: string | null;
  summary: string;
  url: string;
}

export function getResources(): Resource[] {
  const f = "resources.yaml";
  return uniqueIds(
    load(resourcesRaw, f).map((e, i) => ({
      id: slug(e, f, i),
      title: req(e, "title", f, i),
      kind: oneOf(e, "kind", RESOURCE_KINDS, f, i),
      source: req(e, "source", f, i),
      year: e.year == null ? null : String(e.year),
      summary: req(e, "summary", f, i),
      url: link(e, "url", f, i) ?? (() => { throw new Error(`src/data/${f}, entry ${i + 1}: "url" is required`); })(),
    })),
    f,
  );
}

/* ── News and events ──────────────────────────────────────────────────── */

// Every news item and event has a picture: the source's own image where
// there is one, otherwise an illustration made for that item. Files live in
// public/img/news/ or public/img/events/; the link check fails if one is
// missing.
export interface CardImage {
  src: string; // path under public/, e.g. "img/news/site-launch.svg"
  alt: string;
  credit: string | null;
}

function cardImage(e: Dict, folder: "news" | "events", file: string, i: number): CardImage {
  const name = req(e, "image", file, i);
  if (!/^[a-z0-9-]+\.(svg|png|jpg|webp)$/.test(name)) throw new Error(`src/data/${file}, entry ${i + 1}: "image" must be a file name like site-launch.svg in public/img/${folder}/`);
  return { src: `img/${folder}/${name}`, alt: req(e, "image_alt", file, i), credit: opt(e, "image_credit") };
}

// Optional longer text. Items with a body get their own page; blank lines
// separate paragraphs.
function body(e: Dict): string[] | null {
  const v = opt(e, "body");
  return v ? v.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean) : null;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  url: string | null;
  image: CardImage;
  body: string[] | null;
}

export function getNews(): NewsItem[] {
  const f = "news.yaml";
  return uniqueIds(
    load(newsRaw, f).map((e, i) => ({
      id: slug(e, f, i),
      date: isoDate(e, "date", f, i),
      title: req(e, "title", f, i),
      summary: req(e, "summary", f, i),
      url: link(e, "url", f, i),
      image: cardImage(e, "news", f, i),
      body: body(e),
    })),
    f,
    "page",
  ).sort((a, b) => b.date.localeCompare(a.date));
}

export interface EventItem {
  id: string;
  date: string;
  endDate: string | null;
  title: string;
  location: string;
  summary: string;
  url: string | null;
  image: CardImage;
  body: string[] | null;
}

export function getEvents(): EventItem[] {
  const f = "events.yaml";
  return uniqueIds(
    load(eventsRaw, f).map((e, i) => ({
      id: slug(e, f, i),
      date: isoDate(e, "date", f, i),
      endDate: e.end_date == null ? null : isoDate(e, "end_date", f, i),
      title: req(e, "title", f, i),
      location: req(e, "location", f, i),
      summary: req(e, "summary", f, i),
      url: link(e, "url", f, i),
      image: cardImage(e, "events", f, i),
      body: body(e),
    })),
    f,
    "past",
  ).sort((a, b) => a.date.localeCompare(b.date));
}

/* ── The five NCDN functions (eCancer Working Group, 2026) ────────────── */

export interface NcdnFunction {
  id: string;
  title: string;
  short: string;
  detail: string;
  ask: string;
  icon: string;
}

export function getFunctions(): NcdnFunction[] {
  const f = "functions.yaml";
  return uniqueIds(
    load(functionsRaw, f).map((e, i) => ({
      id: slug(e, f, i),
      title: req(e, "title", f, i),
      short: req(e, "short", f, i),
      detail: req(e, "detail", f, i),
      ask: req(e, "ask", f, i),
      icon: req(e, "icon", f, i),
    })),
    f,
  );
}

/* ── Formatting ───────────────────────────────────────────────────────── */

const fmt = new Intl.DateTimeFormat("en-IE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export function formatDate(iso: string): string {
  return fmt.format(new Date(`${iso}T00:00:00Z`));
}

const dayMonth = new Intl.DateTimeFormat("en-IE", { day: "numeric", month: "long", timeZone: "UTC" });
// "18 to 19 January 2027", "26 November to 2 December 2025", or both dates in full.
export function formatRange(start: string, end: string | null): string {
  if (!end || end === start) return formatDate(start);
  const s = new Date(`${start}T00:00:00Z`);
  if (start.slice(0, 7) === end.slice(0, 7)) return `${s.getUTCDate()} to ${formatDate(end)}`;
  if (start.slice(0, 4) === end.slice(0, 4)) return `${dayMonth.format(s)} to ${formatDate(end)}`;
  return `${formatDate(start)} to ${formatDate(end)}`;
}

// "Today" is the build date. The deploy workflow rebuilds daily, so events
// move from upcoming to past without a commit.
export const today = new Date().toISOString().slice(0, 10);
export const isUpcoming = (e: EventItem) => (e.endDate ?? e.date) >= today;

const short = new Intl.DateTimeFormat("en-IE", { month: "short", timeZone: "UTC" });
export function dateBadge(iso: string): { day: string; month: string; year: string } {
  const d = new Date(`${iso}T00:00:00Z`);
  return { day: String(d.getUTCDate()), month: short.format(d), year: String(d.getUTCFullYear()) };
}
