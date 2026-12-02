import { describe, expect, it } from "vitest";
import { assertTextAiAdmin } from "./ai-providers.server";

describe("saved text AI credentials require administrator access", () => {
  it("rejects a non-admin role result", () => {
    expect(() => assertTextAiAdmin(false, null)).toThrow("শুধু অ্যাডমিন");
  });
  it("fails closed when the role check is unavailable", () => {
    expect(() => assertTextAiAdmin(null, new Error("unavailable"))).toThrow("শুধু অ্যাডমিন");
    expect(() => assertTextAiAdmin(true, new Error("unavailable"))).toThrow("শুধু অ্যাডমিন");
  });
  it("allows only a successful administrator role check", () => {
    expect(() => assertTextAiAdmin(true, null)).not.toThrow();
  });
});