// Sqwod Assistant pages (landing, privacy, terms, data processing agreement): the languages they exist in.
//
// The wording of each page lives in one file per language, next to this file:
//   landing.<lang>.astro   privacy.<lang>.astro   terms.<lang>.astro   dpa.<lang>.astro
// The four pages under src/pages/[lang]/assistant/ only pick the file for the language in the address.
//
// English is the original. US carriers and the weekly compliance check read the English pages, so the *.en.astro
// files must not change when a translation is added or edited.
//
// To add a language (for example French):
//   1. Copy the four *.de.astro files to *.fr.astro and translate them.
//   2. Add 'fr' to ASSISTANT_LANGS and to MONTHS and WRITE_DATE below.
//   3. In each of the four pages add the two lines marked "one line per language" (an import and an entry in CONTENT).
//   4. The site itself must know the language first: `languages` in src/i18n/ui.ts, and the language switch and
//      hreflang lines in src/layouts/Base.astro and src/components/Header.astro, which today know two languages only.
// text.astro (US text messages) is not part of this: it stays English only.
import type { Lang } from '../../i18n/ui';

export const ASSISTANT_LANGS: readonly Lang[] = ['en', 'de'];

export interface PageMeta { title: string; description: string }
// What a content file gives the page: the body to show, and the page title and description in its language.
export interface Content { default: any; meta: PageMeta }

/** The content for this language, out of the files a page imported. Stops the build with a clear message if one is missing. */
export function pick(content: Partial<Record<Lang, Content>>, lang: Lang): Content {
  const file = content[lang];
  if (!file) throw new Error(`Sqwod Assistant pages: no content file for language "${lang}". Add its import and its entry in CONTENT on this page.`);
  if (!file.meta?.title) throw new Error(`Sqwod Assistant pages: the "${lang}" content file must export meta = { title, description }`);
  return file;
}

const MONTHS: Record<Lang, string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
};
const WRITE_DATE: Record<Lang, (day: number, month: string, year: number) => string> = {
  en: (day, month, year) => `${month} ${day}, ${year}`,   // December 22, 2026
  de: (day, month, year) => `${day}. ${month} ${year}`,   // 22. Dezember 2026
};

/** A date written out in the page's language. Takes 'YYYY-MM-DD', so every language shows the same day. */
export function longDate(iso: string, lang: Lang): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m || +m[2] < 1 || +m[2] > 12) throw new Error(`Sqwod Assistant pages: "${iso}" is not a date like 2026-12-22`);
  return WRITE_DATE[lang](+m[3], MONTHS[lang][+m[2] - 1], +m[1]);
}
