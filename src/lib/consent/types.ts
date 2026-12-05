export type Lang = "en" | "kn" | "hi";
export type L3 = Record<Lang, string>;
export const LANGS: readonly Lang[] = ["en", "kn", "hi"];

export const PERMISSION_IDS = [
  "contacts",
  "sms",
  "callLogs",
  "location",
  "camera",
  "microphone",
  "photos",
  "storage",
  "accessibility",
] as const;
export type PermissionId = (typeof PERMISSION_IDS)[number];

export const CATEGORY_IDS = [
  "finance",
  "utility",
  "productivity",
  "shopping",
  "social",
  "health",
  "gaming",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export type Severity = "high" | "medium" | "safe";
export type Status = "pass" | "warning" | "fail";
export type RiskLevel = "high" | "medium" | "low";
export type SectionId = "s6" | "s8" | "s8c" | "s11" | "s12";
export type RecipientId =
  | "recovery"
  | "marketing"
  | "adNetworks"
  | "brokers"
  | "ai"
  | "adTrackers"
  | "analytics"
  | "credit"
  | "unnamed";

export interface AuditInput {
  appName: string;
  category: CategoryId;
  permissions: PermissionId[];
  policy: string;
}

export interface PermissionFinding {
  permission: PermissionId;
  severity: Severity;
  explanation: L3;
}

export interface SectionFinding {
  id: SectionId;
  status: Status;
  detail: L3;
}

export interface GuideEntry {
  permission: PermissionId;
  android: Record<Lang, string[]>;
  ios: Record<Lang, string[]>;
}

export interface AuditResult {
  appName: string;
  category: CategoryId;
  score: number;
  level: RiskLevel;
  summary: L3;
  permissions: PermissionFinding[];
  sections: SectionFinding[];
  /** Empty means no third-party sharing was detected. */
  recipients: RecipientId[];
  guide: GuideEntry[];
  grievanceEmail: string;
  emailExtracted: boolean;
  emailSubject: string;
  emailBody: string;
  engine: "rules" | "gemini";
}
