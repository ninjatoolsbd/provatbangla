export const DEFAULT_BYLINE = "নিজস্ব প্রতিবেদক";

/** Public byline: the person's chosen name, never an email or login username. */
export function bylineName(displayName?: string | null, email?: string | null): string {
  const name = (displayName ?? "").trim();
  const handle = (email ?? "").split("@")[0]?.trim().toLowerCase() ?? "";
  if (!name || name.includes("@") || /^[a-z0-9._-]+$/i.test(name) || (handle && name.toLowerCase() === handle)) return DEFAULT_BYLINE;
  return name;
}
