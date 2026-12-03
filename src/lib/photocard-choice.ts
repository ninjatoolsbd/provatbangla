import type { TemplateId } from "./photocard-render";

/** Templates that fit each kind of story; AI or heuristics pick the kind, rotation picks within it. */
export const TEMPLATES_BY_KIND: Record<"quote" | "breaking" | "general", TemplateId[]> = {
  quote: ["quote"],
  breaking: ["breaking", "rtv"],
  general: ["split", "classic", "bottombar", "overlay", "prothomalo"],
};
export type StoryKind = keyof typeof TEMPLATES_BY_KIND;

const QUOTE_RE = /[“”"‘’']|বললেন|বলেন|বলেছেন|মন্তব্য|দাবি করেন|জানান|জানিয়েছেন|অভিযোগ করেন|আহ্বান জানান|:\s*\S/;
const BREAKING_RE = /ব্রেকিং|জরুরি|নিহত|আহত|বিস্ফোরণ|অগ্নিকাণ্ড|আগুন|ভূমিকম্প|দুর্ঘটনা|গ্রেপ্তার|হামলা|সংঘর্ষ|মৃত্যু/;

export function guessStoryKind(title: string): StoryKind {
  if (QUOTE_RE.test(title)) return "quote";
  if (BREAKING_RE.test(title)) return "breaking";
  return "general";
}

/** Next template for a kind, never repeating the previous card's template when another fits. */
export function rotateTemplate(kind: StoryKind, last: TemplateId | null, seed = Math.random()): TemplateId {
  const pool = TEMPLATES_BY_KIND[kind];
  const options = pool.length > 1 ? pool.filter((t) => t !== last) : pool;
  return options[Math.floor(seed * options.length) % options.length]!;
}
