import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';

import { Card } from '@/components/ui/Card';
import type { Locale } from '@/i18n';

export default function OfflinePage({
  params,
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(params.locale);
  const t = useTranslations('common');
  const locale = useLocale() as Locale;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <Card className="p-8 text-center sm:p-12">
        <h1 className="text-2xl font-bold">{t('offlineTitle')}</h1>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
          {t('offlineDescription')}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={`/${locale}/subjects`}
            className="rounded-xl bg-primary px-5 py-3 font-semibold text-white"
          >
            {t('startLearning')}
          </Link>
          <Link
            href={`/${locale}/dashboard`}
            className="rounded-xl border border-slate-200 px-5 py-3 font-semibold dark:border-slate-700"
          >
            {t('dashboardLink')}
          </Link>
        </div>
      </Card>
    </main>
  );
}
