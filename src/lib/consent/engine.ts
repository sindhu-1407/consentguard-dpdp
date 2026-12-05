import {
  CATEGORY_LABEL,
  GUIDE,
  LEVEL_LABEL,
  MISMATCH,
  NO_RECIPIENTS,
  PERMISSION_LABEL,
  RBI_NOTE,
  RECIPIENT_LABEL,
  SECTION_DETAIL,
  SUMMARY,
  fill,
} from "./text";
import {
  LANGS,
  PERMISSION_IDS,
  type AuditInput,
  type AuditResult,
  type CategoryId,
  type GuideEntry,
  type L3,
  type Lang,
  type PermissionFinding,
  type PermissionId,
  type RecipientId,
  type RiskLevel,
  type SectionFinding,
  type Severity,
  type Status,
} from "./types";

export const DEFAULT_GRIEVANCE_EMAIL = "grievance-officer@app-domain.com";

/** How far each permission is from what an app of that category needs. */
const MATRIX: Record<CategoryId, Record<PermissionId, Severity>> = {
  finance: { contacts: "high", sms: "high", callLogs: "high", location: "medium", camera: "safe", microphone: "medium", photos: "high", storage: "safe", accessibility: "high" },
  utility: { contacts: "high", sms: "high", callLogs: "high", location: "high", camera: "safe", microphone: "high", photos: "medium", storage: "safe", accessibility: "high" },
  productivity: { contacts: "medium", sms: "high", callLogs: "high", location: "high", camera: "medium", microphone: "medium", photos: "medium", storage: "safe", accessibility: "high" },
  shopping: { contacts: "medium", sms: "medium", callLogs: "high", location: "safe", camera: "medium", microphone: "medium", photos: "medium", storage: "safe", accessibility: "high" },
  social: { contacts: "safe", sms: "medium", callLogs: "medium", location: "medium", camera: "safe", microphone: "safe", photos: "safe", storage: "safe", accessibility: "high" },
  health: { contacts: "medium", sms: "medium", callLogs: "high", location: "medium", camera: "safe", microphone: "safe", photos: "safe", storage: "safe", accessibility: "high" },
  gaming: { contacts: "high", sms: "high", callLogs: "high", location: "medium", camera: "medium", microphone: "medium", photos: "medium", storage: "safe", accessibility: "high" },
};

/** Score weights. The three reference demos must land on 92, 81 and 15 (see the engine test). */
const W = {
  base: 15,
  permHigh: 8,
  permMedium: 4,
  s6: { fail: 11, warning: 5, pass: 0 },
  s8: { fail: 14, warning: 5, pass: 0 },
  s11: { fail: 14, warning: 7, pass: 0 },
  s12: { fail: 10, warning: 4, pass: 0 },
  sells: 2,
} as const;

const NEGATORS = /\b(no|not|never|zero|without|nor|don't|doesn't|won't|cannot|can't)\b/;

function toSentences(policy: string): string[] {
  return policy
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .split(/[.;!?]\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Text that could negate a match: its own clause, or the whole sentence for "x, y, or z" lists. */
function negationWindow(before: string): string {
  const clauses = before.split(",");
  const last = clauses[clauses.length - 1] ?? "";
  if (/^\s*(or|nor)\b/.test(last)) return before.slice(-110);
  return last.slice(-70);
}

/** True when the pattern appears at least once without a negator ("never sells") in front of it. */
function affirmed(sentences: string[], pattern: RegExp): boolean {
  for (const sentence of sentences) {
    const re = new RegExp(pattern.source, "g");
    let match = re.exec(sentence);
    while (match !== null) {
      if (!NEGATORS.test(negationWindow(sentence.slice(0, match.index)))) return true;
      if (match[0].length === 0) re.lastIndex += 1;
      match = re.exec(sentence);
    }
  }
  return false;
}

const RECIPIENT_PATTERNS: [RecipientId, RegExp][] = [
  ["recovery", /recovery agent|collection agent|debt collect|recovery partner/],
  ["marketing", /marketing (affiliate|partner|agenc)|\baffiliates\b/],
  ["adNetworks", /ad network|advertising (network|partner)|\badvertisers\b|ad partner/],
  ["brokers", /data broker|ad broker|data reseller/],
  ["ai", /\bai (service )?(provider|vendor|partner|compan)|third[- ]party ai\b/],
  ["analytics", /analytics (provider|partner|vendor|service)|third[- ]party analytics/],
  ["credit", /credit bureau|credit information compan/],
];
const AD_TRACKING =
  /cookies? for advertising|advertising campaign|personali[sz]ed advertising|targeted (ads?|advertising)|behaviou?ral advertising/;
const GENERIC_SHARING =
  /third[- ]part(y|ies)|shar(e|es|ing) (of )?(your|personal|user) (data|information)|share[sd]? (it|them) with/;
const HIGH_RISK_RECIPIENTS: readonly RecipientId[] = ["recovery", "marketing", "adNetworks", "brokers"];

const SELLS = /\b(sell|sells|sold|selling|monetiz|monetis)/;
const BUNDLED_CONSENT = [
  /\bby (installing|using|continuing|accessing|downloading|registering|signing up)\b[^.]{0,80}\b(you|users?) (agree|consent|accept)/,
  /consent is bundled|bundled (with|consent)|deemed (to have )?consent|agree to all (the )?terms|blanket consent/,
];
const RETENTION_FAIL =
  /indefinite|forever|perpetual|permanently (store|retain|keep)|as long as we (deem|wish|see fit|want)|without (any )?time limit/;
const RETENTION_PASS =
  /instant deletion|delete[sd]? (it |your data |them )?(within|after|upon|when|once)|retention period|retain(ed|s)? (only )?(for|until|as long as (is )?necessary)|strictly on your (local )?device|stored? (only|locally|strictly)|on[- ]device only|zero personal data|no personal data|(does|do) not store|not retain/;
const GRIEVANCE = /grievance|data protection officer|\bdpo\b|nodal officer/;
const DELETION = /delet|eras|right to be forgotten|remove your (data|account|information)/;
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}/gi;

export function extractGrievanceEmail(policy: string): string | null {
  const emails = policy.match(EMAIL);
  if (!emails) return null;
  const lower = policy.toLowerCase();
  const nearGrievance = emails.find((email) => {
    const at = lower.indexOf(email.toLowerCase());
    return GRIEVANCE.test(lower.slice(Math.max(0, at - 120), at));
  });
  return nearGrievance ?? emails[0] ?? null;
}

function l3(build: (lang: Lang) => string): L3 {
  return { en: build("en"), kn: build("kn"), hi: build("hi") };
}

function levelFor(score: number): RiskLevel {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

const ANDROID_NAME: Record<PermissionId, string> = {
  contacts: "Contacts",
  sms: "SMS",
  callLogs: "Call logs",
  location: "Location",
  camera: "Camera",
  microphone: "Microphone",
  photos: "Photos and videos",
  storage: "Files",
  accessibility: "Accessibility",
};
const IOS_NAME: Partial<Record<PermissionId, string>> = {
  contacts: "Contacts",
  location: "Location Services",
  camera: "Camera",
  microphone: "Microphone",
  photos: "Photos",
};

function buildGuide(permission: PermissionId, app: string): GuideEntry {
  const steps = (build: (lang: Lang) => string[]): Record<Lang, string[]> => ({
    en: build("en"),
    kn: build("kn"),
    hi: build("hi"),
  });
  const android = steps((lang) =>
    permission === "accessibility"
      ? [GUIDE.accOpen[lang], fill(GUIDE.accTap[lang], { app }), GUIDE.accOff[lang]]
      : [
          fill(GUIDE.androidOpen[lang], { app }),
          fill(GUIDE.androidTap[lang], { name: ANDROID_NAME[permission] }),
          permission === "location" ? GUIDE.androidDenyLocation[lang] : GUIDE.androidDeny[lang],
        ],
  );
  const iosName = IOS_NAME[permission];
  const ios = steps((lang) => {
    if (iosName === undefined) return [GUIDE.iosNA[lang]];
    const last =
      permission === "location"
        ? GUIDE.iosOffLocation[lang]
        : permission === "photos"
          ? GUIDE.iosOffPhotos[lang]
          : GUIDE.iosOff[lang];
    return [fill(GUIDE.iosOpen[lang], { name: iosName }), fill(GUIDE.iosFind[lang], { app }), last];
  });
  return { permission, android, ios };
}

export function buildErasureEmail(args: {
  app: string;
  permissions: PermissionId[];
  recipients: RecipientId[];
  date: Date;
}): { subject: string; body: string } {
  const { app, permissions, recipients, date } = args;
  const subject = `Request for Erasure of Personal Data under Section 12, DPDP Act, 2023 — ${app}`;
  const permText =
    permissions.length > 0
      ? `, including data collected through these permissions: ${permissions.map((p) => PERMISSION_LABEL[p].en).join(", ")}`
      : "";
  const sharedWith =
    recipients.length > 0
      ? `every Data Processor and third party with whom my data was shared (${recipients.map((r) => RECIPIENT_LABEL[r].en).join(", ")})`
      : "any Data Processor or third party with whom my data may have been shared";
  const dateText = date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const body = `To,
The Grievance Officer / Data Protection Officer,
${app}

Dear Sir/Madam,

I am a user of ${app} and a Data Principal under India's Digital Personal Data Protection Act, 2023 ("DPDP Act").

I hereby withdraw my consent under Section 6(4) and, exercising my right under Section 12 of the DPDP Act, request that you:

1. Erase all personal data relating to me that you hold${permText}.
2. Instruct ${sharedWith} to erase it as well.
3. Stop any further processing of my personal data.
4. Confirm in writing that the erasure is complete.

My registered mobile number / email with ${app}: [your registered mobile number or email]

If I do not receive a satisfactory response within the period prescribed under the Act, I will raise a complaint with the Data Protection Board of India.

Yours faithfully,
[Your full name]
Date: ${dateText}`;
  return { subject, body };
}

/** Layer 1: deterministic DPDP rule engine. Works for any app, with no network. */
export function runAudit(input: AuditInput, now: Date = new Date()): AuditResult {
  const app = input.appName.trim() || "This app";
  const category = input.category;
  const selected = PERMISSION_IDS.filter((p) => input.permissions.includes(p));
  const sentences = toSentences(input.policy);
  const policyLower = input.policy.toLowerCase();

  // Permission mismatch
  const permissions: PermissionFinding[] = selected.map((permission) => {
    const severity = MATRIX[category][permission];
    const rbi =
      category === "finance" && severity === "high" && ["contacts", "callLogs", "photos"].includes(permission);
    return {
      permission,
      severity,
      explanation: l3(
        (lang) =>
          fill(MISMATCH[severity][lang], {
            perm: PERMISSION_LABEL[permission][lang],
            category: CATEGORY_LABEL[category][lang],
          }) + (rbi ? RBI_NOTE[lang] : ""),
      ),
    };
  });
  const high = permissions.filter((p) => p.severity === "high");
  const medium = permissions.filter((p) => p.severity === "medium");
  const flagged = [...high, ...medium];

  // Third-party recipients
  const recipients: RecipientId[] = RECIPIENT_PATTERNS.filter(([, pattern]) => affirmed(sentences, pattern)).map(
    ([id]) => id,
  );
  if (!recipients.includes("adNetworks") && affirmed(sentences, AD_TRACKING)) recipients.push("adTrackers");
  if (recipients.length === 0 && affirmed(sentences, GENERIC_SHARING)) recipients.push("unnamed");
  const sells = affirmed(sentences, SELLS);
  const recipientList = (lang: Lang) => recipients.map((r) => RECIPIENT_LABEL[r][lang]).join(", ");

  // Section 6: purpose limitation and valid consent
  const bundled = BUNDLED_CONSENT.some((pattern) => pattern.test(policyLower));
  const s6: Status = bundled || high.length >= 2 ? "fail" : flagged.length > 0 ? "warning" : "pass";
  const s6Detail = bundled
    ? SECTION_DETAIL.s6FailBundled
    : s6 === "fail"
      ? SECTION_DETAIL.s6FailPerms
      : s6 === "warning"
        ? SECTION_DETAIL.s6Warning
        : SECTION_DETAIL.s6Pass;

  // Section 8(7): retention and erasure
  const retentionPass =
    RETENTION_PASS.test(policyLower) ||
    sentences.some((s) => /\d+\s*(day|month|year)/.test(s) && /retain|delet|eras|stor|kept|keep/.test(s));
  const s8: Status = affirmed(sentences, RETENTION_FAIL) ? "fail" : retentionPass ? "pass" : "warning";
  const s8Detail =
    s8 === "fail" ? SECTION_DETAIL.s8Fail : s8 === "pass" ? SECTION_DETAIL.s8Pass : SECTION_DETAIL.s8Warning;

  // Section 11: third-party sharing
  const s11: Status =
    sells || recipients.some((r) => HIGH_RISK_RECIPIENTS.includes(r))
      ? "fail"
      : recipients.length > 0
        ? "warning"
        : "pass";
  const s11Detail = l3((lang) => {
    if (s11 === "pass") return SECTION_DETAIL.s11Pass[lang];
    const list = recipients.length > 0 ? recipientList(lang) : RECIPIENT_LABEL.unnamed[lang];
    return fill((s11 === "fail" ? SECTION_DETAIL.s11Fail : SECTION_DETAIL.s11Warning)[lang], { list });
  });

  // Section 12: erasure and grievance redressal
  const extracted = extractGrievanceEmail(input.policy);
  const hasGrievance = GRIEVANCE.test(policyLower);
  const hasDeletion = affirmed(sentences, DELETION);
  const s12: Status =
    extracted !== null && (hasGrievance || hasDeletion)
      ? "pass"
      : extracted !== null || hasGrievance || hasDeletion
        ? "warning"
        : "fail";
  const s12Detail = l3((lang) =>
    s12 === "pass"
      ? fill(SECTION_DETAIL.s12Pass[lang], { email: extracted ?? "" })
      : (s12 === "warning" ? SECTION_DETAIL.s12Warning : SECTION_DETAIL.s12Fail)[lang],
  );

  // Section 8(9): published grievance / contact person. Shown only; the missing contact is already scored under s12.
  const s8c: Status = extracted !== null ? "pass" : hasGrievance ? "warning" : "fail";
  const s8cDetail = l3((lang) =>
    s8c === "pass"
      ? fill(SECTION_DETAIL.s8cPass[lang], { email: extracted ?? "" })
      : (s8c === "warning" ? SECTION_DETAIL.s8cWarning : SECTION_DETAIL.s8cFail)[lang],
  );

  const sections: SectionFinding[] = [
    { id: "s6", status: s6, detail: s6Detail },
    { id: "s8", status: s8, detail: s8Detail },
    { id: "s8c", status: s8c, detail: s8cDetail },
    { id: "s11", status: s11, detail: s11Detail },
    { id: "s12", status: s12, detail: s12Detail },
  ];

  // Score
  const raw =
    W.base +
    high.length * W.permHigh +
    medium.length * W.permMedium +
    W.s6[s6] +
    W.s8[s8] +
    W.s11[s11] +
    W.s12[s12] +
    (sells ? W.sells : 0);
  const score = Math.max(0, Math.min(100, raw));
  const level = levelFor(score);

  // Plain-language summary
  const summary = l3((lang) => {
    const cat = CATEGORY_LABEL[category][lang];
    const levelText = lang === "en" ? LEVEL_LABEL[level].en.toUpperCase() : LEVEL_LABEL[level][lang];
    const parts = [fill(SUMMARY.intro[lang], { app, level: levelText, score })];
    parts.push(
      flagged.length > 0
        ? fill(SUMMARY.permsFlagged[lang], {
            n: flagged.length,
            category: cat,
            list: flagged.map((p) => PERMISSION_LABEL[p.permission][lang]).join(", "),
          })
        : fill(SUMMARY.permsOk[lang], { category: cat }),
    );
    if (bundled) parts.push(SUMMARY.bundled[lang]);
    if (s8 === "fail") parts.push(SUMMARY.retentionFail[lang]);
    else if (s8 === "warning") parts.push(SUMMARY.retentionWarn[lang]);
    parts.push(
      recipients.length > 0 ? fill(SUMMARY.shared[lang], { list: recipientList(lang) }) : SUMMARY.notShared[lang],
    );
    if (s12 === "fail") parts.push(SUMMARY.grievanceFail[lang]);
    else if (s12 === "pass") parts.push(SUMMARY.grievancePass[lang]);
    parts.push((level === "high" ? SUMMARY.adviceHigh : level === "medium" ? SUMMARY.adviceMedium : SUMMARY.adviceLow)[lang]);
    return parts.join(" ");
  });

  const email = buildErasureEmail({ app, permissions: selected, recipients, date: now });

  return {
    appName: app,
    category,
    score,
    level,
    summary,
    permissions,
    sections,
    recipients,
    guide: flagged.map((p) => buildGuide(p.permission, app)),
    grievanceEmail: extracted ?? DEFAULT_GRIEVANCE_EMAIL,
    emailExtracted: extracted !== null,
    emailSubject: email.subject,
    emailBody: email.body,
    engine: "rules",
  };
}

export function recipientLabels(result: AuditResult, lang: Lang): string[] {
  return result.recipients.length > 0
    ? result.recipients.map((r) => RECIPIENT_LABEL[r][lang])
    : [NO_RECIPIENTS[lang]];
}

export { LANGS };
