// Shared head helpers so every public page names its own address and share image.
export const SITE_URL = "https://provatbangla.com";
export const SITE_NAME = "প্রভাতবাংলা";
export const DEFAULT_SHARE_IMAGE = `${SITE_URL}/og-default.jpg`;
export const SITE_LOGO = `${SITE_URL}/logo.jpg`;

export function pageUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

/** og:url plus the default 1200x630 share image, for pages without a photo of their own. */
export function pageSeoMeta(path: string) {
  return [
    { property: "og:url", content: pageUrl(path) },
    { property: "og:image", content: DEFAULT_SHARE_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:image", content: DEFAULT_SHARE_IMAGE },
  ];
}

export function canonicalLinks(path: string) {
  return [{ rel: "canonical", href: pageUrl(path) }];
}

export function jsonLdScript(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const PUBLISHER_LD = {
  "@type": "NewsMediaOrganization",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: SITE_LOGO, width: 480, height: 240 },
};

export function newsArticleLd(a: {
  url: string;
  headline: string;
  description?: string | undefined;
  image?: string | null | undefined;
  datePublished?: string | null | undefined;
  dateModified?: string | null | undefined;
  author?: string | null | undefined;
  section?: string | null | undefined;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": a.url },
    headline: a.headline.slice(0, 110),
    ...(a.description ? { description: a.description } : {}),
    ...(a.image ? { image: [a.image] } : {}),
    ...(a.datePublished ? { datePublished: a.datePublished } : {}),
    ...(a.dateModified || a.datePublished ? { dateModified: a.dateModified || a.datePublished } : {}),
    // Login handles and newsroom labels are not a person's name.
    author: a.author && !/^[a-z0-9._-]+$/i.test(a.author.trim()) && !/(?:^|\s)(?:ডেস্ক|প্রতিবেদক)$/.test(a.author.trim())
      ? { "@type": "Person", name: a.author.trim() }
      : { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: PUBLISHER_LD,
    ...(a.section ? { articleSection: a.section } : {}),
    inLanguage: "bn",
  };
}
