import { getCollection, type CollectionEntry } from 'astro:content';
import { OLYMPIAD_IDS } from '../data/olympiads';

export type LessonEntry = CollectionEntry<'lessons'>;
export type ProblemEntry = CollectionEntry<'problems'>;

/** Уроки в порядке поля order. */
export async function getLessons(): Promise<LessonEntry[]> {
  const all = await getCollection('lessons');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Задачи: по олимпиадам (в порядке из olympiads.ts), внутри — новые годы выше. */
export async function getProblems(): Promise<ProblemEntry[]> {
  const all = await getCollection('problems');
  return all.sort(
    (a, b) =>
      OLYMPIAD_IDS.indexOf(a.data.olympiad) - OLYMPIAD_IDS.indexOf(b.data.olympiad) ||
      (b.data.year ?? 0) - (a.data.year ?? 0) ||
      a.id.localeCompare(b.id, 'ru', { numeric: true }),
  );
}

export function problemsOfLesson(problems: ProblemEntry[], lessonId: string): ProblemEntry[] {
  return problems
    .filter((p) => p.data.lessons.some((l) => l.id === lessonId))
    .sort((a, b) => a.data.level - b.data.level);
}

export function lessonsOfProblem(lessons: LessonEntry[], problem: ProblemEntry): LessonEntry[] {
  const ids = new Set(problem.data.lessons.map((l) => l.id));
  return lessons.filter((l) => ids.has(l.id));
}
