'use client';

import Link from 'next/link';
import { BookOpen, Calculator, Languages, ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Card } from '@/components/ui/Card';
import { lessons } from '@/content/registry';
import type { Lesson } from '@/content/types';
import type { Locale } from '@/i18n';

const subjects: {
  id: Lesson['subject'];
  icon: typeof Calculator;
}[] = [
  { id: 'math', icon: Calculator },
  { id: 'english', icon: Languages },
];

export default function SubjectsPage() {
  const t = useTranslations('subjects');
  const lessonCopy = useTranslations('lesson');
  const locale = useLocale() as Locale;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      <section className="grid gap-5 md:grid-cols-2">
        {subjects.map(({ id, icon: Icon }) => {
          const subjectLessons = lessons.filter((lesson) => lesson.subject === id);
          const featuredLesson = subjectLessons[0];
          const title = t(id);
          const description = t(`${id}Desc`);

          return (
            <Card key={id} className="overflow-hidden">
              <div className="bg-gradient-to-br from-primary/10 to-indigo-400/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-2xl font-bold">{title}</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>
              <div className="space-y-3 p-6">
                <p className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <BookOpen size={16} aria-hidden="true" />
                  {t('lessonsCount', { count: subjectLessons.length })}
                </p>
                {featuredLesson && (
                  <Link
                    href={`/${locale}/learn/${featuredLesson.id}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 p-4 font-semibold transition hover:border-primary dark:border-slate-700"
                  >
                    <span>{featuredLesson.translations[locale].title}</span>
                    <span className="flex items-center gap-2 text-sm text-primary">
                      {lessonCopy('lesson')}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                )}
              </div>
            </Card>
          );
        })}
      </section>
    </main>
  );
}