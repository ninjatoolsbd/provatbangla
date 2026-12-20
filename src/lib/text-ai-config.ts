/** Public configuration only; credential values must stay server-side. */
export const TEXT_AI_PROVIDERS = [
  { name: "openrouter", label: "OpenRouter", secretNames: ["OPENROUTER_API_KEY_1", "OPENROUTER_API_KEY_2"], model: "meta-llama/llama-3.3-70b-instruct", baseUrl: "https://openrouter.ai/api/v1" },
  { name: "groq", label: "Groq", secretNames: ["GROQ_API_KEY_1", "GROQ_API_KEY_2"], model: "qwen/qwen3.8-27b", baseUrl: "https://api.groq.com/openai/v1" },
] as const;

export type ProviderName = (typeof TEXT_AI_PROVIDERS)[number]["name"];
export type TextAiSecretName = (typeof TEXT_AI_PROVIDERS)[number]["secretNames"][number];
export const TEXT_AI_SECRET_NAMES: readonly TextAiSecretName[] = TEXT_AI_PROVIDERS.flatMap(provider => [...provider.secretNames]);