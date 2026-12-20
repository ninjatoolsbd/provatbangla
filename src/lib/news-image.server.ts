const BUCKET = "news-images";

async function fromPollinations(prompt: string) {
  const { fetchSettings } = await import("./cms");
  const settings = (await fetchSettings().catch(() => ({}))) as Record<string, string>;
  const key = settings["POLLINATIONS_API_KEY"] || process.env["POLLINATIONS_API_KEY"];
  // Pollinations Flux usually works via simple URL or fetch
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?nologo=true&private=true&enhance=false&model=flux`;
  const res = await fetch(url, {
    headers: key ? { Authorization: `Bearer ${key}` } : {},
  });
  if (!res.ok) return null;
  return url; // Returns the direct URL
}

export async function generateNewsImage(prompt: string): Promise<string | null> {
  const fullPrompt = `${prompt} -- Real-life professional news photography, shot on 35mm lens, f/2.8, sharp focus, natural daylight, authentic atmosphere, 8k resolution, cinematic, realistic skin textures, high detail, no text, no blur, editorial style. If the subject is a famous person (e.g. Cristiano Ronaldo), depict them accurately. If the scene is set in Bangladesh, use authentic local details.`;
  return fromPollinations(fullPrompt).catch(() => null);
}

export const NEWS_IMAGE_BUCKET = BUCKET;
