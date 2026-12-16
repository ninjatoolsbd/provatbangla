import { describe, expect, it } from "vitest";

import { newsArticleLd, SITE_NAME } from "./seo";

const article = {
  url: "https://provatbangla.com/post/example",
  headline: "পরীক্ষার শিরোনাম",
};

describe("newsArticleLd author", () => {
  it("credits a real author by name", () => {
    expect(newsArticleLd({ ...article, author: "রহমত আলী" }).author).toEqual({
      "@type": "Person",
      name: "রহমত আলী",
    });
  });

  it("never credits a login handle as a person", () => {
    expect(newsArticleLd({ ...article, author: "rahmotali836" }).author).toEqual({
      "@type": "Organization",
      name: SITE_NAME,
      url: "https://provatbangla.com/",
    });
  });

  it.each(["প্রভাতবাংলা ডেস্ক", "নিজস্ব প্রতিবেদক"])("marks %s as an organization", (author) => {
    expect(newsArticleLd({ ...article, author }).author).toEqual({
      "@type": "Organization",
      name: SITE_NAME,
      url: "https://provatbangla.com/",
    });
  });
});
