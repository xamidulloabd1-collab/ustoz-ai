import type { Locale } from '@/i18n';

export type LessonSection = {
  heading: string;
  body: string;
  example: string;
};

export type LessonQuestion = {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type LessonTranslation = {
  title: string;
  description: string;
  sections: LessonSection[];
  question: LessonQuestion;
};

export type Lesson = {
  id: string;
  subject: 'math' | 'english';
  xpReward: number;
  translations: Record<Locale, LessonTranslation>;
};