# Consentguard Dpdp

Build a clean, modern, mobile-responsive web application called "ConsentGuard — Digital Consent & DPDP Privacy Risk Auditor" for India's DPDP Act, 2023. Use React, Tailwind CSS, and lucide-react icons. Style it like a crisp, trustworthy consumer trust & safety dashboard (light slate/white cards, clear red/amber/green risk indicators, high contrast). Build everything cleanly on the frontend without requiring database setup or user login so it runs immediately.

TOP HEADER:
- Brand: Shield icon + "ConsentGuard" + subtitle "Digital Consent & DPDP Act, 2023 Privacy Risk Auditor"
- Right controls:
  - Status pill showing "Hybrid Engine: DPDP Rules + Gemini AI"
  - A compact "Live AI Key" button that opens a clean modal where the user can optionally paste a Google Gemini API key (saved in localStorage) to enable live Gemini API analysis, with a note that the built-in DPDP Rule Engine works automatically even without a key.

QUICK DEMO PRESETS BAR (5 one-click buttons that auto-fill the audit form):
1. "QuickCash Instant Loan" (High Risk ~92)
   - Category: Finance / Lending
   - Permissions: Contacts, Read SMS, Call Logs, Precise Location
   - Policy: "QuickCash may access your contacts, SMS alerts, call logs, and location to evaluate creditworthiness, share personal data with third-party recovery agents and marketing affiliates, and retain all collected data indefinitely. By installing, you agree to all terms."
2. "SuperBright Flashlight" (High Risk ~81)
   - Category: Device Utility
   - Permissions: Contacts, Precise Location, Microphone, Camera
   - Policy: "SuperBright collects device identifiers, precise GPS location, contacts, and microphone metadata and shares or sells them to third-party ad networks and data brokers for personalized advertising. Consent is bundled with app usage."
3. "CleanPad Offline Notes" (Low Risk ~15)
   - Category: Productivity Utility
   - Permissions: Local Storage
   - Policy: "CleanPad processes and stores all notes strictly on your local device. We collect zero personal data, perform no third-party data sharing, and allow instant deletion. Grievance Officer: privacy@cleanpad.in."
4. "Swiggy (Real Policy Excerpt)" (Medium Risk)
   - Category: Shopping / Delivery
   - Permissions: Precise Location, Contacts, Camera
   - Policy: "By using the Platforms and Services, you agree to the collection, use, and sharing of your information. We use cookies for advertising campaigns and understanding online behaviors. We may share personal data and order details with third-party AI service providers and retain anonymized data for analytics. Grievance Officer: Bengaluru — grievances@swiggy.in."
5. "Signal (Real Safe App)" (Low Risk)
   - Category: Social / Messaging
   - Permissions: Local Storage
   - Policy: "Signal is end-to-end encrypted, never sells or monetizes your personal data, collects minimal technical info required to deliver messages, and shares zero data with ad brokers. Privacy inquiries: privacy@signal.org."

MAIN TWO-COLUMN LAYOUT:
Left Column — App Audit Input Form:
- App Name text input
- App Category dropdown: Finance / Lending, Device Utility, Productivity Utility, Shopping / Delivery, Social / Messaging, Telemedicine / Health, Gaming
- Multi-select checkboxes for Permissions: Contacts, Read SMS, Call Logs, Precise Location, Camera, Microphone, Photos & Media, Local Storage, Accessibility Service
- Privacy Policy / Play Store Data Safety textarea (supports pasting any real app's policy text)
- Primary CTA button: "Run DPDP Privacy Audit" (with brief analyzing animation)

Right Column — Audit Results Dashboard:
- Top bar inside results:
  - Language toggle buttons: "English" | "ಕನ್ನಡ (Kannada)" | "हिंदी (Hindi)"
  - "Read Aloud" / "Stop" button using browser Web Speech API (window.speechSynthesis) that speaks the summary clearly in en-IN, kn-IN, or hi-IN.
  - Badge indicating "Gemini AI + DPDP Rules" or "Deterministic DPDP Rule Engine".
- Card 1: Privacy Risk Score (0–100 animated progress bar + High/Medium/Low badge) and plain-language summary switching cleanly between English, Kannada, and Hindi.
- Card 2: Permission Mismatch Audit — compares requested permissions against the app's stated category, flags unnecessary permissions violating DPDP Data Minimization, and shows High / Medium / Safe badges with explanations in the selected language.
- Card 3: DPDP Act, 2023 Compliance & Third-Party Sharing Map — shows Pass / Warning / Fail status cards for:
  - Section 6 (Purpose Limitation & Valid Consent)
  - Section 8(9) (Data Retention Limits)
  - Section 11 (Third-Party Data Sharing Transparency)
  - Section 12 (Right to Erasure & Grievance Redressal)
  Plus visual tags listing detected third-party recipients (e.g., Recovery Agents, Ad Networks, Data Brokers, Third-Party AI Vendors, or None — Local Only).
- Card 4: Step-by-Step Permission Revocation Guide — tailored Android & iOS settings steps for the risky permissions detected, switching cleanly with the language selector.
- Card 5: One-Click DPDP Section 12 Data Erasure Request — editable formal email draft citing Section 12 of India's Digital Personal Data Protection Act, 2023, auto-extracting any email address from the policy text as the Grievance Officer recipient (or defaulting to grievance-officer@app-domain.com), with:
  - "Copy Email" button (shows "Copied!")
  - "Open in Email App" button (proper mailto: link)
  - Red safety notice at bottom for High-Risk apps linking to https://cybercrime.gov.in and India's Helpline 1930.

HYBRID AUDIT ENGINE LOGIC:
- Layer 1 (Smart Deterministic DPDP Rule Engine in TypeScript): Analyzes ANY app name, category, permission set, and pasted policy text to compute accurate mismatch flags, DPDP Section 6/8(9)/11/12 checks, extracted third parties, extracted grievance email, baseline scores (QuickCash 92, SuperBright 81, CleanPad 15, plus dynamic scoring for any custom app), and clean English, Kannada, and Hindi translations.
- Layer 2 (Optional Live Gemini API): If the user entered a Gemini API key in the "Live AI Key" modal, call the Gemini REST API (https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=API_KEY) asking for structured JSON to enrich the policy analysis, Kannada/Hindi explanations, and tailored erasure draft. If the key is empty or the API call fails, automatically fall back to Layer 1 with zero error popups so the live demo never crashes.

Build a clean, modern, mobile-responsive web application called "ConsentGuard — Digital Consent & DPDP Privacy Risk Auditor" for India's DPDP Act, 2023. Use React, Tailwind CSS, and lucide-react icons. Style it like a crisp, trustworthy consumer trust & safety dashboard (light slate/white cards, clear red/amber/green risk indicators, high contrast). Build everything cleanly on the frontend without requiring database setup or user login so it runs immediately.

TOP HEADER:
- Brand: Shield icon + "ConsentGuard" + subtitle "Digital Consent & DPDP Act, 2023 Privacy Risk Auditor"
- Right controls:
  - Status pill showing "Hybrid Engine: DPDP Rules + Gemini AI"
  - A compact "Live AI Key" button that opens a clean modal where the user can optionally paste a Google Gemini API key (saved in localStorage) to enable live Gemini API analysis, with a note that the built-in DPDP Rule Engine works automatically even without a key.

QUICK DEMO PRESETS BAR (5 one-click buttons that auto-fill the audit form):
1. "QuickCash Instant Loan" (High Risk ~92)
   - Category: Finance / Lending
   - Permissions: Contacts, Read SMS, Call Logs, Precise Location
   - Policy: "QuickCash may access your contacts, SMS alerts, call logs, and location to evaluate creditworthiness, share personal data with third-party recovery agents and marketing affiliates, and retain all collected data indefinitely. By installing, you agree to all terms."
2. "SuperBright Flashlight" (High Risk ~81)
   - Category: Device Utility
   - Permissions: Contacts, Precise Location, Microphone, Camera
   - Policy: "SuperBright collects device identifiers, precise GPS location, contacts, and microphone metadata and shares or sells them to third-party ad networks and data brokers for personalized advertising. Consent is bundled with app usage."
3. "CleanPad Offline Notes" (Low Risk ~15)
   - Category: Productivity Utility
   - Permissions: Local Storage
   - Policy: "CleanPad processes and stores all notes strictly on your local device. We collect zero personal data, perform no third-party data sharing, and allow instant deletion. Grievance Officer: privacy@cleanpad.in."
4. "Swiggy (Real Policy Excerpt)" (Medium Risk)
   - Category: Shopping / Delivery
   - Permissions: Precise Location, Contacts, Camera
   - Policy: "By using the Platforms and Services, you agree to the collection, use, and sharing of your information. We use cookies for advertising campaigns and understanding online behaviors. We may share personal data and order details with third-party AI service providers and retain anonymized data for analytics. Grievance Officer: Bengaluru — grievances@swiggy.in."
5. "Signal (Real Safe App)" (Low Risk)
   - Category: Social / Messaging
   - Permissions: Local Storage
   - Policy: "Signal is end-to-end encrypted, never sells or monetizes your personal data, collects minimal technical info required to deliver messages, and shares zero data with ad brokers. Privacy inquiries: privacy@signal.org."

MAIN TWO-COLUMN LAYOUT:
Left Column — App Audit Input Form:
- App Name text input
- App Category dropdown: Finance / Lending, Device Utility, Productivity Utility, Shopping / Delivery, Social / Messaging, Telemedicine / Health, Gaming
- Multi-select checkboxes for Permissions: Contacts, Read SMS, Call Logs, Precise Location, Camera, Microphone, Photos & Media, Local Storage, Accessibility Service
- Privacy Policy / Play Store Data Safety textarea (supports pasting any real app's policy text)
- Primary CTA button: "Run DPDP Privacy Audit" (with brief analyzing animation)

Right Column — Audit Results Dashboard:
- Top bar inside results:
  - Language toggle buttons: "English" | "ಕನ್ನಡ (Kannada)" | "हिंदी (Hindi)"
  - "Read Aloud" / "Stop" button using browser Web Speech API (window.speechSynthesis) that speaks the summary clearly in en-IN, kn-IN, or hi-IN.
  - Badge indicating "Gemini AI + DPDP Rules" or "Deterministic DPDP Rule Engine".
- Card 1: Privacy Risk Score (0–100 animated progress bar + High/Medium/Low badge) and plain-language summary switching cleanly between English, Kannada, and Hindi.
- Card 2: Permission Mismatch Audit — compares requested permissions against the app's stated category, flags unnecessary permissions violating DPDP Data Minimization, and shows High / Medium / Safe badges with explanations in the selected language.
- Card 3: DPDP Act, 2023 Compliance & Third-Party Sharing Map — shows Pass / Warning / Fail status cards for:
  - Section 6 (Purpose Limitation & Valid Consent)
  - Section 8(9) (Data Retention Limits)
  - Section 11 (Third-Party Data Sharing Transparency)
  - Section 12 (Right to Erasure & Grievance Redressal)
  Plus visual tags listing detected third-party recipients (e.g., Recovery Agents, Ad Networks, Data Brokers, Third-Party AI Vendors, or None — Local Only).
- Card 4: Step-by-Step Permission Revocation Guide — tailored Android & iOS settings steps for the risky permissions detected, switching cleanly with the language selector.
- Card 5: One-Click DPDP Section 12 Data Erasure Request — editable formal email draft citing Section 12 of India's Digital Personal Data Protection Act, 2023, auto-extracting any email address from the policy text as the Grievance Officer recipient (or defaulting to grievance-officer@app-domain.com), with:
  - "Copy Email" button (shows "Copied!")
  - "Open in Email App" button (proper mailto: link)
  - Red safety notice at bottom for High-Risk apps linking to https://cybercrime.gov.in and India's Helpline 1930.

HYBRID AUDIT ENGINE LOGIC:
- Layer 1 (Smart Deterministic DPDP Rule Engine in TypeScript): Analyzes ANY app name, category, permission set, and pasted policy text to compute accurate mismatch flags, DPDP Section 6/8(9)/11/12 checks, extracted third parties, extracted grievance email, baseline scores (QuickCash 92, SuperBright 81, CleanPad 15, plus dynamic scoring for any custom app), and clean English, Kannada, and Hindi translations.
- Layer 2 (Optional Live Gemini API): If the user entered a Gemini API key in the "Live AI Key" modal, call the Gemini REST API (https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=API_KEY) asking for structured JSON to enrich the policy analysis, Kannada/Hindi explanations, and tailored erasure draft. If the key is empty or the API call fails, automatically fall back to Layer 1 with zero error popups so the live demo never crashes.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://consentguard-dpdp.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/880c957e-f75e-41f8-872c-c85550281d40).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
