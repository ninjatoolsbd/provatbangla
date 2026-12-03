import { describe, expect, it } from "vitest";
import { guessStoryKind, rotateTemplate } from "./photocard-choice";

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
});
