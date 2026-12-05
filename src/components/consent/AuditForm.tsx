import { Check, Loader2, ScanSearch } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_LABEL, PERMISSION_LABEL } from "@/lib/consent/text";
import {
  CATEGORY_IDS,
  PERMISSION_IDS,
  type AuditInput,
  type CategoryId,
  type PermissionId,
} from "@/lib/consent/types";

interface AuditFormProps {
  value: AuditInput;
  onChange: (next: AuditInput) => void;
  onRun: () => void;
  analyzing: boolean;
  /** False until the page is interactive. */
  ready: boolean;
}

function isCategory(value: string): value is CategoryId {
  return (CATEGORY_IDS as readonly string[]).includes(value);
}

export function AuditForm({ value, onChange, onRun, analyzing, ready }: AuditFormProps) {
  const toggle = (permission: PermissionId) => {
    const has = value.permissions.includes(permission);
    onChange({
      ...value,
      permissions: has
        ? value.permissions.filter((p) => p !== permission)
        : [...value.permissions, permission],
    });
  };

  return (
    <form
      className="space-y-5 rounded-xl border bg-card p-5 shadow-xs"
      onSubmit={(event) => {
        event.preventDefault();
        onRun();
      }}
    >
      <div>
        <h2 className="text-lg font-semibold text-foreground">App Audit Input</h2>
        <p className="text-sm text-muted-foreground">
          Describe the app, tick what it asks for, and paste its policy.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="app-name">App Name</Label>
        <Input
          id="app-name"
          placeholder="e.g. QuickCash Instant Loan"
          value={value.appName}
          onChange={(event) => onChange({ ...value, appName: event.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="app-category">App Category</Label>
        <select
          id="app-category"
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
          value={value.category}
          onChange={(event) => {
            if (isCategory(event.target.value)) onChange({ ...value, category: event.target.value });
          }}
        >
          {CATEGORY_IDS.map((id) => (
            <option key={id} value={id}>
              {CATEGORY_LABEL[id].en}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-foreground">Permissions requested</legend>
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
          {PERMISSION_IDS.map((id) => {
            const checked = value.permissions.includes(id);
            return (
              <label
                key={id}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors focus-within:ring-3 focus-within:ring-ring/40 ${
                  checked
                    ? "border-primary bg-primary/5 font-medium text-foreground"
                    : "border-input bg-background text-foreground hover:bg-accent"
                }`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => toggle(id)}
                />
                <span
                  className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${
                    checked ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"
                  }`}
                  aria-hidden="true"
                >
                  {checked && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className="min-w-0">{PERMISSION_LABEL[id].en}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="policy">Privacy Policy / Play Store Data Safety</Label>
        <Textarea
          id="policy"
          rows={8}
          placeholder="Paste the app's privacy policy or Data Safety text here…"
          value={value.policy}
          onChange={(event) => onChange({ ...value, policy: event.target.value })}
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={analyzing || !ready}>
        {analyzing ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Analyzing against DPDP Act…
          </>
        ) : (
          <>
            <ScanSearch className="size-4" aria-hidden="true" />
            Run DPDP Privacy Audit
          </>
        )}
      </Button>
    </form>
  );
}
