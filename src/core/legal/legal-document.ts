import { Locale } from '@core/i18n/locale';

/** 약관 문서. 값은 주소 경로(`/<언어>/<값>/`)에 씁니다. 본문은 features/legal/content에 있습니다. */
export enum LegalDocument {
  Terms = 'terms',
  Privacy = 'privacy',
}

export const legalDocuments: readonly LegalDocument[] = Object.values(LegalDocument);

/** 약관 문서가 있는 언어. 나머지 언어에서는 영어 문서를 보여줍니다. */
export const legalLocales = [Locale.Ko, Locale.En] as const;
export type LegalLocale = (typeof legalLocales)[number];

export const LEGAL_FALLBACK_LOCALE: LegalLocale = Locale.En;

const isLegalLocale = (locale: Locale): locale is LegalLocale => (legalLocales as readonly Locale[]).includes(locale);

/** 그 언어 사용자에게 보여줄 약관 문서의 언어 */
export const legalLocaleFor = (locale: Locale): LegalLocale => (isLegalLocale(locale) ? locale : LEGAL_FALLBACK_LOCALE);

export const legalTitles: Record<LegalLocale, Record<LegalDocument, string>> = {
  [Locale.Ko]: {
    [LegalDocument.Terms]: '서비스 이용약관',
    [LegalDocument.Privacy]: '개인정보 처리방침',
  },
  [Locale.En]: {
    [LegalDocument.Terms]: 'Terms Of Service',
    [LegalDocument.Privacy]: 'Privacy Policy',
  },
};

export const legalDocumentPath = (locale: LegalLocale, document: LegalDocument): string => `/${locale}/${document}/`;
