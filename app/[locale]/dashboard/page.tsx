'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { BookOpen, Flame, Sparkles, Trophy } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Card } from '@/components/ui/Card';
import {
  db,
  DEFAULT_PROFILE_ID,
  getOrCreateProfile,
} from '@/lib/storage/db';
import { getXpProgress } from '@/features/learning/xp';

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const common = useTranslations('common');
  const locale = useLocale();
  const [storageError, setStorageError] = useState(false);
  const profile = useLiveQuery(
    () => db.profiles.get(DEFAULT_PROFILE_ID),
    [],
  );
  const completedLessons = useLiveQuery(
    () =>
      db.lessonProgress
        .where('profileId')
        .equals(DEFAULT_PROFILE_ID)
        .filter((progress) => progress.completed)
        .count(),
    [],
    0,
  );

  useEffect(() => {
    void getOrCreateProfile().catch((error: unknown) => {
      console.error('Unable to initialize the local student profile.', error);
      setStorageError(true);
    });
  }, []);

  if (storageError) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16">
        <p role="alert">{common('error')}</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16" aria-live="polite">
        <p>{common('loading')}</p>
      </main>
    );
  }

  const progress = getXpProgress(profile.totalXp);
  const stats = [
    {
      label: t('totalXp'),
      value: profile.totalXp,
      icon: Sparkles,
      color: 'text-amber-500',
    },
    {
      label: t('level'),
      value: profile.level,
      icon: Trophy,
      color: 'text-primary',
    },
    {
      label: t('lessonsDone'),
      value: completedLessons,
      icon: BookOpen,
      color: 'text-emerald-500',
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-8">
        <p className="font-semibold text-primary">{t('greeting')}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3" aria-label={t('title')}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {label}
              </p>
              <Icon className={color} size={20} aria-hidden="true" />
            </div>
            <p className="mt-4 text-3xl font-bold">{value}</p>
          </Card>
        ))}
      </section>

      <Card className="mt-5 p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Flame className="text-orange-500" aria-hidden="true" />
            <div>
              <h2 className="font-bold">{t('nextLevel')}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {progress.xpToNextLevel} XP
              </p>
            </div>
          </div>
          <span className="text-sm font-semibold text-primary">
            {progress.currentLevelXp}/100 XP
          </span>
        </div>
        <div
          className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.currentLevelXp}
          aria-label={t('nextLevel')}
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress.progressPercent}%` }}
          />
        </div>
      </Card>

      <Card className="mt-5 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">{t('quickStart')}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {t('quickStartDesc')}
          </p>
        </div>
        <Link
          href={`/${locale}/subjects`}
          className="rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          {t('openSubjects')}
        </Link>
      </Card>
    </main>
  );
}