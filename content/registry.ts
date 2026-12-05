import type { Lesson } from './types';
import arithmetic from './lessons/math/01-arithmetic';
import presentSimple from './lessons/english/01-present-simple';

export const lessons: Lesson[] = [arithmetic, presentSimple];

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}

export function getLessonsBySubject(subject: Lesson['subject']): Lesson[] {
  return lessons.filter((lesson) => lesson.subject === subject);
}