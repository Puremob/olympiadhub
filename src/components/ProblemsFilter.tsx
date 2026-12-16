import { useEffect, useState } from 'react';
import { problemsCount } from '../lib/format';

interface OlympiadChip {
  id: string;
  short: string;
  count: number;
}

interface Props {
  olympiads: OlympiadChip[];
  total: number;
}

/**
 * Фильтры каталога задач: олимпиада, направление, сложность.
 * Карточки задач собраны при сборке сайта (атрибуты data-problem, data-olymp,
 * data-dir, data-level), а этот компонент показывает и скрывает нужные,
 * прячет пустые группы и пересчитывает счётчики.
 */
export default function ProblemsFilter({ olympiads, total }: Props) {
  const [olymp, setOlymp] = useState('all');
  const [dir, setDir] = useState('all');
  const [level, setLevel] = useState('all');
  const [ready, setReady] = useState(false);

  // Начальные значения берём из адреса: /problems/?olymp=imo&level=2
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const o = params.get('olymp');
    const d = params.get('dir');
    const l = params.get('level');
    if (o && olympiads.some((x) => x.id === o)) setOlymp(o);
    if (d === 'math' || d === 'info') setDir(d);
    if (l === '1' || l === '2' || l === '3') setLevel(l);
    setReady(true);
  }, [olympiads]);

  useEffect(() => {
    if (!ready) return;

    let shown = 0;
    document.querySelectorAll<HTMLElement>('[data-problem]').forEach((card) => {
      const ok =
        (olymp === 'all' || card.dataset.olymp === olymp) &&
        (dir === 'all' || card.dataset.dir === dir) &&
        (level === 'all' || card.dataset.level === level);
      card.hidden = !ok;
      if (ok) shown += 1;
    });

    document.querySelectorAll<HTMLElement>('[data-group]').forEach((group) => {
      const n = group.querySelectorAll('[data-problem]:not([hidden])').length;
      group.hidden = n === 0;
      const counter = group.querySelector<HTMLElement>('[data-group-count]');
      if (counter) counter.textContent = problemsCount(n);
    });

    const empty = document.getElementById('problems-empty');
    if (empty) empty.hidden = shown !== 0;

    const params = new URLSearchParams(window.location.search);
    const sync = (key: string, value: string) => {
      if (value === 'all') params.delete(key);
      else params.set(key, value);
    };
    sync('olymp', olymp);
    sync('dir', dir);
    sync('level', level);
    const qs = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : ''));
  }, [olymp, dir, level, ready]);

  const chips: OlympiadChip[] = [{ id: 'all', short: 'Все олимпиады', count: total }, ...olympiads];

  return (
    <div>
      <div className="chips" role="group" aria-label="Олимпиада">
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={olymp === c.id}
            onClick={() => setOlymp(c.id)}
          >
            {c.short}
            <span className="n">{c.count}</span>
          </button>
        ))}
      </div>
      <div className="filters">
        <label htmlFor="filter-dir">
          Направление
          <select id="filter-dir" value={dir} onChange={(e) => setDir(e.target.value)}>
            <option value="all">Все</option>
            <option value="math">Математика</option>
            <option value="info">Информатика</option>
          </select>
        </label>
        <label htmlFor="filter-level">
          Сложность
          <select id="filter-level" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="all">Любая</option>
            <option value="1">Лёгкая</option>
            <option value="2">Средняя</option>
            <option value="3">Сложная</option>
          </select>
        </label>
      </div>
    </div>
  );
}
