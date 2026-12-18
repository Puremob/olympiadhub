// Список олимпиад. Чтобы добавить новую, допишите запись ниже:
// ключ (латиницей, например "vsosh") затем указывается в поле olympiad у задач.
// Порядок записей определяет порядок групп на странице задач.

export interface Olympiad {
  /** Полное название: заголовок группы на странице задач. */
  name: string;
  /** Короткое название для меток и кнопок фильтра. */
  short: string;
  /** Подпись источника для задач без года (авторские задачи). */
  plainLabel?: string;
}

export const OLYMPIADS = {
  imo: {
    name: 'Международная математическая олимпиада',
    short: 'IMO',
  },
  own: {
    name: 'Авторские задачи Olympiad Hub',
    short: 'Авторские',
    plainLabel: 'Авторская задача',
  },
  kg: {
    name: 'Государственная олимпиада Кыргызской Республики',
    short: 'Олимпиада КР',
  },
  vsosh: { 
    name: 'Всероссийская олимпиада школьников', 
    short: 'ВсОШ', },  
} satisfies Record<string, Olympiad>;

export type OlympiadId = keyof typeof OLYMPIADS;

/** Идентификаторы в порядке объявления (нужны для схемы z.enum). */
export const OLYMPIAD_IDS = Object.keys(OLYMPIADS) as [OlympiadId, ...OlympiadId[]];

export function olympiadInfo(id: OlympiadId): Olympiad {
  return OLYMPIADS[id];
}
