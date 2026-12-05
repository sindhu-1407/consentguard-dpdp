import type { AuditInput, RiskLevel } from "./types";

export interface Preset extends AuditInput {
  id: string;
  label: string;
  expected: RiskLevel;
}

export const PRESETS: Preset[] = [
  {
    id: "quickcash",
    label: "QuickCash Instant Loan",
    expected: "high",
    appName: "QuickCash Instant Loan",
    category: "finance",
    permissions: ["contacts", "sms", "callLogs", "location"],
    policy:
      "QuickCash may access your contacts, SMS alerts, call logs, and location to evaluate creditworthiness, share personal data with third-party recovery agents and marketing affiliates, and retain all collected data indefinitely. By installing, you agree to all terms.",
  },
  {
    id: "superbright",
    label: "SuperBright Flashlight",
    expected: "high",
    appName: "SuperBright Flashlight",
    category: "utility",
    permissions: ["contacts", "location", "microphone", "camera"],
    policy:
      "SuperBright collects device identifiers, precise GPS location, contacts, and microphone metadata and shares or sells them to third-party ad networks and data brokers for personalized advertising. Consent is bundled with app usage.",
  },
  {
    id: "cleanpad",
    label: "CleanPad Offline Notes",
    expected: "low",
    appName: "CleanPad Offline Notes",
    category: "productivity",
    permissions: ["storage"],
    policy:
      "CleanPad processes and stores all notes strictly on your local device. We collect zero personal data, perform no third-party data sharing, and allow instant deletion. Grievance Officer: privacy@cleanpad.in.",
  },
  {
    id: "swiggy",
    label: "Swiggy (Real Policy Excerpt)",
    expected: "medium",
    appName: "Swiggy",
    category: "shopping",
    permissions: ["location", "contacts", "camera"],
    policy:
      "By using the Platforms and Services, you agree to the collection, use, and sharing of your information. We use cookies for advertising campaigns and understanding online behaviors. We may share personal data and order details with third-party AI service providers and retain anonymized data for analytics. Grievance Officer: Bengaluru — grievances@swiggy.in.",
  },
  {
    id: "signal",
    label: "Signal (Real Safe App)",
    expected: "low",
    appName: "Signal",
    category: "social",
    permissions: ["storage"],
    policy:
      "Signal is end-to-end encrypted, never sells or monetizes your personal data, collects minimal technical info required to deliver messages, and shares zero data with ad brokers. Privacy inquiries: privacy@signal.org.",
  },
];
