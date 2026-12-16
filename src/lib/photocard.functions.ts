import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireCloudAuth } from "@/lib/cloud-auth.middleware";
import { guessStoryKind, parsePhotocardClassification, type StoryKind } from "./photocard-choice";

/** AI reads the story and decides which kind of photocard fits; falls back to keyword rules. */
export const classifyPhotocardStory = createServerFn({ method: "POST" })
  .middleware([requireCloudAuth])
  .inputValidator((d: unknown) => z.object({ title: z.string().min(1).max(500), excerpt: z.string().max(2000).default("") }).parse(d))
  .handler(async ({ data }): Promise<{ kind: StoryKind; speaker: string | null; source: "ai" | "rules" }> => {
    const fallback = guessStoryKind(data.title);
    try {
      const { generateTextWithFallback } = await import("./ai-providers.server");
      const { text } = await generateTextWithFallback({
        system: "তুমি একজন সংবাদ সম্পাদক। শুধু JSON উত্তর দাও; বক্তার নাম নিশ্চিত না হলে কখনো অনুমান করবে না।",
        prompt: `সংবাদের ধরন ও উক্তির বক্তা শনাক্ত করো:
- quote: শিরোনাম/মূল বিষয় কোনো ব্যক্তির সরাসরি বক্তব্য বা মন্তব্য (উদ্ধৃতি)। speaker হবে প্রকৃত বক্তার নাম বা পদবিসহ পরিচয়; পত্রিকার নাম নয়। বক্তা নিশ্চিত না হলে null।
- breaking: সদ্য ঘটা জরুরি ঘটনা — দুর্ঘটনা, হামলা, মৃত্যু, অগ্নিকাণ্ড, দুর্যোগ, গ্রেপ্তার। speaker হবে null।
- general: বাকি সব। speaker হবে null।
বিষয়বস্তু যাচাই করে সিদ্ধান্ত নাও; শুধু শিরোনামের শব্দ দেখে নয়।

শিরোনাম: ${JSON.stringify(data.title)}
সারাংশ: ${JSON.stringify(data.excerpt || "(নেই)")}

শুধু এই আকারে উত্তর দাও: {"kind":"quote","speaker":"বক্তার নাম"}; বক্তা না থাকলে speaker:null`,
      });
      const result = parsePhotocardClassification(text, fallback);
      return { ...result, source: "ai" };
    } catch (e) {
      console.error("photocard classify failed:", e instanceof Error ? e.message : e);
      return { kind: fallback, speaker: null, source: "rules" };
    }
  });
