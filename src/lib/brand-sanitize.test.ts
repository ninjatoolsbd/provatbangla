import { describe, expect, it } from "vitest";
import { hasForeignScript } from "@/lib/brand-sanitize";

describe("hasForeignScript", () => {
  it("accepts plain Bangla with Latin names and digits", () => {
    expect(hasForeignScript("ঢাকার বাতাসে দূষণের উল্লখযোগ্য অংশ, 2025")).toBe(false);
  });

  it("flags a Korean word mixed into a Bangla headline", () => {
    expect(hasForeignScript("ঢাকার বাতাসে দূষণের 상당 অংশ আসে")).toBe(true);
  });

  it("flags Chinese and Japanese characters", () => {
    expect(hasForeignScript("বাতাসে 污染 অংশ")).toBe(true);
    expect(hasForeignScript("বাতাসে です অংশ")).toBe(true);
  });

  it("treats empty text as clean", () => {
    expect(hasForeignScript("")).toBe(false);
  });
});
