/** Fixed text AI priority. Values are read only from encrypted server secrets. */
import { TEXT_AI_PROVIDERS, TEXT_AI_SECRET_NAMES, type ProviderName, type TextAiSecretName } from "./text-ai-config";
export type { ProviderName } from "./text-ai-config";
export type TextResult = { text: string; provider: ProviderName };

export function assertTextAiAdmin(isAdmin: boolean | null, error: unknown): void {
  if (error || !isAdmin) throw new Error("শুধু অ্যাডমিন এই সুবিধা ব্যবহার করতে পারবেন।");
}

type RequestOptions = { key: string; system: string; prompt: string; json?: boolean };

function extractJsonBlock(raw: string) {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) return raw.trim();
  return raw.slice(start, end + 1).trim().replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
}

async function requestJson(url: string, headers: Record<string, string>, body: object, provider: string) {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body), signal: AbortSignal.timeout(60000), redirect: "manual",
    });
  } catch {
    // Never propagate upstream errors: they may contain a URL, header or key.
    throw new Error(`${provider}: সংযোগ ব্যর্থ বা সময় শেষ`);
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`${provider}: HTTP ${response.status}`);
  }
  try { return await response.json(); }
  catch { throw new Error(`${provider}: উত্তর পড়া যায়নি`); }
}

async function geminiApi(opts: RequestOptions) {
  const models = ["gemini-flash-latest", "gemini-3.6-flash", "gemini-2.5-flash", "gemini-pro-latest"];
  for (const model of models) {
    for (const version of ["v1beta", "v1"]) {
      try {
        const data = await requestJson(
          `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent`,
          { "x-goog-api-key": opts.key },
          { contents: [{ role: "user", parts: [{ text: `${opts.system}\n\n${opts.prompt}` }] }],
            generationConfig: { temperature: 0.5, maxOutputTokens: 8192, ...(opts.json ? { responseMimeType: "application/json" } : {}) } },
          "Gemini",
        );
        if (data.candidates?.[0]?.finishReason === "SAFETY") throw new Error("Gemini: নিরাপত্তাজনিত বাধা");
        const text = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("") ?? "";
        if (!text.trim()) throw new Error("Gemini: খালি উত্তর");
        return text;
      } catch (error) {
        if (error instanceof Error && error.message === "Gemini: HTTP 404") continue;
        throw error;
      }
    }
  }
  throw new Error("Gemini: মডেল পাওয়া যায়নি");
}

async function runTextProvider(provider: ProviderName, opts: RequestOptions): Promise<string> {
  if (provider === "gemini") return geminiApi(opts);
  const config = TEXT_AI_PROVIDERS.find(item => item.name === provider);
  if (!config || !("baseUrl" in config)) throw new Error("অজানা AI প্রোভাইডার");
  const data = await requestJson(`${config.baseUrl}/chat/completions`, {
    Authorization: `Bearer ${opts.key}`,
    ...(provider === "openrouter" ? { "HTTP-Referer": "https://provatbangla.com", "X-Title": "ProvatBangla News Editor" } : {}),
  }, {
    model: config.model,
    messages: [
      { role: "system", content: `${opts.system}${opts.json ? "\nReturn only a valid JSON object, without markdown." : ""}` },
      { role: "user", content: opts.prompt },
    ],
    ...(provider === "openrouter" && opts.json ? { response_format: { type: "json_object" } } : {}),
    ...(provider === "groq" ? { temperature: 0.7 } : {}),
  }, config.label);
  const text = data.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new Error(`${config.label}: খালি উত্তর`);
  return text;
}

export function getTextAiConfiguration() {
  return TEXT_AI_PROVIDERS.map(provider => ({
    name: provider.name,
    label: provider.label,
    model: provider.model,
    keys: provider.secretNames.map(secretName => ({ secretName, configured: Boolean(process.env[secretName]?.trim()) })),
  }));
}

export async function generateTextWithFallback(args: {
  system: string;
  prompt: string;
  json?: boolean;
  /** Legacy callers may supply this, but must not reorder the fixed queue. */
  preferred?: ProviderName | "auto" | undefined;
}): Promise<TextResult> {
  const json = args.json ?? false;
  const queue = TEXT_AI_PROVIDERS.map(provider => ({
    ...provider,
    keys: provider.secretNames.map(name => process.env[name]?.trim()).filter((key): key is string => Boolean(key)),
  })).filter(provider => provider.keys.length > 0);
  if (!queue.length) throw new Error("কোনো AI প্রোভাইডার কনফিগার করা নেই (Gemini, FreeModel, Token Router, OpenRouter, Groq)।");
  const errors: string[] = [];
  for (const provider of queue) {
    for (const [index, key] of provider.keys.entries()) {
      try {
        const rawText = await runTextProvider(provider.name, { key, system: args.system, prompt: args.prompt, json });
        let processedText = json ? extractJsonBlock(rawText) : rawText.trim();
        // Always try to parse and fix if it's supposed to be JSON
        if (json) {
          try {
            JSON.parse(processedText);
          } catch (e) {
            // Robust cleaning for literal newlines and unescaped quotes inside JSON strings
            let fixedText = "";
            let inString = false;
            let escaped = false;
            for (let i = 0; i < processedText.length; i++) {
              const char = processedText[i];
              if (char === '"' && !escaped) {
                inString = !inString;
                fixedText += char;
              } else if (inString && !escaped && char === '"') {
                // This shouldn't happen with inString toggle but double check
                fixedText += "'";
              } else if (inString && (char === '\n' || char === '\r')) {
                fixedText += "\\n";
              } else {
                fixedText += char;
              }
              escaped = char === "\\" && !escaped;
            }

            // Remove trailing commas before closing braces/brackets
            fixedText = fixedText.replace(/,\s*([}\]])/g, "$1").trim();
            
            // Try one more time to fix common quote issues if it still fails
            try {
              JSON.parse(fixedText);
              processedText = fixedText;
            } catch (innerE) {
              // If it still fails, it might be due to unescaped double quotes in the content
              // We'll try to replace content field specifically with a safer version
              fixedText = fixedText.replace(/"content"\s*:\s*"(.*)"\s*,\s*"seo_title"/s, (m, content) => {
                const safeContent = content.replace(/"/g, "'");
                return `"content":"${safeContent}","seo_title"`;
              });
              
              try {
                JSON.parse(fixedText);
                processedText = fixedText;
              } catch (lastE) {
                console.warn("AI returned invalid JSON; trying the next configured key");
              }
            }
          }
        }
        
        if (json) JSON.parse(processedText);
        return { text: processedText, provider: provider.name };
      } catch (error) {
        // Only include sanitized status errors, never keys or provider response bodies.
        const message = error instanceof SyntaxError ? "সঠিক JSON পাওয়া যায়নি" : error instanceof Error ? error.message : "সংযোগ ব্যর্থ";
        errors.push(`${provider.label} #${index + 1}: ${message}`);
      }
    }
  }
  throw new Error(`সব AI প্রোভাইডার ব্যর্থ হয়েছে — ${errors.join(" | ")}`);
}

export async function testAiKey(provider: ProviderName, key: string): Promise<{ success: boolean; message: string }> {
  try {
    await runTextProvider(provider, { key, system: "You are a test assistant.", prompt: "Reply only OK." });
    return { success: true, message: "সংযোগ সফল" };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "সংযোগ ব্যর্থ" };
  }
}

export async function testSavedTextAiKey(secretName: TextAiSecretName) {
  if (!TEXT_AI_SECRET_NAMES.includes(secretName)) throw new Error("অজানা AI কী");
  const provider = TEXT_AI_PROVIDERS.find(item => (item.secretNames as readonly string[]).includes(secretName));
  const key = process.env[secretName]?.trim();
  if (!provider || !key) return { success: false, message: "কী সংরক্ষিত নেই" };
  return testAiKey(provider.name, key);
}

export async function testImageAiKey(provider: string, key: string, extra?: string): Promise<{ success: boolean; message: string }> {
  const testPrompt = "A small red apple on a white background, minimalist style.";
  try {
    if (provider === "cloudflare") {
      const accountId = extra || "0d889fc022ab5086c334140058a43637";
      const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/black-forest-labs/flux-1-schnell`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}` },
        body: JSON.stringify({ prompt: testPrompt }),
      });
      if (!res.ok) throw new Error(`Cloudflare Error: ${res.status}`);
      return { success: true, message: "সংযুক্ত হয়েছে: Cloudflare Flux OK" };
    }
    
    if (provider === "pollinations") {
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(testPrompt)}?nologo=true&private=true&model=flux`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
      if (!res.ok) throw new Error(`Pollinations Error: ${res.status}`);
      return { success: true, message: "সংযুক্ত হয়েছে: Pollinations Flux OK" };
    }

    return { success: false, message: "অজানা ইমেজ প্রোভাইডার" };
  } catch (e) {
    return { success: false, message: `ব্যর্থ হয়েছে: ${e instanceof Error ? e.message : String(e)}` };
  }
}
