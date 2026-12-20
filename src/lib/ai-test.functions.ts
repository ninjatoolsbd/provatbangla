import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { testAiKey } from "./ai-providers.server";
import { requireCloudAuth } from "./cloud-auth.middleware";
import { TEXT_AI_SECRET_NAMES } from "./text-ai-config";

export const getTextAiConfigFn = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    const { getTextAiConfiguration, assertTextAiAdmin } = await import("./ai-providers.server");
    assertTextAiAdmin(data, error);
    return getTextAiConfiguration();
  });

export const testSavedTextAiKeyFn = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .inputValidator((input: unknown) => z.object({ secretName: z.enum(["OPENROUTER_API_KEY_1", "OPENROUTER_API_KEY_2", "GROQ_API_KEY_1", "GROQ_API_KEY_2"]) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    const { testSavedTextAiKey, assertTextAiAdmin } = await import("./ai-providers.server");
    assertTextAiAdmin(isAdmin, error);
    return testSavedTextAiKey(data.secretName);
  });

export const testAiKeyFn = createServerFn({ method: "POST" })
  .inputValidator((data) => 
    z.object({ 
      provider: z.enum(["openrouter", "groq", "cloudflare", "pollinations"]),
      key: z.string().min(1),
      extra: z.string().optional(),
    }).parse(data)
  )
  .handler(async ({ data }) => {
    if (data.provider === "cloudflare" || data.provider === "pollinations") {
      const { testImageAiKey } = await import("./ai-providers.server");
      return await testImageAiKey(data.provider, data.key, data.extra);
    }
    return await testAiKey(data.provider, data.key);
  });
