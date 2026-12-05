import {
  getTranslations,
  unstable_setRequestLocale,
} from 'next-intl/server';
import Link from 'next/link';

import { Card } from '@/components/ui/Card';

export default async function Landing({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  unstable_setRequestLocale(locale);
  const t = await getTranslations('landing');

  const features = [
    { title: t('featureLessons'), description: t('featureLessonsDesc'), icon: '📚' },
    { title: t('featureProgress'), description: t('featureProgressDesc'), icon: '✨' },
    { title: t('featureTutor'), description: t('featureTutorDesc'), icon: '💬' },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20">
      <section className="relative isolate overflow-hidden py-20 text-center sm:py-28">
        <div className="absolute left-1/2 top-10 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl" />
        <p className="mx-auto mb-5 w-fit rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
          {t('eyebrow')}
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          {t('heroTitle')}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          {t('heroDesc')}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href={`/${locale}/subjects`}
            className="rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700"
          >
            {t('ctaPrimary')}
          </Link>
          <Link
            href={`/${locale}/ai-tutor`}
            className="rounded-xl border border-slate-200 bg-surface px-6 py-3 font-semibold transition hover:border-primary dark:border-slate-700"
          >
            {t('ctaSecondary')}
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="p-6">
            <span className="text-3xl" aria-hidden="true">
              {feature.icon}
            </span>
            <h2 className="mt-5 text-lg font-bold">{feature.title}</h2>
            <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
              {feature.description}
            </p>
          </Card>
        ))}
      </section>
    </main>
  );
}