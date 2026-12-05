import { useState } from "react";
import { KeyRound, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface HeaderProps {
  apiKey: string;
  onSaveKey: (key: string) => void;
}

export function Header({ apiKey, onSaveKey }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const hasKey = apiKey.length > 0;

  const save = (value: string) => {
    onSaveKey(value.trim());
    setOpen(false);
  };

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xl font-bold leading-tight tracking-tight text-foreground">ConsentGuard</p>
            <p className="text-sm leading-snug text-muted-foreground">
              Digital Consent &amp; DPDP Act, 2023 Privacy Risk Auditor
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-risk-low/30 bg-risk-low-soft px-3 py-1.5 text-xs font-semibold text-risk-low">
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
            Hybrid Engine: DPDP Rules + Gemini AI
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDraft(apiKey);
              setOpen(true);
            }}
          >
            <KeyRound className="size-4" aria-hidden="true" />
            Live AI Key
            <span
              className={`size-2 rounded-full ${hasKey ? "bg-risk-low-fill" : "bg-border"}`}
              aria-hidden="true"
            />
            <span className="sr-only">{hasKey ? "(key saved)" : "(no key saved)"}</span>
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Live Gemini AI key (optional)</DialogTitle>
            <DialogDescription>
              Paste a Google Gemini API key to add live AI explanations to each audit. The key is saved
              only in this browser.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              save(draft);
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="gemini-key">Gemini API key</Label>
              <Input
                id="gemini-key"
                type="password"
                autoComplete="off"
                placeholder="AIza…"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
            </div>
            <p className="rounded-lg border border-risk-low/25 bg-risk-low-soft/60 p-3 text-sm text-foreground">
              No key? No problem. The built-in DPDP Rule Engine works automatically, and takes over if
              the AI call ever fails.
            </p>
            <DialogFooter className="gap-2">
              {hasKey && (
                <Button type="button" variant="outline" onClick={() => save("")}>
                  Remove key
                </Button>
              )}
              <Button type="submit">Save key</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </header>
  );
}
