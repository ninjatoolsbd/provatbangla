import { describe, expect, it } from "vitest";
import { bylineName, DEFAULT_BYLINE } from "./byline";

describe("bylineName", () => {
  it("keeps a real name", () => expect(bylineName("রহমত আলী", "rahmotali836@gmail.com")).toBe("রহমত আলী"));
  it("never shows the login username", () => expect(bylineName("rahmotali836", "rahmotali836@gmail.com")).toBe(DEFAULT_BYLINE));
  it("rejects a bare imported Latin handle", () => expect(bylineName("Bulbul")).toBe(DEFAULT_BYLINE));
  it("never shows an email", () => expect(bylineName(null, "a@b.com")).toBe(DEFAULT_BYLINE));
});
