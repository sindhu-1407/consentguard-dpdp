import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  CircleCheck,
  CircleX,
  Cpu,
  Gauge,
  ListChecks,
  MailWarning,
  Pause,
  Play,
  Scale,
  Share2,
  Smartphone,
  Sparkles,
  Square,
  TriangleAlert,
  Undo2,
  Volume2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useReadAloud } from "@/hooks/use-read-aloud";
import { recipientLabels } from "@/lib/consent/engine";
import { buildSpeechChunks } from "@/lib/consent/speech";
import {
  CATEGORY_LABEL,
  LEVEL_LABEL,
  PERMISSION_LABEL,
  SECTION_TITLE,
  SEVERITY_LABEL,
  STATUS_LABEL,
  UI,
  fill,
} from "@/lib/consent/text";
import type { AuditResult, Lang, RiskLevel } from "@/lib/consent/types";

import { ErasureCard } from "./ErasureCard";
import { SEVERITY_TONE, STATUS_TONE, TONE } from "./tone";

const LANGUAGE_BUTTONS: { lang: Lang; label: string }[] = [
  { lang: "en", label: "English" },
  { lang: "kn", label: "ಕನ್ನಡ (Kannada)" },
  { lang: "hi", label: "हिंदी (Hindi)" },
];

function ToneIcon({ tone, className }: { tone: RiskLevel; className?: string }) {
  const Icon = tone === "high" ? CircleX : tone === "medium" ? TriangleAlert : CircleCheck;
  return <Icon className={className} aria-hidden="true" />;
}

function Badge({ tone, children }: { tone: RiskLevel; children: ReactNode }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TONE[tone].chip}`}
    >
      <ToneIcon tone={tone} className="size-3.5" />
      {children}
    </span>
  );
}

function Card({
  step,
  icon,
  title,
  children,
}: {
  step: number;
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border bg-card p-5 shadow-xs">
      <div className="mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {String(step).padStart(2, "0")}
          </p>
          <h3 className="text-base font-semibold leading-snug text-foreground">{title}</h3>
        </div>
      </div>
      {children}
    </section>
  );
}

function ScoreMeter({ score, level, lang }: { score: number; level: RiskLevel; lang: Lang }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(score);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 900);
      setShown(Math.round(score * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className={`font-mono text-5xl font-semibold leading-none ${TONE[level].text}`}>
          <span data-testid="risk-score">{shown}</span>
          <span className="text-xl text-muted-foreground"> / 100</span>
        </p>
        <Badge tone={level}>{LEVEL_LABEL[level][lang]}</Badge>
      </div>
      <div
        role="progressbar"
        aria-label={UI.riskScore[lang]}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
        className="mt-4 h-3 overflow-hidden rounded-full bg-muted"
      >
        <div className={`h-full rounded-full ${TONE[level].fill}`} style={{ width: `${shown}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>0</span>
        <span>40</span>
        <span>70</span>
        <span>100</span>
      </div>
    </div>
  );
}

interface ResultsProps {
  result: AuditResult;
  /** Changes on every audit run, so the score animates and the email draft resets. */
  runId: number;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function Results({ result, runId, lang, onLangChange }: ResultsProps) {
  const category = CATEGORY_LABEL[result.category][lang];
  const chunks = useMemo(() => buildSpeechChunks(result, lang), [result, lang]);
  const speech = useReadAloud(chunks, lang, `${lang}:${runId}`);
  const active = speech.status !== "idle";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-card p-3 shadow-xs">
        <div className="flex flex-col gap-3">
          <div role="group" aria-label="Language" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
            {LANGUAGE_BUTTONS.map((option) => (
              <button
                key={option.lang}
                type="button"
                aria-pressed={lang === option.lang}
                onClick={() => onLangChange(option.lang)}
                className={`rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 sm:px-3 sm:text-sm ${
                  lang === option.lang
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {speech.status === "idle" && (
              <Button type="button" variant="outline" size="sm" onClick={speech.play}>
                <Volume2 className="size-4" aria-hidden="true" />
                {UI.readAloud[lang]}
              </Button>
            )}
            {speech.status === "playing" && (
              <Button type="button" variant="outline" size="sm" onClick={speech.pause}>
                <Pause className="size-3.5" aria-hidden="true" />
                {UI.pause[lang]}
              </Button>
            )}
            {speech.status === "paused" && (
              <Button type="button" variant="outline" size="sm" onClick={speech.resume}>
                <Play className="size-3.5" aria-hidden="true" />
                {UI.resume[lang]}
              </Button>
            )}
            {active && (
              <Button type="button" variant="destructive" size="sm" onClick={speech.stop}>
                <Square className="size-3.5" aria-hidden="true" />
                {UI.stop[lang]}
              </Button>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
              {result.engine === "gemini" ? (
                <Sparkles className="size-3.5" aria-hidden="true" />
              ) : (
                <Cpu className="size-3.5" aria-hidden="true" />
              )}
              {result.engine === "gemini" ? "Gemini AI + DPDP Rules" : "Deterministic DPDP Rule Engine"}
            </span>
          </div>
        </div>
        {active && (
          <div data-testid="speech-caption" className="mt-3 rounded-lg border bg-muted/60 p-3">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
              <span className="uppercase tracking-wide">
                {speech.status === "paused" ? UI.paused[lang] : UI.nowReading[lang]}
                <span className="ml-2 font-mono text-foreground" data-testid="speech-progress">
                  {speech.index + 1} / {speech.total}
                </span>
              </span>
              <span className="min-w-0 truncate font-normal">
                {UI.voice[lang]}: {speech.voiceName ?? UI.deviceVoice[lang]}
              </span>
            </div>
            <p lang={lang} className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
              {speech.caption}
            </p>
            {!speech.hasVoice && lang !== "en" && (
              <p className="mt-1.5 text-xs text-risk-medium">{UI.voiceTip[lang]}</p>
            )}
          </div>
        )}
      </div>

      <Card step={1} icon={<Gauge className="size-4" />} title={`${UI.riskScore[lang]} — ${result.appName}`}>
        <ScoreMeter key={runId} score={result.score} level={result.level} lang={lang} />
        <p lang={lang} className="mt-4 text-[15px] leading-relaxed text-foreground">
          {result.summary[lang]}
        </p>
      </Card>

      <Card step={2} icon={<ListChecks className="size-4" />} title={UI.mismatchTitle[lang]}>
        <p className="mb-3 text-sm text-muted-foreground">{fill(UI.mismatchSub[lang], { category })}</p>
        {result.permissions.length === 0 ? (
          <p className="text-sm text-muted-foreground">{UI.noPerms[lang]}</p>
        ) : (
          <ul className="space-y-2">
            {result.permissions.map((finding) => {
              const tone = SEVERITY_TONE[finding.severity];
              return (
                <li key={finding.permission} className={`rounded-lg border p-3 ${TONE[tone].panel}`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0 font-semibold text-foreground">
                      {PERMISSION_LABEL[finding.permission][lang]}
                    </p>
                    <Badge tone={tone}>{SEVERITY_LABEL[finding.severity][lang]}</Badge>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/85">{finding.explanation[lang]}</p>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Card step={3} icon={<Scale className="size-4" />} title={UI.complianceTitle[lang]}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {result.sections.map((section) => {
            const tone = STATUS_TONE[section.status];
            const title = SECTION_TITLE[section.id];
            return (
              <li key={section.id} className={`rounded-lg border p-3 ${TONE[tone].panel}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs font-semibold text-muted-foreground">{title.ref[lang]}</p>
                  <Badge tone={tone}>{STATUS_LABEL[section.status][lang]}</Badge>
                </div>
                <p className="mt-1 font-semibold leading-snug text-foreground">{title.name[lang]}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/85">{section.detail[lang]}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 border-t pt-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Share2 className="size-4 text-muted-foreground" aria-hidden="true" />
            {UI.recipientsTitle[lang]}
          </p>
          <ul className="flex flex-wrap gap-2">
            {recipientLabels(result, lang).map((label) => (
              <li
                key={label}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  result.recipients.length === 0
                    ? TONE.low.chip
                    : TONE[STATUS_TONE[result.sections.find((s) => s.id === "s11")?.status ?? "warning"]].chip
                }`}
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card step={4} icon={<Undo2 className="size-4" />} title={UI.guideTitle[lang]}>
        {result.guide.length === 0 ? (
          <p className="rounded-lg border border-risk-low/25 bg-risk-low-soft/60 p-3 text-sm text-foreground">
            {UI.guideEmpty[lang]}
          </p>
        ) : (
          <ul className="space-y-3">
            {result.guide.map((entry) => (
              <li key={entry.permission} className="rounded-lg border p-3">
                <p className="font-semibold text-foreground">{PERMISSION_LABEL[entry.permission][lang]}</p>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["Android", entry.android[lang]],
                      ["iPhone (iOS)", entry.ios[lang]],
                    ] as const
                  ).map(([platform, steps]) => (
                    <div key={platform} className="rounded-md bg-muted p-3">
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Smartphone className="size-3.5" aria-hidden="true" />
                        {platform}
                      </p>
                      <ol className="list-decimal space-y-1 pl-4 text-sm leading-relaxed text-foreground marker:font-mono marker:text-muted-foreground">
                        {steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card step={5} icon={<MailWarning className="size-4" />} title={UI.erasureTitle[lang]}>
        <ErasureCard key={runId} result={result} lang={lang} />
      </Card>
    </div>
  );
}
