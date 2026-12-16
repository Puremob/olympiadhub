import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { OLYMPIAD_IDS } from './data/olympiads';

const direction = z.enum(['math', 'info']);
const level = z.union([z.literal(1), z.literal(2), z.literal(3)]);

// Урок: файл src/content/lessons/<название>.mdx
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    direction,
    topic: z.string(),
    level,
    /** Порядок в списке уроков и в переходах «предыдущий / следующий». */
    order: z.number().int(),
    /** Короткое описание для карточки и заголовка страницы. */
    lead: z.string(),
  }),
});

// Задача: файл src/content/problems/<название>.mdx
const problems = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/problems' }),
  schema: z.object({
    title: z.string(),
    /** Ключ олимпиады из src/data/olympiads.ts. */
    olympiad: z.enum(OLYMPIAD_IDS),
    year: z.number().int().optional(),
    /** Номер задачи в варианте олимпиады. */
    number: z.number().int().optional(),
    direction,
    topic: z.string(),
    level,
    /** Уроки, к которым относится задача (имена файлов без .mdx). */
    lessons: z.array(reference('lessons')).default([]),
  }),
});

export const collections = { lessons, problems };
