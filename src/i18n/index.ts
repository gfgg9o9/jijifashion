import { Language, translations, TranslationDictionary } from './translations';

export * from './translations';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'ar',
    name: 'Tunisian Arabic',
    nativeName: 'تونسية (عربية)',
    flag: '🇹🇳',
    dir: 'rtl'
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    dir: 'ltr'
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    dir: 'ltr'
  }
];

const STORAGE_LANG_KEY = 'raqi_selected_language';
const STORAGE_DETECTED_KEY = 'raqi_detected_language';

/**
 * Automatically detects the client's browser/system language:
 * - Checks localStorage first for user explicit choice.
 * - Otherwise inspects navigator.languages or navigator.language.
 * - If Arabic (ar, ar-TN, ar-DZ, etc.) -> 'ar'
 * - If French (fr, fr-TN, fr-FR, etc.) -> 'fr'
 * - Otherwise -> 'en'
 */
export function detectClientLanguage(): { language: Language; wasAutoDetected: boolean } {
  if (typeof window === 'undefined') {
    return { language: 'fr', wasAutoDetected: false };
  }

  // 1. Check if user already manually selected a language
  const saved = localStorage.getItem(STORAGE_LANG_KEY) as Language | null;
  if (saved && (saved === 'en' || saved === 'fr' || saved === 'ar')) {
    return { language: saved, wasAutoDetected: false };
  }

  // 2. Auto-detect from browser / client environment
  let detected: Language = 'fr'; // default for Tunisia commerce if undetermined
  try {
    const navLangs = navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || (navigator as any).userLanguage || ''];

    for (const lang of navLangs) {
      if (!lang) continue;
      const lower = lang.toLowerCase();
      if (lower.startsWith('ar')) {
        detected = 'ar';
        break;
      }
      if (lower.startsWith('fr')) {
        detected = 'fr';
        break;
      }
      if (lower.startsWith('en')) {
        detected = 'en';
        break;
      }
    }
  } catch {
    detected = 'fr';
  }

  // Record that this was auto-detected
  try {
    localStorage.setItem(STORAGE_DETECTED_KEY, detected);
  } catch {
    // Ignore storage issues
  }

  return { language: detected, wasAutoDetected: true };
}

export function saveUserLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    localStorage.removeItem(STORAGE_DETECTED_KEY);
  } catch {
    // Ignore storage issues
  }
}

export function getTranslation(lang: Language, key: keyof TranslationDictionary): string {
  const dict = translations[lang] || translations.fr;
  return dict[key] || translations.en[key] || String(key);
}
