import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { testAiKey } from "./ai-providers.server";
import { requireCloudAuth } from "./cloud-auth.middleware";
import { TEXT_AI_SECRET_NAMES } from "./text-ai-config";

export const getTextAiConfigFn = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || !data) throw new Error("শুধু অ্যাডমিন এই সুবিধা ব্যবহার করতে পারবেন।");
    const { getTextAiConfiguration } = await import("./ai-providers.server");
    return getTextAiConfiguration();
  });

export const testSavedTextAiKeyFn = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .inputValidator((input: unknown) => z.object({ secretName: z.enum(["GEMINI_API_KEY_1", "GEMINI_API_KEY_2", "FREEMODEL_API_KEY", "TOKENROUTER_API_KEY", "OPENROUTER_API_KEY_1", "OPENROUTER_API_KEY_2", "GROQ_API_KEY_1", "GROQ_API_KEY_2"]) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || !isAdmin) throw new Error("শুধু অ্যাডমিন এই সুবিধা ব্যবহার করতে পারবেন।");
    if (!TEXT_AI_SECRET_NAMES.includes(data.secretName)) throw new Error("অজানা AI কী");
    const { testSavedTextAiKey } = await import("./ai-providers.server");
    return testSavedTextAiKey(data.secretName);
  });

export const testAiKeyFn = createServerFn({ method: "POST" })
  .inputValidator((data) => 
    z.object({ 
      provider: z.enum(["gemini", "openrouter", "groq", "cloudflare", "pollinations"]),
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
