// Ссылки с учётом base (на GitHub Pages сайт живёт по адресу /<репозиторий>/).

const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Ссылка на страницу: url('lessons') → /lessons/ (с учётом base). */
export function url(path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `${base}/${clean}/` : `${base}/`;
}

/** Ссылка на файл из папки public: asset('favicon.svg'). */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}
