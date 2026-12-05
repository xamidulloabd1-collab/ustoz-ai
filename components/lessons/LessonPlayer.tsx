'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CheckCircle2, CircleHelp } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { Lesson } from '@/content/types';
import { awardXp } from '@/features/learning/xp';
import type { Locale } from '@/i18n';
import {
  db,
  DEFAULT_PROFILE_ID,
  getOrCreateProfile,
} from '@/lib/storage/db';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function LessonPlayer({
  lesson,
  locale,
}: {
  lesson: Lesson;
  locale: Locale;
}) {
  const t = useTranslations('lesson');
  const common = useTranslations('common');
  const content = lesson.translations[locale];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const progress = useLiveQuery(
    () => db.lessonProgress.get(`${DEFAULT_PROFILE_ID}:${lesson.id}`),
    [lesson.id],
  );

  async function submitAnswer() {
    if (selectedIndex === null || isSaving) {
      if (selectedIndex === null) setFeedback(t('chooseAnswer'));
      return;
    }

    setIsSaving(true);
    setFeedback(null);
    const correct = selectedIndex === content.question.correctIndex;

    try {
      await getOrCreateProfile();
      await db.quizResults.add({
        id: `${lesson.id}:${Date.now()}:${Math.random().toString(36).slice(2)}`,
        profileId: DEFAULT_PROFILE_ID,
        lessonId: lesson.id,
        score: correct ? 1 : 0,
        total: 1,
        correct,
        submittedAt: Date.now(),
      });

      if (correct) {
        await db.lessonProgress.put({
          id: `${DEFAULT_PROFILE_ID}:${lesson.id}`,
          profileId: DEFAULT_PROFILE_ID,
          lessonId: lesson.id,
          completed: true,
          completedAt: Date.now(),
          updatedAt: Date.now(),
        });
        const result = await awardXp({
          amount: lesson.xpReward,
          reason: `Completed ${lesson.id}`,
          sourceId: `lesson-complete:${lesson.id}`,
        });
        setFeedback(
          result.awarded
            ? t('correct', { xp: lesson.xpReward })
            : t('alreadyCompleted'),
        );
        setIsCorrect(true);
      } else {
        setFeedback(t('incorrect'));
        setIsCorrect(false);
      }
    } catch (error) {
      console.error('Unable to save lesson progress.', error);
      setStorageError(true);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link
        href={`/${locale}/subjects`}
        className="text-sm font-semibold text-primary hover:underline"
      >
        ← {common('backToSubjects')}
      </Link>

      <div className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {t('lesson')}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {content.description}
        </p>
      </div>

      <section className="mt-8 space-y-4" aria-labelledby="lesson-content">
        <h2 id="lesson-content" className="text-xl font-bold">
          {t('read')}
        </h2>
        {content.sections.map((section) => (
          <Card key={section.heading} className="p-5 sm:p-6">
            <h3 className="text-lg font-bold">{section.heading}</h3>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-200">
              {section.body}
            </p>
            <div className="mt-4 rounded-xl bg-primary/5 p-4 text-sm leading-6 dark:bg-primary/10">
              <span className="font-semibold">{t('example')}: </span>
              {section.example}
            </div>
          </Card>
        ))}
      </section>

      <Card className="mt-8 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <CircleHelp className="text-primary" size={21} aria-hidden="true" />
            {t('check')}
          </h2>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {t('xpReward', { xp: lesson.xpReward })}
          </span>
        </div>

        <p className="mt-5 font-semibold">{content.question.prompt}</p>
        <fieldset className="mt-4 space-y-3">
          <legend className="sr-only">{t('question')}</legend>
          {content.question.options.map((option, index) => (
            <label
              key={option}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                selectedIndex === index
                  ? 'border-primary bg-primary/5'
                  : 'border-slate-200 hover:border-primary/50 dark:border-slate-700'
              }`}
            >
              <input
                type="radio"
                name={`answer-${lesson.id}`}
                value={index}
                checked={selectedIndex === index}
                onChange={() => setSelectedIndex(index)}
                className="mt-1 accent-indigo-600"
                disabled={isCorrect}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>

        <Button
          className="mt-5"
          onClick={submitAnswer}
          disabled={isSaving || isCorrect}
        >
          {isSaving ? common('loading') : t('submit')}
        </Button>

        {feedback && (
          <div
            className={`mt-4 flex items-start gap-2 text-sm ${
              isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'
            }`}
            role="status"
          >
            {isCorrect && <CheckCircle2 size={18} aria-hidden="true" />}
            <span>{feedback}</span>
          </div>
        )}
        {storageError && (
          <p className="mt-4 text-sm text-red-600" role="alert">
            {common('error')}
          </p>
        )}
        {progress?.completed && !feedback && (
          <p className="mt-4 text-sm font-semibold text-emerald-600">
            {t('completed')}
          </p>
        )}
        {isCorrect && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {content.question.explanation}
          </p>
        )}
      </Card>
    </main>
  );
}