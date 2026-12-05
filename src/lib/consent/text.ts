import type {
  CategoryId,
  L3,
  PermissionId,
  RecipientId,
  RiskLevel,
  SectionId,
  Severity,
  Status,
} from "./types";

export const PERMISSION_LABEL: Record<PermissionId, L3> = {
  contacts: { en: "Contacts", kn: "ಸಂಪರ್ಕಗಳು", hi: "संपर्क" },
  sms: { en: "Read SMS", kn: "SMS ಓದುವಿಕೆ", hi: "SMS पढ़ना" },
  callLogs: { en: "Call Logs", kn: "ಕರೆ ದಾಖಲೆಗಳು", hi: "कॉल लॉग" },
  location: { en: "Precise Location", kn: "ನಿಖರ ಸ್ಥಳ", hi: "सटीक लोकेशन" },
  camera: { en: "Camera", kn: "ಕ್ಯಾಮೆರಾ", hi: "कैमरा" },
  microphone: { en: "Microphone", kn: "ಮೈಕ್ರೊಫೋನ್", hi: "माइक्रोफ़ोन" },
  photos: { en: "Photos & Media", kn: "ಫೋಟೋಗಳು ಮತ್ತು ಮೀಡಿಯಾ", hi: "फ़ोटो और मीडिया" },
  storage: { en: "Local Storage", kn: "ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ", hi: "लोकल स्टोरेज" },
  accessibility: {
    en: "Accessibility Service",
    kn: "ಆ್ಯಕ್ಸೆಸಿಬಿಲಿಟಿ ಸೇವೆ",
    hi: "एक्सेसिबिलिटी सेवा",
  },
};

export const CATEGORY_LABEL: Record<CategoryId, L3> = {
  finance: { en: "Finance / Lending", kn: "ಹಣಕಾಸು / ಸಾಲ", hi: "वित्त / ऋण" },
  utility: { en: "Device Utility", kn: "ಸಾಧನ ಉಪಯುಕ್ತತೆ", hi: "डिवाइस यूटिलिटी" },
  productivity: {
    en: "Productivity Utility",
    kn: "ಉತ್ಪಾದಕತೆ ಉಪಯುಕ್ತತೆ",
    hi: "प्रोडक्टिविटी यूटिलिटी",
  },
  shopping: { en: "Shopping / Delivery", kn: "ಶಾಪಿಂಗ್ / ಡೆಲಿವರಿ", hi: "शॉपिंग / डिलीवरी" },
  social: { en: "Social / Messaging", kn: "ಸಾಮಾಜಿಕ / ಸಂದೇಶ", hi: "सोशल / मैसेजिंग" },
  health: { en: "Telemedicine / Health", kn: "ಟೆಲಿಮೆಡಿಸಿನ್ / ಆರೋಗ್ಯ", hi: "टेलीमेडिसिन / स्वास्थ्य" },
  gaming: { en: "Gaming", kn: "ಗೇಮಿಂಗ್", hi: "गेमिंग" },
};

export const RECIPIENT_LABEL: Record<RecipientId, L3> = {
  recovery: { en: "Recovery Agents", kn: "ವಸೂಲಾತಿ ಏಜೆಂಟರು", hi: "रिकवरी एजेंट" },
  marketing: { en: "Marketing Affiliates", kn: "ಮಾರ್ಕೆಟಿಂಗ್ ಅಂಗಸಂಸ್ಥೆಗಳು", hi: "मार्केटिंग सहयोगी" },
  adNetworks: { en: "Ad Networks", kn: "ಜಾಹೀರಾತು ಜಾಲಗಳು", hi: "विज्ञापन नेटवर्क" },
  brokers: { en: "Data Brokers", kn: "ಡೇಟಾ ದಲ್ಲಾಳಿಗಳು", hi: "डेटा ब्रोकर" },
  ai: { en: "Third-Party AI Vendors", kn: "ಥರ್ಡ್-ಪಾರ್ಟಿ AI ಮಾರಾಟಗಾರರು", hi: "थर्ड-पार्टी AI वेंडर" },
  adTrackers: { en: "Advertising Trackers", kn: "ಜಾಹೀರಾತು ಟ್ರ್ಯಾಕರ್‌ಗಳು", hi: "विज्ञापन ट्रैकर" },
  analytics: { en: "Analytics Providers", kn: "ಅನಾಲಿಟಿಕ್ಸ್ ಸೇವಾದಾರರು", hi: "एनालिटिक्स प्रदाता" },
  credit: { en: "Credit Bureaus", kn: "ಕ್ರೆಡಿಟ್ ಬ್ಯೂರೋಗಳು", hi: "क्रेडिट ब्यूरो" },
  unnamed: { en: "Unnamed Third Parties", kn: "ಹೆಸರಿಸದ ಮೂರನೇ ಪಕ್ಷಗಳು", hi: "अनाम तीसरे पक्ष" },
};

export const NO_RECIPIENTS: L3 = {
  en: "None — Local Only",
  kn: "ಯಾರೂ ಇಲ್ಲ — ಸ್ಥಳೀಯ ಮಾತ್ರ",
  hi: "कोई नहीं — केवल लोकल",
};

export const LEVEL_LABEL: Record<RiskLevel, L3> = {
  high: { en: "High Risk", kn: "ಹೆಚ್ಚಿನ ಅಪಾಯ", hi: "उच्च जोखिम" },
  medium: { en: "Medium Risk", kn: "ಮಧ್ಯಮ ಅಪಾಯ", hi: "मध्यम जोखिम" },
  low: { en: "Low Risk", kn: "ಕಡಿಮೆ ಅಪಾಯ", hi: "कम जोखिम" },
};

export const SEVERITY_LABEL: Record<Severity, L3> = {
  high: { en: "High", kn: "ಹೆಚ್ಚು", hi: "उच्च" },
  medium: { en: "Medium", kn: "ಮಧ್ಯಮ", hi: "मध्यम" },
  safe: { en: "Safe", kn: "ಸುರಕ್ಷಿತ", hi: "सुरक्षित" },
};

export const STATUS_LABEL: Record<Status, L3> = {
  pass: { en: "Pass", kn: "ಪಾಸ್", hi: "पास" },
  warning: { en: "Warning", kn: "ಎಚ್ಚರಿಕೆ", hi: "चेतावनी" },
  fail: { en: "Fail", kn: "ವಿಫಲ", hi: "विफल" },
};

export const SECTION_TITLE: Record<SectionId, { ref: L3; name: L3 }> = {
  s6: {
    ref: { en: "Section 6", kn: "ಸೆಕ್ಷನ್ 6", hi: "धारा 6" },
    name: {
      en: "Purpose Limitation & Valid Consent",
      kn: "ಉದ್ದೇಶ ಮಿತಿ ಮತ್ತು ಮಾನ್ಯ ಸಮ್ಮತಿ",
      hi: "उद्देश्य सीमा और वैध सहमति",
    },
  },
  s8: {
    ref: { en: "Section 8(7)", kn: "ಸೆಕ್ಷನ್ 8(7)", hi: "धारा 8(7)" },
    name: { en: "Data Retention & Erasure", kn: "ಡೇಟಾ ಉಳಿಸಿಕೊಳ್ಳುವಿಕೆ ಮತ್ತು ಅಳಿಸುವಿಕೆ", hi: "डेटा रखना और मिटाना" },
  },
  s8c: {
    ref: { en: "Section 8(9)", kn: "ಸೆಕ್ಷನ್ 8(9)", hi: "धारा 8(9)" },
    name: { en: "Grievance Officer Contact", kn: "ದೂರು ಅಧಿಕಾರಿಯ ಸಂಪರ್ಕ", hi: "शिकायत अधिकारी का संपर्क" },
  },
  s11: {
    ref: { en: "Section 11", kn: "ಸೆಕ್ಷನ್ 11", hi: "धारा 11" },
    name: {
      en: "Third-Party Data Sharing Transparency",
      kn: "ಮೂರನೇ ಪಕ್ಷ ಡೇಟಾ ಹಂಚಿಕೆ ಪಾರದರ್ಶಕತೆ",
      hi: "थर्ड-पार्टी डेटा शेयरिंग में पारदर्शिता",
    },
  },
  s12: {
    ref: { en: "Section 12", kn: "ಸೆಕ್ಷನ್ 12", hi: "धारा 12" },
    name: { en: "Right to Erasure", kn: "ಡೇಟಾ ಅಳಿಸುವ ಹಕ್ಕು", hi: "डेटा मिटाने का अधिकार" },
  },
};

/** Templates use {name} placeholders filled by the engine. */
export const MISMATCH: Record<Severity, L3> = {
  high: {
    en: "A {category} app has no legitimate need for {perm}. This breaches DPDP data minimisation — only data needed for the stated purpose may be collected.",
    kn: "{category} ಆ್ಯಪ್‌ಗೆ {perm} ಅನುಮತಿಯ ನ್ಯಾಯಸಮ್ಮತ ಅಗತ್ಯವಿಲ್ಲ. ಇದು DPDP ಡೇಟಾ ಕನಿಷ್ಠೀಕರಣ ನಿಯಮದ ಉಲ್ಲಂಘನೆ — ಹೇಳಿದ ಉದ್ದೇಶಕ್ಕೆ ಬೇಕಾದ ಡೇಟಾವನ್ನಷ್ಟೇ ಸಂಗ್ರಹಿಸಬೇಕು.",
    hi: "{category} ऐप को {perm} की कोई वाजिब ज़रूरत नहीं है। यह DPDP के डेटा न्यूनीकरण नियम का उल्लंघन है — केवल बताए गए उद्देश्य के लिए ज़रूरी डेटा ही लिया जा सकता है।",
  },
  medium: {
    en: "{perm} is only occasionally justified for a {category} app. Allow it only while using the feature that needs it.",
    kn: "{category} ಆ್ಯಪ್‌ಗೆ {perm} ಕೆಲವೊಮ್ಮೆ ಮಾತ್ರ ಅಗತ್ಯ. ಆ ಸೌಲಭ್ಯ ಬಳಸುವಾಗ ಮಾತ್ರ ಅನುಮತಿ ನೀಡಿ.",
    hi: "{category} ऐप के लिए {perm} कभी-कभी ही ज़रूरी होता है। इसे केवल उस सुविधा के इस्तेमाल के समय ही अनुमति दें।",
  },
  safe: {
    en: "{perm} is consistent with what a {category} app needs to work.",
    kn: "{category} ಆ್ಯಪ್ ಕೆಲಸ ಮಾಡಲು {perm} ಅಗತ್ಯವಿರುವುದು ಸಹಜ.",
    hi: "{category} ऐप के काम करने के लिए {perm} की ज़रूरत सामान्य है।",
  },
};

export const RBI_NOTE: L3 = {
  en: " RBI's Digital Lending Guidelines also tell lending apps not to access this.",
  kn: " RBI ಡಿಜಿಟಲ್ ಸಾಲ ಮಾರ್ಗಸೂಚಿಗಳೂ ಸಾಲದ ಆ್ಯಪ್‌ಗಳು ಇದನ್ನು ಬಳಸಬಾರದು ಎನ್ನುತ್ತವೆ.",
  hi: " RBI के डिजिटल लेंडिंग दिशानिर्देश भी लोन ऐप्स को इसे एक्सेस करने से मना करते हैं।",
};

export const SECTION_DETAIL = {
  s6FailBundled: {
    en: "Consent is bundled with installing or using the app. The Act requires consent that is free, specific, informed and limited to a stated purpose.",
    kn: "ಆ್ಯಪ್ ಸ್ಥಾಪನೆ ಅಥವಾ ಬಳಕೆಯೊಂದಿಗೆ ಸಮ್ಮತಿಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ. ಕಾಯ್ದೆಯ ಪ್ರಕಾರ ಸಮ್ಮತಿ ಸ್ವತಂತ್ರ, ನಿರ್ದಿಷ್ಟ, ಮಾಹಿತಿಪೂರ್ಣ ಮತ್ತು ಹೇಳಿದ ಉದ್ದೇಶಕ್ಕೆ ಸೀಮಿತವಾಗಿರಬೇಕು.",
    hi: "सहमति ऐप इंस्टॉल या इस्तेमाल करने के साथ जोड़ दी गई है। कानून के अनुसार सहमति स्वतंत्र, विशिष्ट, सूचित और बताए गए उद्देश्य तक सीमित होनी चाहिए।",
  },
  s6FailPerms: {
    en: "The app asks for data well beyond its stated purpose, so consent cannot be specific or purpose-limited.",
    kn: "ಆ್ಯಪ್ ತನ್ನ ಉದ್ದೇಶಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು ಡೇಟಾ ಕೇಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಮ್ಮತಿ ನಿರ್ದಿಷ್ಟ ಅಥವಾ ಉದ್ದೇಶ-ಸೀಮಿತವಾಗಿಲ್ಲ.",
    hi: "ऐप अपने बताए उद्देश्य से कहीं ज़्यादा डेटा माँगता है, इसलिए सहमति विशिष्ट या उद्देश्य तक सीमित नहीं है।",
  },
  s6Warning: {
    en: "Some requested permissions go beyond the app's stated purpose. Check that each one is really needed.",
    kn: "ಕೆಲವು ಅನುಮತಿಗಳು ಆ್ಯಪ್‌ನ ಉದ್ದೇಶವನ್ನು ಮೀರಿವೆ. ಪ್ರತಿಯೊಂದೂ ನಿಜವಾಗಿ ಅಗತ್ಯವೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
    hi: "कुछ अनुमतियाँ ऐप के बताए उद्देश्य से आगे जाती हैं। जाँचें कि हर अनुमति सच में ज़रूरी है या नहीं।",
  },
  s6Pass: {
    en: "No bundled consent found, and the requested permissions fit the app's stated purpose.",
    kn: "ಸೇರಿಸಿದ ಸಮ್ಮತಿ ಕಂಡುಬಂದಿಲ್ಲ, ಮತ್ತು ಕೇಳಿದ ಅನುಮತಿಗಳು ಆ್ಯಪ್‌ನ ಉದ್ದೇಶಕ್ಕೆ ಹೊಂದುತ್ತವೆ.",
    hi: "बंडल की गई सहमति नहीं मिली, और माँगी गई अनुमतियाँ ऐप के उद्देश्य के अनुरूप हैं।",
  },
  s8Fail: {
    en: "The policy keeps your data indefinitely. Data must be erased once its purpose is served or consent is withdrawn.",
    kn: "ನೀತಿಯ ಪ್ರಕಾರ ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಅನಿರ್ದಿಷ್ಟ ಕಾಲ ಇಡಲಾಗುತ್ತದೆ. ಉದ್ದೇಶ ಪೂರ್ಣವಾದಾಗ ಅಥವಾ ಸಮ್ಮತಿ ಹಿಂಪಡೆದಾಗ ಡೇಟಾ ಅಳಿಸಬೇಕು.",
    hi: "पॉलिसी के अनुसार आपका डेटा अनिश्चित काल तक रखा जाता है। उद्देश्य पूरा होने या सहमति वापस लेने पर डेटा मिटाना ज़रूरी है।",
  },
  s8Warning: {
    en: "The policy does not say how long your data is kept or when it is deleted.",
    kn: "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಎಷ್ಟು ಕಾಲ ಇಡಲಾಗುತ್ತದೆ ಅಥವಾ ಯಾವಾಗ ಅಳಿಸಲಾಗುತ್ತದೆ ಎಂದು ನೀತಿಯಲ್ಲಿ ಹೇಳಿಲ್ಲ.",
    hi: "पॉलिसी यह नहीं बताती कि आपका डेटा कितने समय तक रखा जाएगा या कब मिटाया जाएगा।",
  },
  s8Pass: {
    en: "The policy limits storage or offers deletion, in line with the retention duty.",
    kn: "ನೀತಿಯು ಡೇಟಾ ಸಂಗ್ರಹವನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ ಅಥವಾ ಅಳಿಸುವ ಆಯ್ಕೆ ನೀಡುತ್ತದೆ.",
    hi: "पॉलिसी डेटा भंडारण को सीमित करती है या मिटाने का विकल्प देती है।",
  },
  s8cPass: {
    en: "The policy publishes a contact for questions and complaints about your data: {email}.",
    kn: "ನಿಮ್ಮ ಡೇಟಾ ಕುರಿತ ಪ್ರಶ್ನೆ ಮತ್ತು ದೂರುಗಳಿಗೆ ನೀತಿಯಲ್ಲಿ ಸಂಪರ್ಕ ವಿಳಾಸ ನೀಡಲಾಗಿದೆ: {email}.",
    hi: "आपके डेटा से जुड़े सवालों और शिकायतों के लिए पॉलिसी में संपर्क पता दिया गया है: {email}।",
  },
  s8cWarning: {
    en: "A Grievance Officer is mentioned, but no email or other way to reach them is given.",
    kn: "ದೂರು ಅಧಿಕಾರಿಯ ಉಲ್ಲೇಖವಿದೆ, ಆದರೆ ಅವರನ್ನು ಸಂಪರ್ಕಿಸಲು ಇಮೇಲ್ ಅಥವಾ ಬೇರೆ ಮಾರ್ಗ ನೀಡಿಲ್ಲ.",
    hi: "शिकायत अधिकारी का ज़िक्र है, लेकिन उनसे संपर्क करने के लिए ईमेल या कोई और तरीका नहीं दिया गया है।",
  },
  s8cFail: {
    en: "The policy names no Grievance Officer or contact person. The Act requires the app to publish one.",
    kn: "ನೀತಿಯಲ್ಲಿ ದೂರು ಅಧಿಕಾರಿ ಅಥವಾ ಸಂಪರ್ಕ ವ್ಯಕ್ತಿಯ ವಿವರ ಇಲ್ಲ. ಕಾಯ್ದೆಯ ಪ್ರಕಾರ ಆ್ಯಪ್ ಅದನ್ನು ಪ್ರಕಟಿಸಬೇಕು.",
    hi: "पॉलिसी में शिकायत अधिकारी या संपर्क व्यक्ति का कोई विवरण नहीं है। कानून के अनुसार ऐप को यह प्रकाशित करना ज़रूरी है।",
  },
  s11Fail: {
    en: "Your personal data is shared with or sold to high-risk recipients: {list}.",
    kn: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಹೆಚ್ಚಿನ ಅಪಾಯದ ಸ್ವೀಕರ್ತರೊಂದಿಗೆ ಹಂಚಲಾಗುತ್ತದೆ ಅಥವಾ ಮಾರಲಾಗುತ್ತದೆ: {list}.",
    hi: "आपका निजी डेटा उच्च जोखिम वाले प्राप्तकर्ताओं के साथ साझा किया या बेचा जाता है: {list}।",
  },
  s11Warning: {
    en: "Your data is shared with third parties ({list}). Ask the app for the full list of recipients.",
    kn: "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಮೂರನೇ ಪಕ್ಷಗಳೊಂದಿಗೆ ಹಂಚಲಾಗುತ್ತದೆ ({list}). ಸ್ವೀಕರ್ತರ ಪೂರ್ಣ ಪಟ್ಟಿಯನ್ನು ಆ್ಯಪ್‌ನಿಂದ ಕೇಳಿ.",
    hi: "आपका डेटा तीसरे पक्षों के साथ साझा किया जाता है ({list})। ऐप से प्राप्तकर्ताओं की पूरी सूची माँगें।",
  },
  s11Pass: {
    en: "No third-party sharing of your personal data was found in the policy.",
    kn: "ನೀತಿಯಲ್ಲಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾದ ಮೂರನೇ ಪಕ್ಷ ಹಂಚಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.",
    hi: "पॉलिसी में आपके निजी डेटा को तीसरे पक्ष से साझा करने का ज़िक्र नहीं मिला।",
  },
  s12Fail: {
    en: "No Grievance Officer contact and no way to erase your data is mentioned.",
    kn: "ದೂರು ಅಧಿಕಾರಿಯ ಸಂಪರ್ಕವಾಗಲಿ, ಡೇಟಾ ಅಳಿಸುವ ಮಾರ್ಗವಾಗಲಿ ಉಲ್ಲೇಖಿಸಿಲ್ಲ.",
    hi: "न शिकायत अधिकारी का संपर्क दिया गया है, न डेटा मिटाने का कोई तरीका।",
  },
  s12Warning: {
    en: "A contact or deletion option exists, but the erasure and grievance process is not clearly stated.",
    kn: "ಸಂಪರ್ಕ ಅಥವಾ ಅಳಿಸುವ ಆಯ್ಕೆ ಇದೆ, ಆದರೆ ಅಳಿಸುವಿಕೆ ಮತ್ತು ದೂರು ಪ್ರಕ್ರಿಯೆ ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿಲ್ಲ.",
    hi: "संपर्क या मिटाने का विकल्प मौजूद है, लेकिन डेटा मिटाने और शिकायत की प्रक्रिया साफ़ नहीं बताई गई है।",
  },
  s12Pass: {
    en: "A grievance contact ({email}) is published, so you can ask for correction or erasure.",
    kn: "ದೂರು ಸಂಪರ್ಕ ({email}) ಪ್ರಕಟಿಸಲಾಗಿದೆ; ತಿದ್ದುಪಡಿ ಅಥವಾ ಅಳಿಸುವಿಕೆಗೆ ನೀವು ಕೇಳಬಹುದು.",
    hi: "शिकायत संपर्क ({email}) दिया गया है; आप सुधार या डेटा मिटाने का अनुरोध कर सकते हैं।",
  },
} satisfies Record<string, L3>;

export const SUMMARY = {
  intro: {
    en: "{app} has a {level} privacy score of {score} out of 100.",
    kn: "{app} ಆ್ಯಪ್‌ನ ಗೌಪ್ಯತಾ ಅಪಾಯ ಅಂಕ 100 ರಲ್ಲಿ {score} — {level}.",
    hi: "{app} का प्राइवेसी जोखिम स्कोर 100 में से {score} है — {level}।",
  },
  permsFlagged: {
    en: "It asks for {n} permission(s) that a {category} app does not really need: {list}.",
    kn: "{category} ಆ್ಯಪ್‌ಗೆ ನಿಜವಾಗಿ ಅಗತ್ಯವಿಲ್ಲದ {n} ಅನುಮತಿ(ಗಳನ್ನು) ಇದು ಕೇಳುತ್ತದೆ: {list}.",
    hi: "यह {n} ऐसी अनुमति(याँ) माँगता है जिनकी {category} ऐप को असल में ज़रूरत नहीं है: {list}।",
  },
  permsOk: {
    en: "Its permissions match what a {category} app needs.",
    kn: "ಇದರ ಅನುಮತಿಗಳು {category} ಆ್ಯಪ್‌ನ ಅಗತ್ಯಕ್ಕೆ ಹೊಂದುತ್ತವೆ.",
    hi: "इसकी अनुमतियाँ {category} ऐप की ज़रूरत के अनुसार हैं।",
  },
  bundled: {
    en: "Consent is bundled with using the app, so you cannot say no to individual uses.",
    kn: "ಆ್ಯಪ್ ಬಳಕೆಯೊಂದಿಗೆ ಸಮ್ಮತಿಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಪ್ರತ್ಯೇಕ ಬಳಕೆಗಳಿಗೆ ನೀವು ನಿರಾಕರಿಸಲು ಆಗುವುದಿಲ್ಲ.",
    hi: "सहमति ऐप के इस्तेमाल के साथ जोड़ दी गई है, इसलिए आप अलग-अलग उपयोगों के लिए मना नहीं कर सकते।",
  },
  retentionFail: {
    en: "Your data is kept indefinitely.",
    kn: "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಅನಿರ್ದಿಷ್ಟ ಕಾಲ ಇಟ್ಟುಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    hi: "आपका डेटा अनिश्चित काल तक रखा जाता है।",
  },
  retentionWarn: {
    en: "The policy does not say how long your data is kept.",
    kn: "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಎಷ್ಟು ಕಾಲ ಇಟ್ಟುಕೊಳ್ಳಲಾಗುತ್ತದೆ ಎಂದು ನೀತಿಯಲ್ಲಿ ಹೇಳಿಲ್ಲ.",
    hi: "पॉलिसी यह नहीं बताती कि आपका डेटा कितने समय तक रखा जाएगा।",
  },
  shared: {
    en: "Your data is shared with: {list}.",
    kn: "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಇವರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ: {list}.",
    hi: "आपका डेटा इनके साथ साझा किया जाता है: {list}।",
  },
  notShared: {
    en: "No third-party data sharing was found.",
    kn: "ಮೂರನೇ ಪಕ್ಷಗಳೊಂದಿಗೆ ಡೇಟಾ ಹಂಚಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.",
    hi: "तीसरे पक्ष के साथ डेटा साझा करने का कोई ज़िक्र नहीं मिला।",
  },
  grievanceFail: {
    en: "There is no grievance contact or way to erase your data.",
    kn: "ದೂರು ಅಧಿಕಾರಿಯ ಸಂಪರ್ಕ ಅಥವಾ ಡೇಟಾ ಅಳಿಸುವ ಮಾರ್ಗ ನೀಡಿಲ್ಲ.",
    hi: "शिकायत अधिकारी का संपर्क या डेटा मिटाने का कोई तरीका नहीं दिया गया है।",
  },
  grievancePass: {
    en: "A grievance contact is available for erasure requests.",
    kn: "ಡೇಟಾ ಅಳಿಸುವ ವಿನಂತಿಗಾಗಿ ದೂರು ಸಂಪರ್ಕ ಲಭ್ಯವಿದೆ.",
    hi: "डेटा मिटाने के अनुरोध के लिए शिकायत संपर्क उपलब्ध है।",
  },
  adviceHigh: {
    en: "Revoke the flagged permissions and send the erasure request below.",
    kn: "ಗುರುತಿಸಿದ ಅನುಮತಿಗಳನ್ನು ಹಿಂಪಡೆಯಿರಿ ಮತ್ತು ಕೆಳಗಿನ ಡೇಟಾ ಅಳಿಸುವ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಿ.",
    hi: "चिह्नित अनुमतियाँ वापस लें और नीचे दिया गया डेटा मिटाने का अनुरोध भेजें।",
  },
  adviceMedium: {
    en: "Review the flagged permissions and allow only what you need.",
    kn: "ಗುರುತಿಸಿದ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಅಗತ್ಯವಿರುವುದಕ್ಕೆ ಮಾತ್ರ ಅನುಮತಿ ನೀಡಿ.",
    hi: "चिह्नित अनुमतियों की समीक्षा करें और केवल ज़रूरी अनुमति ही दें।",
  },
  adviceLow: {
    en: "This app looks safe to use with normal care.",
    kn: "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆಯೊಂದಿಗೆ ಈ ಆ್ಯಪ್ ಬಳಸಲು ಸುರಕ್ಷಿತವಾಗಿ ಕಾಣುತ್ತದೆ.",
    hi: "सामान्य सावधानी के साथ यह ऐप इस्तेमाल के लिए सुरक्षित लगता है।",
  },
} satisfies Record<string, L3>;

/** Setting names stay in English because that is how they appear on most phones. */
export const GUIDE = {
  androidOpen: {
    en: "Open Settings → Apps → {app}.",
    kn: "Settings → Apps → {app} ತೆರೆಯಿರಿ.",
    hi: "Settings → Apps → {app} खोलें।",
  },
  androidTap: {
    en: "Tap Permissions → {name}.",
    kn: "Permissions → {name} ಒತ್ತಿರಿ.",
    hi: "Permissions → {name} पर टैप करें।",
  },
  androidDeny: {
    en: "Choose “Don't allow”.",
    kn: "“Don't allow” ಆಯ್ಕೆಮಾಡಿ.",
    hi: "“Don't allow” चुनें।",
  },
  androidDenyLocation: {
    en: "Choose “Don't allow”, or pick “Allow only while using the app” and switch off “Use precise location”.",
    kn: "“Don't allow” ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ “Allow only while using the app” ಆರಿಸಿ “Use precise location” ಆಫ್ ಮಾಡಿ.",
    hi: "“Don't allow” चुनें, या “Allow only while using the app” चुनकर “Use precise location” बंद करें।",
  },
  accOpen: {
    en: "Open Settings → Accessibility → Installed apps.",
    kn: "Settings → Accessibility → Installed apps ತೆರೆಯಿರಿ.",
    hi: "Settings → Accessibility → Installed apps खोलें।",
  },
  accTap: { en: "Tap {app}.", kn: "{app} ಒತ್ತಿರಿ.", hi: "{app} पर टैप करें।" },
  accOff: { en: "Switch it off.", kn: "ಅದನ್ನು ಆಫ್ ಮಾಡಿ.", hi: "इसे बंद करें।" },
  iosOpen: {
    en: "Open Settings → Privacy & Security → {name}.",
    kn: "Settings → Privacy & Security → {name} ತೆರೆಯಿರಿ.",
    hi: "Settings → Privacy & Security → {name} खोलें।",
  },
  iosFind: {
    en: "Find {app} in the list.",
    kn: "ಪಟ್ಟಿಯಲ್ಲಿ {app} ಹುಡುಕಿ.",
    hi: "सूची में {app} ढूँढें।",
  },
  iosOff: { en: "Turn it off.", kn: "ಅದನ್ನು ಆಫ್ ಮಾಡಿ.", hi: "इसे बंद करें।" },
  iosOffLocation: {
    en: "Choose “Never”, or switch off “Precise Location”.",
    kn: "“Never” ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ “Precise Location” ಆಫ್ ಮಾಡಿ.",
    hi: "“Never” चुनें, या “Precise Location” बंद करें।",
  },
  iosOffPhotos: { en: "Choose “None”.", kn: "“None” ಆಯ್ಕೆಮಾಡಿ.", hi: "“None” चुनें।" },
  iosNA: {
    en: "iPhone does not let apps read this. No action needed.",
    kn: "iPhone ನಲ್ಲಿ ಆ್ಯಪ್‌ಗಳು ಇದನ್ನು ಓದಲು ಸಾಧ್ಯವಿಲ್ಲ. ಯಾವುದೇ ಕ್ರಮ ಬೇಕಿಲ್ಲ.",
    hi: "iPhone में ऐप्स इसे पढ़ नहीं सकते। कोई कार्रवाई ज़रूरी नहीं।",
  },
} satisfies Record<string, L3>;

export const UI = {
  riskScore: { en: "Privacy Risk Score", kn: "ಗೌಪ್ಯತಾ ಅಪಾಯ ಅಂಕ", hi: "प्राइवेसी जोखिम स्कोर" },
  mismatchTitle: {
    en: "Permission Mismatch Audit",
    kn: "ಅನುಮತಿ ಹೊಂದಾಣಿಕೆ ಪರಿಶೀಲನೆ",
    hi: "अनुमति मिसमैच ऑडिट",
  },
  mismatchSub: {
    en: "Requested permissions compared with what a {category} app needs (DPDP data minimisation).",
    kn: "{category} ಆ್ಯಪ್‌ಗೆ ಬೇಕಾದುದರ ಜೊತೆ ಕೇಳಿದ ಅನುಮತಿಗಳ ಹೋಲಿಕೆ (DPDP ಡೇಟಾ ಕನಿಷ್ಠೀಕರಣ).",
    hi: "माँगी गई अनुमतियों की तुलना {category} ऐप की ज़रूरत से (DPDP डेटा न्यूनीकरण)।",
  },
  noPerms: {
    en: "No permissions selected.",
    kn: "ಯಾವುದೇ ಅನುಮತಿ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ.",
    hi: "कोई अनुमति नहीं चुनी गई।",
  },
  complianceTitle: {
    en: "DPDP Act, 2023 Compliance & Third-Party Sharing Map",
    kn: "DPDP ಕಾಯ್ದೆ, 2023 ಅನುಸರಣೆ ಮತ್ತು ಮೂರನೇ ಪಕ್ಷ ಹಂಚಿಕೆ ನಕ್ಷೆ",
    hi: "DPDP अधिनियम, 2023 अनुपालन और थर्ड-पार्टी शेयरिंग मैप",
  },
  recipientsTitle: {
    en: "Who receives your data",
    kn: "ನಿಮ್ಮ ಡೇಟಾ ಯಾರಿಗೆ ಹೋಗುತ್ತದೆ",
    hi: "आपका डेटा किसे मिलता है",
  },
  guideTitle: {
    en: "Step-by-Step Permission Revocation Guide",
    kn: "ಹಂತ-ಹಂತದ ಅನುಮತಿ ಹಿಂಪಡೆಯುವ ಮಾರ್ಗದರ್ಶಿ",
    hi: "चरण-दर-चरण अनुमति वापस लेने की गाइड",
  },
  guideEmpty: {
    en: "No risky permissions found. Nothing to revoke.",
    kn: "ಅಪಾಯಕಾರಿ ಅನುಮತಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಹಿಂಪಡೆಯಲು ಏನೂ ಇಲ್ಲ.",
    hi: "कोई जोखिम भरी अनुमति नहीं मिली। कुछ भी वापस लेने की ज़रूरत नहीं।",
  },
  erasureTitle: {
    en: "One-Click DPDP Section 12 Data Erasure Request",
    kn: "ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ DPDP ಸೆಕ್ಷನ್ 12 ಡೇಟಾ ಅಳಿಸುವ ವಿನಂತಿ",
    hi: "एक क्लिक में DPDP धारा 12 डेटा मिटाने का अनुरोध",
  },
  erasureSub: {
    en: "Edit the draft if needed, then copy it or open it in your email app.",
    kn: "ಅಗತ್ಯವಿದ್ದರೆ ಕರಡನ್ನು ತಿದ್ದಿ, ನಂತರ ನಕಲಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ.",
    hi: "ज़रूरत हो तो ड्राफ़्ट बदलें, फिर कॉपी करें या अपने ईमेल ऐप में खोलें।",
  },
  to: { en: "To (Grievance Officer)", kn: "ಗೆ (ದೂರು ಅಧಿಕಾರಿ)", hi: "प्रति (शिकायत अधिकारी)" },
  subject: { en: "Subject", kn: "ವಿಷಯ", hi: "विषय" },
  message: { en: "Message", kn: "ಸಂದೇಶ", hi: "संदेश" },
  emailFound: {
    en: "Grievance email found in the policy.",
    kn: "ನೀತಿಯಲ್ಲಿ ದೂರು ಇಮೇಲ್ ಸಿಕ್ಕಿದೆ.",
    hi: "पॉलिसी में शिकायत ईमेल मिला।",
  },
  emailDefault: {
    en: "No email found in the policy. Replace this placeholder with the app's real grievance address.",
    kn: "ನೀತಿಯಲ್ಲಿ ಇಮೇಲ್ ಸಿಗಲಿಲ್ಲ. ಈ ಮಾದರಿ ವಿಳಾಸವನ್ನು ಆ್ಯಪ್‌ನ ನಿಜವಾದ ದೂರು ವಿಳಾಸದಿಂದ ಬದಲಿಸಿ.",
    hi: "पॉलिसी में ईमेल नहीं मिला। इस नमूना पते की जगह ऐप का असली शिकायत पता लिखें।",
  },
  copy: { en: "Copy Email", kn: "ಇಮೇಲ್ ನಕಲಿಸಿ", hi: "ईमेल कॉपी करें" },
  copied: { en: "Copied!", kn: "ನಕಲಿಸಲಾಗಿದೆ!", hi: "कॉपी हो गया!" },
  openMail: {
    en: "Open in Email App",
    kn: "ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
    hi: "ईमेल ऐप में खोलें",
  },
  safetyLead: {
    en: "High-risk app. If you face harassment, threats or misuse of your data, report it at",
    kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಆ್ಯಪ್. ಕಿರುಕುಳ, ಬೆದರಿಕೆ ಅಥವಾ ಡೇಟಾ ದುರ್ಬಳಕೆ ಎದುರಾದರೆ ಇಲ್ಲಿ ದೂರು ನೀಡಿ:",
    hi: "उच्च जोखिम वाला ऐप। उत्पीड़न, धमकी या डेटा के दुरुपयोग की स्थिति में यहाँ शिकायत करें:",
  },
  safetyCall: {
    en: "or call India's cyber crime helpline",
    kn: "ಅಥವಾ ಭಾರತದ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ:",
    hi: "या भारत की साइबर अपराध हेल्पलाइन पर कॉल करें:",
  },
  readAloud: { en: "Read Aloud", kn: "ಓದಿ ಹೇಳಿ", hi: "पढ़कर सुनाएँ" },
  pause: { en: "Pause", kn: "ವಿರಾಮ", hi: "रोकें" },
  resume: { en: "Resume", kn: "ಮುಂದುವರಿಸಿ", hi: "जारी रखें" },
  stop: { en: "Stop", kn: "ನಿಲ್ಲಿಸಿ", hi: "बंद करें" },
  nowReading: { en: "Now reading", kn: "ಈಗ ಓದುತ್ತಿದೆ", hi: "अभी पढ़ा जा रहा है" },
  paused: { en: "Paused", kn: "ವಿರಾಮದಲ್ಲಿದೆ", hi: "रुका हुआ" },
  voice: { en: "Voice", kn: "ಧ್ವನಿ", hi: "आवाज़" },
  deviceVoice: { en: "Device default", kn: "ಸಾಧನದ ಡೀಫಾಲ್ಟ್ ಧ್ವನಿ", hi: "डिवाइस की डिफ़ॉल्ट आवाज़" },
  voiceTip: {
    en: "Tip: Open in Microsoft Edge or Android Chrome for native Kannada/Hindi voices.",
    kn: "ಸಲಹೆ: ಕನ್ನಡ ಧ್ವನಿಗಾಗಿ Microsoft Edge ಅಥವಾ Android Chrome ನಲ್ಲಿ ತೆರೆಯಿರಿ.",
    hi: "सुझाव: हिंदी आवाज़ के लिए Microsoft Edge या Android Chrome में खोलें।",
  },
} satisfies Record<string, L3>;

/** Connecting phrases used only by the Read Aloud script (see speech.ts). */
export const SPEECH = {
  score: {
    en: "{app}. Privacy risk score is {score} out of 100.",
    kn: "{app} ಆ್ಯಪ್‌ನ ಗೌಪ್ಯತಾ ಅಪಾಯದ ಅಂಕ ನೂರರಲ್ಲಿ {score} ಆಗಿದೆ.",
    hi: "{app} ऐप का गोपनीयता जोखिम स्कोर 100 में से {score} है।",
  },
  level: { en: "Risk level: {level}.", kn: "ಅಪಾಯದ ಮಟ್ಟ: {level}.", hi: "जोखिम स्तर: {level}।" },
  permission: {
    en: "{perm}. Risk: {severity}. {why}",
    kn: "{perm}. ಅಪಾಯ: {severity}. {why}",
    hi: "{perm}। जोखिम: {severity}। {why}",
  },
  section: {
    en: "{ref}, {name}. Status: {status}. {detail}",
    kn: "{ref}, {name}. ಸ್ಥಿತಿ: {status}. {detail}",
    hi: "{ref}, {name}। स्थिति: {status}। {detail}",
  },
  recipients: { en: "{title}: {list}.", kn: "{title}: {list}.", hi: "{title}: {list}।" },
  android: { en: "On Android.", kn: "ಆಂಡ್ರಾಯ್ಡ್ ಫೋನ್‌ನಲ್ಲಿ.", hi: "एंड्रॉइड फ़ोन पर।" },
  ios: { en: "On iPhone.", kn: "ಐಫೋನ್‌ನಲ್ಲಿ.", hi: "आईफ़ोन पर।" },
  step: { en: "Step {n}. {text}", kn: "ಹಂತ {n}. {text}", hi: "चरण {n}। {text}" },
  email: {
    en: "Grievance Officer email: {email}.",
    kn: "ದೂರು ಅಧಿಕಾರಿಯ ಇಮೇಲ್: {email}.",
    hi: "शिकायत अधिकारी का ईमेल: {email}।",
  },
} satisfies Record<string, L3>;

export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => {
    const value = vars[key];
    return value === undefined ? whole : String(value);
  });
}
