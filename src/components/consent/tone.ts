import type { RiskLevel, Severity, Status } from "@/lib/consent/types";

/** One visual tone per risk level, shared by score, permission and compliance badges. */
export const TONE: Record<RiskLevel, { chip: string; panel: string; fill: string; text: string }> = {
  high: {
    chip: "border-risk-high/30 bg-risk-high-soft text-risk-high",
    panel: "border-risk-high/25 bg-risk-high-soft/60",
    fill: "bg-risk-high-fill",
    text: "text-risk-high",
  },
  medium: {
    chip: "border-risk-medium/30 bg-risk-medium-soft text-risk-medium",
    panel: "border-risk-medium/25 bg-risk-medium-soft/60",
    fill: "bg-risk-medium-fill",
    text: "text-risk-medium",
  },
  low: {
    chip: "border-risk-low/30 bg-risk-low-soft text-risk-low",
    panel: "border-risk-low/25 bg-risk-low-soft/60",
    fill: "bg-risk-low-fill",
    text: "text-risk-low",
  },
};

export const SEVERITY_TONE: Record<Severity, RiskLevel> = { high: "high", medium: "medium", safe: "low" };
export const STATUS_TONE: Record<Status, RiskLevel> = { fail: "high", warning: "medium", pass: "low" };
