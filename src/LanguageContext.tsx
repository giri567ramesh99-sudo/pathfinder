import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'ne';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Header
    "muni_title": "PATHFINDERS",
    "muni_sub": "Municipal Opportunity Intelligence",
    "lumbini": "Lumbini Zone",
    "nepal": "Rupandehi, Nepal",
    "utc_clock": "Active System Clock",

    // Navigation Tabs
    "tab_ingestion": "1. Ingestion Portal",
    "tab_graph": "2. Talent Graph View",
    "tab_gap": "3. Skill Gap Analysis",
    "tab_roadmap": "4. Action Roadmap",
    "tab_match": "5. Neutral Career Match",
    "tab_learning": "6. Retraining Hub & Futures",
    "tab_gigs": "7. Gigs & Internships",
    "tab_gov": "8. Gov Vacancies",

    // Profile Indicators
    "active_profile": "Active Transition Profile",
    "no_profile": "No profile analyzed yet. Please submit or select a preset under Ingestion Portal.",

    // Footer
    "almp_title": "Anytime Core Skills & Talent Mobilization Guidelines (Nepal)",
    "almp_desc": "The modern Anytime for Nepal newly framework secures our local labor market by focusing on competencies over credentials. In Butwal, we implement this with active multi-sector coordination: removing strict degree barriers (Flexibility), securing continuous learning paths via municipal support (Security), and formulating state-of-the-art matching algorithms centered completely on verified skill nodes (Retraining).",
    "support_title": "Municipal Support Desk",
    "support_desc": "If you are a resident of Rupandehi looking for study aid vouchers, please reach out directly to the Ward Commissioner desk at Ward 4, Butwal.",
    "copyright": "© 2026 Butwal Metropolitan City. Commissioned under the Directive of the Mayor of Butwal.",
    "security_level": "Unbiased Skill Matching ID Security Level: SHA-256 Validated",

    // Common Buttons / Actions
    "btn_translate": "Language / भाषा",
    "btn_en": "English",
    "btn_ne": "नेपाली",
    "btn_apply": "Confirm Application",
    "btn_register_exam": "Register for Lok Sewa Exam",
    "registered_dispatched": "Registered (Exam Token Dispatched)",
    "app_evaluating": "Application Under Evaluation"
  },
  ne: {
    // Header
    "muni_title": "पाथफाइन्डर्स (PATHFINDERS)",
    "muni_sub": "नगरपालिका अवसर र सीप व्यवस्थापन प्रणाली",
    "lumbini": "लुम्बिनी प्रदेश",
    "nepal": "रुपन्देही, नेपाल",
    "utc_clock": "सक्रिय प्रणाली घडी",

    // Navigation Tabs
    "tab_ingestion": "१. इनजेसन पोर्टल",
    "tab_graph": "२. प्रतिभा ग्राफ",
    "tab_gap": "३. सीप दुरी विश्लेषण",
    "tab_roadmap": "४. कार्य मार्गचित्र",
    "tab_match": "५. निष्पक्ष करियर मिलान",
    "tab_learning": "६. पुनर्तालिम केन्द्र",
    "tab_gigs": "७. गिज र इन्टर्नशिप",
    "tab_gov": "८. सरकारी रिक्त पदहरू",

    // Profile Indicators
    "active_profile": "सक्रिय संक्रमण प्रोफाइल",
    "no_profile": "कुनै प्रोफाइल विश्लेषण गरिएको छैन। कृपया इनजेसन पोर्टलमा गएर नयाँ पेश गर्नुहोस् वा छनौट गर्नुहोस्।",

    // Footer
    "almp_title": "सक्रिय सदैव नेपाल सीप तथा श्रम परिचालन निर्देशिका",
    "almp_desc": "नेपालको सदैव सीप र श्रम ढाँचा (Anytime for Nepal newly Framework) योग्यताको सट्टा कार्यक्षमतामा केन्द्रित भई हाम्रो स्थानीय श्रम बजारलाई सुरक्षित गर्दछ। बुटवलमा हामी यसलाई बहु-क्षेत्रीय सहकार्यमार्फत लागू गर्छौं: शैक्षिक योग्यताका कडा बाधाहरू हटाएर (लचिलोपन), निरन्तर तालिम र अध्ययनका लागि नगरपालिकाको सहयोग सुनिश्चित गर्दै (सुरक्षा), र प्रमाणित सीपहरूमा जोड दिई स्वचालित मिलान एल्गोरिदम प्रणाली तयार गरेर (पुनर्तालिम)।",
    "support_title": "नगरपालिका सहायता केन्द्र",
    "support_desc": "यदि तपाईं अध्ययन सहायता भौचर खोज्दै हुनुहुन्छ भने, कृपया वडा नं. ४, बुटवलको वडा कार्यालयमा सिधै सम्पर्क गर्नुहोस्।",
    "copyright": "© २०२६ बुटवल उपमहानगरपालिका। बुटवलका नगर प्रमुखको निर्देशन अन्तर्गत तयार गरिएको।",
    "security_level": "निष्पक्ष सीप मिलान आईडी सुरक्षा स्तर: SHA-256 प्रमाणित",

    // Common Buttons / Actions
    "btn_translate": "भाषा / Language",
    "btn_en": "English",
    "btn_ne": "नेपाली",
    "btn_apply": "आवेदन पुष्टि गर्नुहोस्",
    "btn_register_exam": "लोक सेवा परीक्षाको लागि दर्ता गर्नुहोस्",
    "registered_dispatched": "दर्ता भएको (परीक्षा टोकन पठाइयो)",
    "app_evaluating": "आवेदन मुल्यांकन अन्तर्गत छ"
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('butwal_lang');
    return (saved === 'ne' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('butwal_lang', lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[language][key] || TRANSLATIONS['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
