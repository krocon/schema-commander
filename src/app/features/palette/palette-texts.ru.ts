import type { Translation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from './palette-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const PALETTE_RU: Translation<typeof PALETTE_EN> = {
  title: 'Палитра команд',
  search: 'Поиск команды',
  placeholder: 'Поиск команды…',
  commands: 'Команды',
  none: 'Нет подходящих команд.',
  count: (n) => `${n} ${ru(n, 'команда', 'команды', 'команд')}`,
  gotoTitle: 'Перейти к чему угодно',
  gotoSearch: 'Поиск таблиц, представлений, подпрограмм, вкладок и подключений',
  gotoPlaceholder:
    'Перейти к… (t: таблицы, c: столбцы, f: подпрограммы, q: сохранённые запросы, @ подключения, > команды)',
  gotoList: 'Совпадения',
  gotoNone: 'Ничего не найдено.',
  gotoReading: 'Чтение имён из базы данных…',
  gotoNoSaved: 'Нет подходящих сохранённых запросов.',
  gotoSavedKeys: 'Enter: открыть · Alt+Enter: вставить текст · Ctrl/⌘+Enter: открыть и выполнить',
  gotoCount: (n) => `${n} ${ru(n, 'совпадение', 'совпадения', 'совпадений')}`,
  gotoCountOf: (shown, all) =>
    `${shown} из ${all} ${ru(all, 'совпадения', 'совпадений', 'совпадений')} — введите больше символов для уточнения`,
  gotoKeys:
    'Enter: открыть · Shift+Enter: подробности · Alt+Enter: вставить имя · Ctrl/⌘+Enter: SELECT · Ctrl/⌘+Shift+Enter: показать в дереве',
  kinds: {
    table: 'Таблица',
    view: 'Представление',
    matview: 'Материализованное представление',
    routine: 'Подпрограмма',
    sequence: 'Последовательность',
    column: 'Столбец',
    tab: 'Открытая вкладка',
    connection: 'Подключение',
    saved: 'Сохранённый запрос',
  },
  icons: {
    table: 'T',
    view: 'V',
    matview: 'M',
    routine: 'ƒ',
    sequence: '#',
    column: 'c',
    tab: '▭',
    connection: '@',
    saved: 'Q',
  },
};
