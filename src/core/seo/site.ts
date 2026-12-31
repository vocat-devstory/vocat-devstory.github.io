/**
 * 검색 엔진과 공유 미리보기에 내보내는 사이트 주소들.
 * 경로는 src/pages의 같은 이름 파일이 만드는 경로와 같아야 합니다.
 */
import type { AppIconSize } from '@core/brand/brand-image-sizes';
import { SITE_URL } from '@core/config/external-links';
import { type Locale, localePath, locales, localeTags } from '@core/i18n/locale';
import { LEGAL_FALLBACK_LOCALE, type LegalDocument, legalDocumentPath, legalDocuments, legalLocales } from '@core/legal/legal-document';

export const absoluteUrl = (path: string): string => new URL(path, SITE_URL).href;

/** 첫 주소(/). 언어를 골라 보내는 페이지라 hreflang x-default로 씁니다. */
export const ROOT_PATH = '/';

export const sitePaths = {
  favicon: '/favicon.svg',
  manifest: '/site.webmanifest',
  sitemap: '/sitemap.xml',
} as const;

/** src/pages/og/[locale].png.ts가 만드는 언어별 공유 미리보기 이미지 경로 */
export const ogImagePath = (locale: Locale): string => `/og/${locale}.png`;

/** src/pages/icons/[size].png.ts가 만드는 앱 아이콘 경로 */
export const appIconPath = (size: AppIconSize): string => `/icons/${size}.png`;

export interface AlternateLink {
  hreflang: string;
  href: string;
}

/** 같은 내용을 언어별로 만든 페이지 묶음. 검색에 내보내는 페이지는 모두 한 묶음에 들고, 서로를 hreflang으로 가리킵니다. */
export interface LocalizedPages {
  paths: readonly { locale: Locale; path: string }[];
  /** 맞는 언어가 없을 때 보여줄 경로(x-default) */
  defaultPath: string;
}

export const landingPages: LocalizedPages = {
  paths: locales.map((locale) => ({ locale, path: localePath(locale) })),
  defaultPath: ROOT_PATH,
};

export const legalPages = (document: LegalDocument): LocalizedPages => ({
  paths: legalLocales.map((locale) => ({ locale, path: legalDocumentPath(locale, document) })),
  defaultPath: legalDocumentPath(LEGAL_FALLBACK_LOCALE, document),
});

export const localeAlternates = ({ paths, defaultPath }: LocalizedPages): AlternateLink[] => [
  ...paths.map(({ locale, path }) => ({ hreflang: localeTags[locale], href: absoluteUrl(path) })),
  { hreflang: 'x-default', href: absoluteUrl(defaultPath) },
];

/** 검색에 내보내는 모든 페이지 묶음 */
export const indexablePages: readonly LocalizedPages[] = [landingPages, ...legalDocuments.map(legalPages)];

/** 묶음에 든 페이지 경로(중복 없이) */
export const pagePaths = ({ paths, defaultPath }: LocalizedPages): string[] => [
  ...new Set([defaultPath, ...paths.map(({ path }) => path)]),
];
