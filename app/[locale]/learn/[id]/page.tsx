import { notFound } from 'next/navigation';

import { LessonPlayer } from '@/components/lessons/LessonPlayer';
import { getLesson } from '@/content/registry';
import { locales, type Locale } from '@/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    ['math-arithmetic', 'english-present-simple'].map((id) => ({
      locale,
      id,
    })),
  );
}

export default function LessonPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const lesson = getLesson(params.id);
  if (!lesson || !locales.includes(params.locale as Locale)) notFound();

  return (
    <LessonPlayer lesson={lesson} locale={params.locale as Locale} />
  );
}