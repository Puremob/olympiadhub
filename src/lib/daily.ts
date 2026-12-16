/** Номер задачи дня: меняется раз в сутки по локальной дате и идёт по кругу. */
export function dayIndex(length: number, date: Date = new Date()): number {
  if (length <= 0) return 0;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return day % length;
}
