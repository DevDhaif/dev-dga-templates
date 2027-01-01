import { copy } from '@/i18n/copy';
import { LOCALES, type Locale } from '@/i18n/locale';
import { TEMPLATES } from './templates';

export interface PageMeta {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  image: string;
  /** The same page in every locale. */
  alternates: Record<Locale, string>;
  /** The 404 template reads as a missing page to a search engine. */
  noindex: boolean;
}

const INDEX_TITLE: Record<Locale, string> = {
  ar: 'قوالب كود المنصات · قوالب صفحات حكومية بـ React',
  en: 'DGA Platforms Code templates · Saudi government pages in React',
};
const TITLE_SUFFIX: Record<Locale, string> = {
  ar: 'قالب React لكود المنصات',
  en: 'DGA Platforms Code React template',
};

const alternatesFor = (path: string): Record<Locale, string> => ({
  ar: `/ar${path}`,
  en: `/en${path}`,
});

export const PAGES: PageMeta[] = LOCALES.flatMap((locale) => [
  {
    path: `/${locale}`,
    locale,
    title: INDEX_TITLE[locale],
    description: copy[locale].templates.description,
    image: '/images/templates/home.jpg',
    alternates: alternatesFor(''),
    noindex: false,
  },
  ...TEMPLATES.map(({ key, path, image }) => ({
    path: `/${locale}/${path}`,
    locale,
    title: `${copy[locale].templates.items[key].name} · ${TITLE_SUFFIX[locale]}`,
    description: copy[locale].templates.items[key].description,
    image,
    alternates: alternatesFor(`/${path}`),
    noindex: key === 'notFound',
  })),
]);

export function pageTitle(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, '');
  return PAGES.find((page) => page.path === path)?.title;
}
