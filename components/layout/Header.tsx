'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { GraduationCap, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { locales, type Locale } from '@/i18n';

const localeNames: Record<Locale, string> = {
  uz: 'O‘zbek',
  ru: 'Русский',
  en: 'English',
};

export function Header() {
  const t = useTranslations('nav');
  const common = useTranslations('common');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  function changeLocale(nextLocale: Locale) {
    const segments = pathname.split('/');
    segments[1] = nextLocale;
    router.push(segments.join('/') || `/${nextLocale}`);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-background/90 backdrop-blur dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2 font-bold tracking-tight"
          aria-label="UstozAI home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <GraduationCap size={20} aria-hidden="true" />
          </span>
          <span className="text-lg">UstozAI</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
          <Link className="transition hover:text-primary" href={`/${locale}`}>
            {t('home')}
          </Link>
          <Link
            className="transition hover:text-primary"
            href={`/${locale}/dashboard`}
          >
            {t('dashboard')}
          </Link>
          <Link
            className="transition hover:text-primary"
            href={`/${locale}/subjects`}
          >
            {t('subjects')}
          </Link>
          <Link
            className="transition hover:text-primary"
            href={`/${locale}/ai-tutor`}
          >
            {t('tutor')}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="locale-picker">
            {common('localeLabel')}
          </label>
          <select
            id="locale-picker"
            aria-label={common('localeLabel')}
            className="h-10 max-w-28 rounded-xl border border-slate-200 bg-surface px-2 text-sm dark:border-slate-700"
            value={locale}
            onChange={(event) => changeLocale(event.target.value as Locale)}
          >
            {locales.map((item) => (
              <option key={item} value={item}>
                {localeNames[item]}
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-label={
              resolvedTheme === 'dark'
                ? common('switchToLight')
                : common('switchToDark')
            }
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-surface transition hover:border-primary dark:border-slate-700"
          >
            {resolvedTheme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}