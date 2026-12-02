import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./cms", () => ({ fetchSettings: async () => ({}) }));

import { generateTextWithFallback, testImageAiKey, getTextAiConfiguration, testSavedTextAiKey } from "./ai-providers.server";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { TEXT_AI_SECRET_NAMES } from "./text-ai-config";

function configureExternalKeys(groq = "") {
  for (const name of [...TEXT_AI_SECRET_NAMES, "GEMINI_API_KEY", "GEMINI_API_KEY_3", "GEMINI_API_KEY_4", "GEMINI_API_KEY_5", "OPENROUTER_API_KEY", "GROQ_API_KEY"]) vi.stubEnv(name, "");
  vi.stubEnv("GROQ_API_KEY_1", groq);
  vi.stubEnv("LOVABLE_API_KEY", "test-only-unused-key");
}
beforeEach(() => configureExternalKeys());

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Lovable-credit AI is disabled", () => {
  it("does not fall back to Lovable when no external provider is configured", async () => {
    configureExternalKeys();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).rejects.toThrow("কোনো AI প্রোভাইডার");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("stops after external provider failure instead of spending Lovable credits", async () => {
    configureExternalKeys("test-groq-key");
    const fetchMock = vi.fn().mockResolvedValue(new Response("Unavailable", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).rejects.toThrow("সব AI প্রোভাইডার ব্যর্থ");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.groq.com/openai/v1/chat/completions");
  });

  it("keeps external AI generation working", async () => {
    configureExternalKeys("test-groq-key");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: "External result" } }] })));
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).resolves.toEqual({ provider: "groq", text: "External result" });
  });

  it("blocks the legacy gateway adapter before making any request", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(() => createLovableAiGatewayProvider("test-only-unused-key")).toThrow("Lovable AI বন্ধ");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("removed image providers", () => {
  it.each(["leonardo", "ideogram"])("rejects %s without making an API request", async (provider) => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(testImageAiKey(provider, "test-unused-key")).resolves.toEqual({ success: false, message: "অজানা ইমেজ প্রোভাইডার" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("user-specified text AI queue", () => {
  it("tries Gemini twice, FreeModel, Token Router, OpenRouter twice, then Groq twice in exact order", async () => {
    for (const name of TEXT_AI_SECRET_NAMES) vi.stubEnv(name, `synthetic-${name}`);
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test", preferred: "groq" })).rejects.toThrow("সব AI প্রোভাইডার ব্যর্থ");
    expect(fetchMock.mock.calls.map(call => call[0])).toEqual([
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      "https://freemodel.in/v1/chat/completions",
      "https://api.tokenrouter.com/v1/chat/completions",
      "https://openrouter.ai/api/v1/chat/completions",
      "https://openrouter.ai/api/v1/chat/completions",
      "https://api.groq.com/openai/v1/chat/completions",
      "https://api.groq.com/openai/v1/chat/completions",
    ]);
  });

  it("uses the second Gemini key before advancing to another provider", async () => {
    vi.stubEnv("GEMINI_API_KEY_1", "synthetic-first");
    vi.stubEnv("GEMINI_API_KEY_2", "synthetic-second");
    vi.stubEnv("FREEMODEL_API_KEY", "synthetic-free");
    const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status: 429 }))
      .mockResolvedValueOnce(Response.json({ candidates: [{ content: { parts: [{ text: "বাংলা সংবাদ" }] } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).resolves.toEqual({ provider: "gemini", text: "বাংলা সংবাদ" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1]?.[1].headers["x-goog-api-key"]).toBe("synthetic-second");
  });

  it("uses FreeModel's documented DeepSeek model and stops on success", async () => {
    vi.stubEnv("FREEMODEL_API_KEY", "synthetic-free");
    vi.stubEnv("TOKENROUTER_API_KEY", "synthetic-token");
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: "বাংলা সংবাদ" } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).resolves.toEqual({ provider: "freemodel", text: "বাংলা সংবাদ" });
    expect(JSON.parse(fetchMock.mock.calls[0]?.[1].body).model).toBe("deepseek-v4.1-flash-1017");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("sends Token Router's exact requested model to chat/completions", async () => {
    vi.stubEnv("TOKENROUTER_API_KEY", "synthetic-token");
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: "বাংলা সংবাদ" } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).resolves.toEqual({ provider: "tokenrouter", text: "বাংলা সংবাদ" });
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.tokenrouter.com/v1/chat/completions");
    expect(JSON.parse(fetchMock.mock.calls[0]?.[1].body).model).toBe("deepseek/deepseek-v4.1-flash-1017-free");
  });

  it("uses the available Groq Qwen model instead of its removed Llama model", async () => {
    configureExternalKeys("synthetic-groq");
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: "বাংলা সংবাদ" } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await generateTextWithFallback({ system: "test", prompt: "test" });
    expect(JSON.parse(fetchMock.mock.calls[0]?.[1].body).model).toBe("qwen/qwen3.8-27b");
  });

  it.each(["OPENROUTER", "GROQ"])("rotates both %s keys on quota failure", async (provider) => {
    vi.stubEnv(`${provider}_API_KEY_1`, "synthetic-first");
    vi.stubEnv(`${provider}_API_KEY_2`, "synthetic-second");
    const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status: 429 }))
      .mockResolvedValueOnce(Response.json({ choices: [{ message: { content: "বাংলা সংবাদ" } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).resolves.toEqual({ provider: provider.toLowerCase(), text: "বাংলা সংবাদ" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1]?.[1].headers.Authorization).toBe("Bearer synthetic-second");
  });

  it("does not reuse retired legacy credentials", async () => {
    for (const name of ["GEMINI_API_KEY", "GEMINI_API_KEY_3", "OPENROUTER_API_KEY", "GROQ_API_KEY", "BLACKBOX_API_KEY"]) vi.stubEnv(name, "synthetic-retired");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test" })).rejects.toThrow("কোনো AI প্রোভাইডার");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("falls back after an invalid JSON answer", async () => {
    vi.stubEnv("FREEMODEL_API_KEY", "synthetic-free");
    vi.stubEnv("TOKENROUTER_API_KEY", "synthetic-token");
    const fetchMock = vi.fn().mockResolvedValueOnce(Response.json({ choices: [{ message: { content: "not JSON" } }] }))
      .mockResolvedValueOnce(Response.json({ choices: [{ message: { content: '{"title":"সংবাদ"}' } }] }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(generateTextWithFallback({ system: "test", prompt: "test", json: true })).resolves.toEqual({ provider: "tokenrouter", text: '{"title":"সংবাদ"}' });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("never includes credentials or echoed upstream bodies in errors", async () => {
    configureExternalKeys("synthetic-private-value");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("echo synthetic-private-value", { status: 401 })));
    const error = await generateTextWithFallback({ system: "test", prompt: "test" }).then(() => new Error("unexpected success"), error => error as Error);
    expect(error.message).toContain("HTTP 401");
    expect(error.message).not.toContain("synthetic-private-value");
  });

  it("exposes only boolean key status and tests saved keys without returning values", async () => {
    vi.stubEnv("GEMINI_API_KEY_1", "synthetic-private-value");
    const config = getTextAiConfiguration();
    expect(config[0]?.keys).toEqual([{ secretName: "GEMINI_API_KEY_1", configured: true }, { secretName: "GEMINI_API_KEY_2", configured: false }]);
    expect(JSON.stringify(config)).not.toContain("synthetic-private-value");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ candidates: [{ content: { parts: [{ text: "synthetic-private-value" }] } }] })));
    await expect(testSavedTextAiKey("GEMINI_API_KEY_1")).resolves.toEqual({ success: true, message: "সংযোগ সফল" });
  });
});
