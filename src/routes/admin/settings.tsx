import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Loader2, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { fetchSettings, saveSetting } from "@/lib/cms";
import { useServerFn } from "@tanstack/react-start";
import { getTextAiConfigFn, testAiKeyFn, testSavedTextAiKeyFn } from "@/lib/ai-test.functions";
import { TEXT_AI_PROVIDERS, type TextAiSecretName } from "@/lib/text-ai-config";


export const Route = createFileRoute("/admin/settings")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "সেটিংস — প্রভাতবাংলা অ্যাডমিন" },
      { name: "description", content: "সাইটের নাম, স্লোগান, যোগাযোগ ও সোশ্যাল লিংক সেটিংস।" },
      { property: "og:title", content: "সেটিংস — প্রভাতবাংলা অ্যাডমিন" },
      { property: "og:description", content: "অ্যাডমিন অ্যাকাউন্ট ও সাইট কনফিগারেশন।" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SettingsPage,
});

const settingFields: { key: string; label: string; textarea?: boolean; section?: string }[] = [
  { key: "site_name", label: "সাইটের নাম", section: "site" },
  { key: "tagline", label: "স্লোগান", section: "site" },
  { key: "description", label: "সাইট বর্ণনা (SEO)", textarea: true, section: "site" },
  { key: "editor_name", label: "সম্পাদকের নাম", section: "site" },
  { key: "contact_email", label: "যোগাযোগ ইমেইল", section: "site" },
  { key: "contact_phone", label: "যোগাযোগ ফোন", section: "site" },
  { key: "address", label: "ঠিকানা", textarea: true, section: "site" },
  { key: "facebook_url", label: "ফেসবুক লিংক", section: "site" },
  { key: "youtube_url", label: "ইউটিউব লিংক", section: "site" },
  { key: "twitter_url", label: "এক্স (টুইটার) লিংক", section: "site" },
  
  // Image service settings are independent from encrypted text-AI secrets.
  { key: "CLOUDFLARE_API_TOKEN", label: "Cloudflare API Token (Image)", section: "ai" },
  { key: "CLOUDFLARE_ACCOUNT_ID", label: "Cloudflare Account ID", section: "ai" },
  { key: "POLLINATIONS_API_KEY", label: "Pollinations API Key (Optional)", section: "ai" },
];

function SettingsPage() {
  const { email, userId, isAdmin } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const settings = useQuery({ queryKey: ["cms", "site_settings"], queryFn: fetchSettings });
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState<Record<string, boolean>>({});
  const [testResults, setTestResults] = useState<Record<string, { success: boolean; message: string } | null>>({});
  const testAiKey = useServerFn(testAiKeyFn);
  const getTextAiConfig = useServerFn(getTextAiConfigFn);
  const testSavedKey = useServerFn(testSavedTextAiKeyFn);
  const textAiConfig = useQuery({
    queryKey: ["admin", "text-ai-config"],
    queryFn: () => getTextAiConfig(),
    enabled: isAdmin,
  });

  const runSavedTest = async (secretName: TextAiSecretName) => {
    setTesting(prev => ({ ...prev, [secretName]: true }));
    setTestResults(prev => ({ ...prev, [secretName]: null }));
    try {
      const result = await testSavedKey({ data: { secretName } });
      setTestResults(prev => ({ ...prev, [secretName]: result }));
    } catch {
      setTestResults(prev => ({ ...prev, [secretName]: { success: false, message: "সংযোগ পরীক্ষা করা যায়নি" } }));
    } finally {
      setTesting(prev => ({ ...prev, [secretName]: false }));
    }
  };


  useEffect(() => {
    if (settings.data) setForm(settings.data);
  }, [settings.data]);

  const save = async () => {
    setSaving(true);
    try {
      for (const f of settingFields) {
        await saveSetting(f.key, form[f.key] ?? "");
      }
      toast.success("সেটিংস সেভ হয়েছে");
      void qc.invalidateQueries({ queryKey: ["cms", "site_settings"] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "সেভ করা যায়নি");
    } finally {
      setSaving(false);
    }
  };

  const runTest = async (key: string, provider: string, apiValue: string) => {
    if (!apiValue) {
      toast.error("প্রথমে কী লিখুন");
      return;
    }

    const extra = (key === "CLOUDFLARE_API_TOKEN") ? form["CLOUDFLARE_ACCOUNT_ID"] : undefined;


    // Handle Gemini keys (either single from the new fields or legacy multiple)
    const keysToTest = provider.startsWith("gemini") 
      ? apiValue.split(",").map(k => k.trim()).filter(Boolean)
      : [apiValue.trim()];

    setTesting({ ...testing, [key]: true });
    setTestResults({ ...testResults, [key]: null });

    try {
      let allSuccess = true;
      let combinedMessage = "";

      for (const k of keysToTest) {
        const res = await testAiKey({ 
          data: { 
            provider: provider as any, 
            key: k,
            extra
          } 
        });
        if (!res.success) allSuccess = false;
        combinedMessage += res.message + "\n";
      }

      setTestResults(prev => ({ 
        ...prev, 
        [key]: { success: allSuccess, message: combinedMessage.trim() } 
      }));
      
      if (allSuccess) toast.success(`${provider.toUpperCase()} কানেকশন সফল`);
      else toast.error(`${provider.toUpperCase()} কানেকশন ব্যর্থ`);
    } catch (e) {
      setTestResults(prev => ({ 
        ...prev, 
        [key]: { success: false, message: "Error calling test function" } 
      }));
    } finally {
      setTesting(prev => ({ ...prev, [key]: false }));
    }
  };

  const input = "w-full border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary";


  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="font-display text-[22px] font-bold text-primary">সেটিংস</h1>

      <div className="space-y-6">
        {/* সাইট তথ্য */}
        <div className="space-y-3 border border-border bg-background p-4">
          <h2 className="font-display text-base font-bold">সাইট তথ্য</h2>
          {settingFields.filter(f => f.section === "site").map((f) => (
            <label key={f.key} className="block">
              <span className="mb-1 block text-xs text-muted-foreground">{f.label}</span>
              {f.textarea ? (
                <textarea
                  rows={3}
                  className={input}
                  value={form[f.key] ?? ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              ) : (
                <input
                  className={input}
                  value={form[f.key] ?? ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              )}
            </label>
          ))}
        </div>

        <section className="space-y-3 border-t border-border py-4" aria-label="টেক্সট AI">
          <h2 className="font-display text-base font-bold text-primary">টেক্সট AI</h2>
          {textAiConfig.isError && <p className="text-sm text-destructive">কী সংরক্ষণের অবস্থা পাওয়া যায়নি</p>}
          {TEXT_AI_PROVIDERS.map((provider, providerIndex) => (
            <div key={provider.name} className="space-y-2 border-b border-border pb-3">
              <h3 className="text-sm font-bold">{providerIndex + 1}. {provider.label}</h3>
              <p className="break-all text-xs text-muted-foreground">{provider.model}</p>
              {provider.secretNames.map((secretName, keyIndex) => {
                const configured = textAiConfig.data?.find(item => item.name === provider.name)?.keys.find(item => item.secretName === secretName)?.configured;
                const result = testResults[secretName];
                return (
                  <div key={secretName} className="space-y-1">
                    <div className="flex min-h-9 items-center justify-between gap-3">
                      <span className="text-xs">কী {keyIndex + 1} — {textAiConfig.isPending ? "লোড হচ্ছে…" : configured ? "সংরক্ষিত" : "সংরক্ষিত নেই"}</span>
                      <Button type="button" variant="ghost" size="sm" aria-label={`${provider.label} কী ${keyIndex + 1} পরীক্ষা`} disabled={!configured || testing[secretName]} onClick={() => void runSavedTest(secretName)}>
                        {testing[secretName] ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                        পরীক্ষা
                      </Button>
                    </div>
                    {result && <p role="status" className={`text-xs ${result.success ? "text-primary" : "text-destructive"}`}>{result.message}</p>}
                  </div>
                );
              })}
            </div>
          ))}
        </section>

        {/* Image API Keys */}
        <div className="space-y-3 border border-border bg-background p-4">
          <h2 className="font-display text-base font-bold text-primary">ছবির AI</h2>
          {settingFields.filter(f => f.section === "ai").map((f) => {
            const fieldKey = f.key || "";
            const provider = fieldKey.toLowerCase().includes("gemini") ? "gemini" : (fieldKey.split("_")[0]?.toLowerCase() || "");
            const result = testResults[fieldKey];
            
            return (
              <div key={fieldKey} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-bold">{f.label}</span>
                  <button
                    onClick={() => void runTest(fieldKey, provider, form[fieldKey] ?? "")}
                    disabled={!!testing[fieldKey] || !form[fieldKey]}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary hover:opacity-80 disabled:opacity-30"
                  >
                    {testing[fieldKey] ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Play className="h-2.5 w-2.5 fill-current" />
                    )}
                    টেস্ট করুন
                  </button>
                </div>
                {f.textarea ? (
                  <textarea
                    rows={2}
                    className={input}
                    value={form[fieldKey] ?? ""}
                    onChange={(e) => setForm({ ...form, [fieldKey]: e.target.value })}
                    placeholder={`${f.label} এখানে দিন...`}
                  />
                ) : (
                  <input
                    type="password"
                    className={input}
                    value={form[fieldKey] ?? ""}
                    onChange={(e) => setForm({ ...form, [fieldKey]: e.target.value })}
                    placeholder={`${f.label} এখানে দিন...`}
                  />
                )}
                {result && (
                  <div className={`text-[10px] p-2 border ${result.success ? 'bg-green-500/5 border-green-500/20 text-green-600' : 'bg-red-500/5 border-red-500/20 text-red-600'} whitespace-pre-wrap`}>
                    {result.message}
                  </div>
                )}
              </div>
            );
          })}

        </div>

        <Button className="w-full sm:w-auto" onClick={() => void save()} disabled={saving}>
          {saving ? "সেভ হচ্ছে…" : "সব সেটিংস সেভ করুন"}
        </Button>
      </div>

      <div className="border border-border bg-background p-4">
        <h2 className="font-display text-base font-bold">অ্যাকাউন্ট</h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">ইমেইল</dt>
            <dd className="truncate font-medium">{email}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">ইউজার আইডি</dt>
            <dd className="truncate font-mono text-xs">{userId}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">রোল</dt>
            <dd className="font-medium">{isAdmin ? "অ্যাডমিন" : "অথর"}</dd>
          </div>
        </dl>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={async () => {
            await supabase.auth.signOut();
            void navigate({ to: "/auth", search: { mode: "login" } });
          }}
        >
          লগআউট
        </Button>
      </div>

      <div className="border border-border bg-background p-4">
        <h2 className="font-display text-base font-bold">কনফিগারেশন</h2>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          <li>ডেটাবেস ও অথ: নিজস্ব Supabase প্রজেক্ট</li>
          <li>ছবি স্টোরেজ: Cloudflare R2 (প্রক্সি সহ)</li>
          <li>AI প্রোভাইডার: Gemini → FreeModel → Token Router → OpenRouter → Groq; Lovable AI বন্ধ</li>
        </ul>
      </div>
    </div>
  );
}
