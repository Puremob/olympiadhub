import { useEffect, useState } from 'react';
import { dayIndex } from '../lib/daily';
import { DIRECTIONS, LEVELS, type Direction, type Level } from '../lib/labels';

export interface DailyItem {
  title: string;
  direction: Direction;
  topic: string;
  level: Level;
  source: string;
  href: string;
}

interface Props {
  items: DailyItem[];
  /** Номер, выбранный при сборке: нужен, чтобы HTML до загрузки скриптов не был пустым. */
  initialIndex: number;
}

/** Карточка «Задача дня»: задача меняется каждый день по дате в браузере. */
export default function DailyProblem({ items, initialIndex }: Props) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(dayIndex(items.length));
  }, [items.length]);

  const item = items[index];
  if (!item) return null;

  return (
    <section className="card daily" aria-label="Задача дня">
      <div className="row">
        <span className="label">Задача дня</span>
        <span className={`badge lv${item.level}`}>{LEVELS[item.level]}</span>
      </div>
      <p className="topic">
        {DIRECTIONS[item.direction]} · {item.topic}
      </p>
      <h2>{item.title}</h2>
      <p className="muted">{item.source}</p>
      <a className="btn btn-primary block" href={item.href}>
        Попробовать решить →
      </a>
    </section>
  );
}
