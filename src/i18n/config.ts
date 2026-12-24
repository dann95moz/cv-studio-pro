import i18n from 'i18next';
import type { BackendModule } from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English is the fallback language: it is bundled in the entry chunk so that missing keys in
// any other locale always resolve instantly. All other locales are loaded on demand.
import enCommon from './locales/en/common.json';
import enLanding from './locales/en/landing.json';
import enProfile from './locales/en/profile.json';
import enTarget from './locales/en/target.json';
import enPreview from './locales/en/preview.json';
import enAudit from './locales/en/audit.json';
import enGap from './locales/en/gap.json';
import enHistory from './locales/en/history.json';
import enSettings from './locales/en/settings.json';
import enFeedback from './locales/en/feedback.json';

export const BUNDLED_RESOURCES = {
  en: {
    common: enCommon,
    landing: enLanding,
    profile: enProfile,
    target: enTarget,
    preview: enPreview,
    audit: enAudit,
    gap: enGap,
    history: enHistory,
    settings: enSettings,
    feedback: enFeedback,
  },
} as const;

export const I18N_NAMESPACES = [
  'common',
  'landing',
  'profile',
  'target',
  'preview',
  'audit',
  'gap',
  'history',
  'settings',
  'feedback',
] as const;

type LocaleModule = { default: Record<string, unknown> };

// Lazy loaders for every non-English locale file. `vite.config.ts` groups them into one chunk
// per language (`locale-es`, `locale-fr`, ...), so switching language costs a single request.
const LAZY_LOCALE_LOADERS = import.meta.glob<LocaleModule>([
  './locales/*/*.json',
  '!./locales/en/*.json',
]);

/** Minimal i18next backend that resolves locale JSON through Vite's lazy glob imports. */
const lazyLocaleBackend: BackendModule = {
  type: 'backend',
  init: () => undefined,
  read: (language, namespace, callback) => {
    const loader = LAZY_LOCALE_LOADERS[`./locales/${language}/${namespace}.json`];
    if (!loader) {
      callback(new Error(`Missing locale resource: ${language}/${namespace}`), null);
      return;
    }
    loader()
      .then((mod) => callback(null, mod.default))
      .catch((err: unknown) => callback(err instanceof Error ? err : new Error(String(err)), null));
  },
};

/**
 * Resolves once the detected language (and the English fallback) are ready.
 * Await it before first render to avoid a flash of untranslated/English content.
 */
function syncDocumentLang(lng?: string): void {
  if (typeof document !== 'undefined' && lng) {
    document.documentElement.lang = lng.split('-')[0];
  }
}

i18n.on('languageChanged', syncDocumentLang);

export const i18nReady: Promise<unknown> = i18n
  .use(lazyLocaleBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: BUNDLED_RESOURCES,
    partialBundledLanguages: true,
    fallbackLng: 'en',
    supportedLngs: ['en', 'es', 'fr', 'de', 'it'],
    defaultNS: 'common',
    ns: [...I18N_NAMESPACES],
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'i18nextLng',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    syncDocumentLang(i18n.resolvedLanguage || i18n.language);
  })
  .catch((err: unknown) => {
    // Never block the app on a locale load failure: English fallback keeps the UI usable.
    console.warn('[i18n] Initialization finished with errors, using fallback language:', err);
  });

export default i18n;
