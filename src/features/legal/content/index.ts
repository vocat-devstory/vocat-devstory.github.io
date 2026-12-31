import { Locale } from '@core/i18n/locale';
import { LegalDocument, type LegalLocale } from '@core/legal/legal-document';
import { Content as EnPrivacy } from './en/privacy.md';
import { Content as EnTerms } from './en/terms.md';
import { Content as KoPrivacy } from './ko/privacy.md';
import { Content as KoTerms } from './ko/terms.md';

/** 약관 본문. 개정하면 같은 폴더의 .md 파일을 고칩니다. */
export const legalContents: Record<LegalLocale, Record<LegalDocument, typeof KoTerms>> = {
  [Locale.Ko]: { [LegalDocument.Terms]: KoTerms, [LegalDocument.Privacy]: KoPrivacy },
  [Locale.En]: { [LegalDocument.Terms]: EnTerms, [LegalDocument.Privacy]: EnPrivacy },
};
