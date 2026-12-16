/** Число со словом в правильной форме: 1 задача, 2 задачи, 5 задач. */
export function plural(n: number, one: string, few: string, many: string): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} ${one}`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

export const problemsCount = (n: number): string => plural(n, 'задача', 'задачи', 'задач');
export const lessonsCount = (n: number): string => plural(n, 'урок', 'урока', 'уроков');
