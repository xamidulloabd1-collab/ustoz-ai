import Dexie, { type Table } from 'dexie';

export const DEFAULT_PROFILE_ID = 'local-student';

export type Profile = {
  id: string;
  name: string;
  totalXp: number;
  level: number;
  createdAt: number;
  updatedAt: number;
};

export type LessonProgress = {
  id: string;
  profileId: string;
  lessonId: string;
  completed: boolean;
  completedAt: number | null;
  updatedAt: number;
};

export type QuizResult = {
  id: string;
  profileId: string;
  lessonId: string;
  score: number;
  total: number;
  correct: boolean;
  submittedAt: number;
};

export type XpEvent = {
  id: string;
  profileId: string;
  amount: number;
  reason: string;
  sourceId: string | null;
  createdAt: number;
};

class UstozAIDatabase extends Dexie {
  profiles!: Table<Profile, string>;
  lessonProgress!: Table<LessonProgress, string>;
  quizResults!: Table<QuizResult, string>;
  xpEvents!: Table<XpEvent, string>;

  constructor() {
    super('ustoz-ai');
    this.version(1).stores({
      profiles: 'id, updatedAt',
      lessonProgress: 'id, profileId, lessonId, completed, updatedAt',
      quizResults: 'id, profileId, lessonId, submittedAt',
      xpEvents: 'id, profileId, sourceId, createdAt',
    });
  }
}

export const db = new UstozAIDatabase();

export async function getOrCreateProfile(): Promise<Profile> {
  return db.transaction('rw', db.profiles, async () => {
    const existing = await db.profiles.get(DEFAULT_PROFILE_ID);
    if (existing) return existing;

    const now = Date.now();
    const profile: Profile = {
      id: DEFAULT_PROFILE_ID,
      name: 'Student',
      totalXp: 0,
      level: 1,
      createdAt: now,
      updatedAt: now,
    };
    await db.profiles.add(profile);
    return profile;
  });
}