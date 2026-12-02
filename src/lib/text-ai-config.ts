/** Public configuration only; credential values must stay server-side. */
export const TEXT_AI_PROVIDERS = [
  { name: "gemini", label: "Gemini", secretNames: ["GEMINI_API_KEY_1", "GEMINI_API_KEY_2"], model: "gemini-flash-latest" },
  { name: "freemodel", label: "FreeModel", secretNames: ["FREEMODEL_API_KEY"], model: "deepseek-v4.1-flash-1017", baseUrl: "https://freemodel.in/v1" },
  { name: "tokenrouter", label: "Token Router", secretNames: ["TOKENROUTER_API_KEY"], model: "deepseek/deepseek-v4.1-flash-1017-free", baseUrl: "https://api.tokenrouter.com/v1" },
  { name: "openrouter", label: "OpenRouter", secretNames: ["OPENROUTER_API_KEY_1", "OPENROUTER_API_KEY_2"], model: "meta-llama/llama-3.3-70b-instruct", baseUrl: "https://openrouter.ai/api/v1" },
  { name: "groq", label: "Groq", secretNames: ["GROQ_API_KEY_1", "GROQ_API_KEY_2"], model: "llama-3.3-70b-versatile", baseUrl: "https://api.groq.com/openai/v1" },
] as const;

export type ProviderName = (typeof TEXT_AI_PROVIDERS)[number]["name"];
export type TextAiSecretName = (typeof TEXT_AI_PROVIDERS)[number]["secretNames"][number];
export const TEXT_AI_SECRET_NAMES: readonly TextAiSecretName[] = TEXT_AI_PROVIDERS.flatMap(provider => [...provider.secretNames]);