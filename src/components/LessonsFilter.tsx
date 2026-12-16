import { useEffect, useState } from 'react';

const OPTIONS = [
  { id: 'all', label: 'Все' },
  { id: 'math', label: 'Математика' },
  { id: 'info', label: 'Информатика' },
] as const;

type Dir = (typeof OPTIONS)[number]['id'];

/**
 * Переключатель направлений на странице уроков.
 * Карточки уроков собраны при сборке сайта (атрибуты data-lesson и data-dir),
 * а этот компонент только показывает и скрывает нужные.
 */
export default function LessonsFilter() {
  const [dir, setDir] = useState<Dir>('all');
  const [ready, setReady] = useState(false);

  // Начальное значение берём из адреса: /lessons/?dir=math
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get('dir');
    if (d === 'math' || d === 'info') setDir(d);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.querySelectorAll<HTMLElement>('[data-lesson]').forEach((el) => {
      el.hidden = dir !== 'all' && el.dataset.dir !== dir;
    });
    document.querySelectorAll<HTMLElement>('[data-group]').forEach((group) => {
      group.hidden = group.querySelectorAll('[data-lesson]:not([hidden])').length === 0;
    });

    const params = new URLSearchParams(window.location.search);
    if (dir === 'all') params.delete('dir');
    else params.set('dir', dir);
    const qs = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : ''));
  }, [dir, ready]);

  return (
    <div className="chips" role="group" aria-label="Направление">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          className="chip"
          aria-pressed={dir === o.id}
          onClick={() => setDir(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
