import { olympiadInfo, type OlympiadId } from '../data/olympiads';

export type Level = 1 | 2 | 3;
export type Direction = 'math' | 'info';

export const LEVELS: Record<Level, string> = {
  1: 'Лёгкая',
  2: 'Средняя',
  3: 'Сложная',
};

export const DIRECTIONS: Record<Direction, string> = {
  math: 'Математика',
  info: 'Информатика',
};

interface SourceInfo {
  olympiad: OlympiadId;
  year?: number;
  number?: number;
}

/** Подпись источника: «IMO 1959, задача 1» или «Авторская задача». */
export function sourceLabel(p: SourceInfo): string {
  const o = olympiadInfo(p.olympiad);
  if (p.year === undefined) return o.plainLabel ?? o.short;
  return p.number === undefined ? `${o.short} ${p.year}` : `${o.short} ${p.year}, задача ${p.number}`;
}
