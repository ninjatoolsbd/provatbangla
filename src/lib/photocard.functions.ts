import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireCloudAuth } from "@/lib/cloud-auth.middleware";
import { guessStoryKind, type StoryKind } from "./photocard-choice";

/** AI reads the story and decides which kind of photocard fits; falls back to keyword rules. */
export const classifyPhotocardStory = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .inputValidator((d: unknown) => z.object({ title: z.string().min(1).max(500), excerpt: z.string().max(2000).default("") }).parse(d))
  .handler(async ({ data }): Promise<{ kind: StoryKind; source: "ai" | "rules" }> => {
    const fallback = guessStoryKind(data.title);
    try {
      const { generateTextWithFallback } = await import("./ai-providers.server");
      const { text } = await generateTextWithFallback({
        system: "তুমি একজন সংবাদ সম্পাদক। সংবাদের ধরন যাচাই করে শুধু একটি শব্দ লেখো: quote, breaking অথবা general।",
        prompt: `নিয়ম:
- quote: শিরোনাম/মূল বিষয় কোনো ব্যক্তির সরাসরি বক্তব্য বা মন্তব্য (উদ্ধৃতি)।
- breaking: সদ্য ঘটা জরুরি ঘটনা — দুর্ঘটনা, হামলা, মৃত্যু, অগ্নিকাণ্ড, দুর্যোগ, গ্রেপ্তার।
- general: বাকি সব।
বিষয়বস্তু যাচাই করে সিদ্ধান্ত নাও; শুধু শিরোনামের শব্দ দেখে নয়।

শিরোনাম: ${data.title}
সারাংশ: ${data.excerpt || "(নেই)"}

উত্তর:`,
      });
      const word = text.trim().toLowerCase().match(/quote|breaking|general/)?.[0] as StoryKind | undefined;
      return word ? { kind: word, source: "ai" } : { kind: fallback, source: "rules" };
    } catch (e) {
      console.error("photocard classify failed:", e instanceof Error ? e.message : e);
      return { kind: fallback, source: "rules" };
    }
  });
