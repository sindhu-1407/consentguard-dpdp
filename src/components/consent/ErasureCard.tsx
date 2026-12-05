import { useState } from "react";
import { Check, Copy, Mail, Siren } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UI } from "@/lib/consent/text";
import type { AuditResult, Lang } from "@/lib/consent/types";

/** Give this a new `key` for each audit so the editable draft starts fresh. */
export function ErasureCard({ result, lang }: { result: AuditResult; lang: Lang }) {
  const [to, setTo] = useState(result.grievanceEmail);
  const [subject, setSubject] = useState(result.emailSubject);
  const [body, setBody] = useState(result.emailBody);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const mailto = `mailto:${encodeURIComponent(to.trim()).replace(/%40/g, "@")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{UI.erasureSub[lang]}</p>

      <div className="space-y-2">
        <Label htmlFor="erasure-to">{UI.to[lang]}</Label>
        <Input id="erasure-to" type="email" value={to} onChange={(e) => setTo(e.target.value)} />
        <p className={`text-xs ${result.emailExtracted ? "text-risk-low" : "text-risk-medium"}`}>
          {result.emailExtracted ? UI.emailFound[lang] : UI.emailDefault[lang]}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="erasure-subject">{UI.subject[lang]}</Label>
        <Input id="erasure-subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="erasure-body">{UI.message[lang]}</Label>
        <Textarea
          id="erasure-body"
          rows={14}
          className="font-mono text-xs leading-relaxed"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="button" variant="outline" onClick={copy}>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? UI.copied[lang] : UI.copy[lang]}</span>
        </Button>
        <Button asChild>
          <a href={mailto}>
            <Mail className="size-4" aria-hidden="true" />
            {UI.openMail[lang]}
          </a>
        </Button>
      </div>

      {result.level === "high" && (
        <div
          role="note"
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border border-risk-high/30 bg-risk-high-soft p-3 text-sm text-risk-high"
        >
          <Siren className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            {UI.safetyLead[lang]}{" "}
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              cybercrime.gov.in
            </a>{" "}
            {UI.safetyCall[lang]}{" "}
            <a href="tel:1930" className="font-bold underline underline-offset-2">
              1930
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}
