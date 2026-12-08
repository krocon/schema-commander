import type { Translation } from '../../core/i18n/i18n';
import type { HISTORY_EN } from './history-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const HISTORY_RU: Translation<typeof HISTORY_EN> = {
  title: 'История',
  entries: (n) => `${n} ${ru(n, 'запись', 'записи', 'записей')}`,
  searchPlaceholder: 'Поиск…',
  searchLabel: 'Поиск по истории',
  connection: 'Подключение',
  allConnections: 'Все подключения',
  failedOnly: 'только ошибки',
  ownOnly: 'только мои',
  listLabel: 'Выполненные инструкции',
  loading: 'Загрузка…',
  nothingFound: 'Ничего не найдено.',
  loadMore: 'Загрузить ещё',
  previewLabel: 'Инструкция из истории',
  deleteEntry: 'Удалить запись',
  clear: 'Очистить историю…',
  copy: 'Копировать',
  inNewTab: 'В новой вкладке',
  runAgain: 'Выполнить снова',
  saveAsQuery: 'Сохранить как запрос…',
  insert: 'Вставить',
  clearTitle: 'Очистить историю',
  clearConnection: (name) => `Все записи подключения «${name}» будут удалены безвозвратно.`,
  clearAll: 'Вся история будет удалена безвозвратно.',
  panelSearch: 'Поиск по истории',
  reading: 'Чтение истории…',
  noEntries: 'Нет записей.',
  recent: 'Недавно выполненные',
  whole: 'Вся история…',
  failed: 'Ошибка',
  cancelled: 'отменено',
  rows: (n) => `${n} ${ru(n, 'строка', 'строки', 'строк')}`,
};
