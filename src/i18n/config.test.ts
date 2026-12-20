import { describe, it, expect } from 'vitest';
import i18n, { i18nReady, I18N_NAMESPACES } from './config';
import { SUPPORTED_LANGUAGES } from '../constants/languages';

describe('i18n lazy locale loading', () => {
  it('bundles only English up-front and resolves init', async () => {
    await i18nReady;
    expect(i18n.hasResourceBundle('en', 'common')).toBe(true);
    expect(i18n.hasResourceBundle('fr', 'common')).toBe(false);
  });

  it.each(SUPPORTED_LANGUAGES.filter((lng) => lng !== 'en'))(
    'loads every namespace for "%s" on demand',
    async (lng) => {
      await i18n.changeLanguage(lng);
      expect(i18n.language).toBe(lng);
      for (const ns of I18N_NAMESPACES) {
        expect(i18n.hasResourceBundle(lng, ns), `${lng}/${ns}`).toBe(true);
      }
    }
  );

  it('returns translated text after switching and falls back to English for unknown keys', async () => {
    await i18n.changeLanguage('es');
    const es = i18n.getResourceBundle('es', 'common') as Record<string, unknown>;
    const en = i18n.getResourceBundle('en', 'common') as Record<string, unknown>;
    expect(JSON.stringify(es)).not.toBe(JSON.stringify(en));
    expect(i18n.t('common:__definitely_missing_key__', 'English fallback')).toBe('English fallback');
  });
});
