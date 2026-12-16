import { describe, expect, it } from "vitest";
import { guessStoryKind, parsePhotocardClassification, rotateTemplate } from "./photocard-choice";

describe("photocard choice", () => {
  it("statements get the quote card", () => {
    expect(guessStoryKind("দেশকে অশান্ত করতে দেওয়া হবে না, বললেন মন্ত্রী")).toBe("quote");
    expect(rotateTemplate("quote", "quote")).toBe("quote");
  });
  it("urgent incidents get a breaking design", () => {
    expect(guessStoryKind("ঢাকায় অগ্নিকাণ্ডে ৩ জন নিহত")).toBe("breaking");
  });
  it("rotation never repeats the last design", () => {
    for (let i = 0; i < 20; i++) expect(rotateTemplate("general", "split", i / 20)).not.toBe("split");
  });
  it("uses the real speaker on a quote card", () => {
    expect(parsePhotocardClassification('{"kind":"quote","speaker":"বুলবুল বাহার"}', "general"))
      .toEqual({ kind: "quote", speaker: "বুলবুল বাহার" });
  });
  it("never credits the newspaper or an unknown speaker", () => {
    expect(parsePhotocardClassification('{"kind":"quote","speaker":"প্রভাতবাংলা"}', "general").speaker).toBeNull();
    expect(parsePhotocardClassification("not usable JSON", "quote")).toEqual({ kind: "quote", speaker: null });
  });
});
