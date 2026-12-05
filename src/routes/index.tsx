import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FileSearch, Loader2, Zap } from "lucide-react";

import { AuditForm } from "@/components/consent/AuditForm";
import { Header } from "@/components/consent/Header";
import { Results } from "@/components/consent/Results";
import { TONE } from "@/components/consent/tone";
import { runAudit } from "@/lib/consent/engine";
import { GEMINI_KEY_STORAGE, enrichWithGemini } from "@/lib/consent/gemini";
import { PRESETS } from "@/lib/consent/presets";
import type { AuditInput, AuditResult, Lang, RiskLevel } from "@/lib/consent/types";

const TITLE = "ConsentGuard — Digital Consent & DPDP Privacy Risk Auditor";
const DESCRIPTION =
  "Check any app's permissions and privacy policy against India's DPDP Act, 2023. Get a risk score, plain-language findings in English, Kannada and Hindi, and a ready-to-send data erasure request.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMPTY_FORM: AuditInput = { appName: "", category: "finance", permissions: [], policy: "" };
const PRESET_HINT: Record<RiskLevel, string> = { high: "High risk", medium: "Medium risk", low: "Low risk" };
const MIN_ANALYZING_MS = 900;

function Index() {
  const [form, setForm] = useState<AuditInput>(EMPTY_FORM);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [runId, setRunId] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [apiKey, setApiKey] = useState("");
  const [ready, setReady] = useState(false);
  const latestRun = useRef(0);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setApiKey(window.localStorage.getItem(GEMINI_KEY_STORAGE) ?? "");
    } catch {
      // Storage can be blocked (private mode); the rule engine still works.
    }
    setReady(true);
  }, []);

  const saveKey = (key: string) => {
    setApiKey(key);
    try {
      if (key) window.localStorage.setItem(GEMINI_KEY_STORAGE, key);
      else window.localStorage.removeItem(GEMINI_KEY_STORAGE);
    } catch {
      // Keep the key for this visit only.
    }
  };

  const run = async (input: AuditInput) => {
    const id = latestRun.current + 1;
    latestRun.current = id;
    setAnalyzing(true);
    const base = runAudit(input);
    const [enriched] = await Promise.all([
      apiKey ? enrichWithGemini(input, base, apiKey) : Promise.resolve(null),
      new Promise((resolve) => window.setTimeout(resolve, MIN_ANALYZING_MS)),
    ]);
    if (id !== latestRun.current) return;
    setResult(enriched ?? base);
    setRunId(id);
    setAnalyzing(false);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header apiKey={apiKey} onSaveKey={saveKey} />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        <h1 className="sr-only">{TITLE}</h1>

        <section aria-labelledby="presets-heading" className="rounded-xl border bg-card p-4 shadow-xs">
          <h2
            id="presets-heading"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <Zap className="size-4 text-primary" aria-hidden="true" />
            Quick demo presets
            <span className="font-normal text-muted-foreground">— one click fills the form and runs the audit</span>
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {PRESETS.map((preset) => {
              const active = form.appName === preset.appName && form.policy === preset.policy;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    const next: AuditInput = {
                      appName: preset.appName,
                      category: preset.category,
                      permissions: [...preset.permissions],
                      policy: preset.policy,
                    };
                    setForm(next);
                    void run(next);
                  }}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 ${
                    active ? "border-primary bg-primary/5" : "bg-background hover:border-primary/50 hover:bg-accent"
                  }`}
                >
                  <span className="block text-sm font-semibold leading-snug text-foreground">{preset.label}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <span className={`size-2 rounded-full ${TONE[preset.expected].fill}`} aria-hidden="true" />
                    {PRESET_HINT[preset.expected]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <AuditForm value={form} onChange={setForm} onRun={() => void run(form)} analyzing={analyzing} ready={ready} />

          <div ref={resultsRef} className="scroll-mt-4" aria-live="polite">
            <h2 className="sr-only">Audit Results Dashboard</h2>
            {analyzing ? (
              <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-xl border bg-card p-8 text-center shadow-xs">
                <Loader2 className="size-9 animate-spin text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Analyzing permissions and policy…</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Checking DPDP Act Sections 6, 8(7), 8(9), 11 and 12
                  </p>
                </div>
                <div className="h-1.5 w-56 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
                </div>
              </div>
            ) : result ? (
              <Results result={result} runId={runId} lang={lang} onLangChange={setLang} />
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card p-8 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <FileSearch className="size-6" aria-hidden="true" />
                </span>
                <p className="text-lg font-semibold text-foreground">Your audit results will appear here</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Pick a demo preset or enter any app's details, then run the audit to see its risk score,
                  DPDP compliance checks and a ready-to-send erasure request.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="pb-4 text-center text-xs text-muted-foreground">
          ConsentGuard gives general guidance based on the text you provide. It is not legal advice.
        </p>
      </main>
    </div>
  );
}
