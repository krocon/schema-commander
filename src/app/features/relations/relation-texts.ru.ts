import type { Translation } from '../../core/i18n/i18n';
import type { RELATION_EN } from './relation-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function ruStr(n: string, one: string, few: string, many: string): string {
  const num = Number(String(n).replace(/[\s,.\u00a0\u202f]/g, ''));
  return Number.isFinite(num) ? ru(num, one, few, many) : many;
}

export const RELATION_RU: Translation<typeof RELATION_EN> = {
  onlyTables: 'Переходить по связям можно в таблице, открытой из дерева схемы («Открыть данные»).',
  noCatalog: 'Не удалось прочитать внешние ключи таблицы.',
  noRow: 'Сначала выберите ячейку.',
  noKeys: (table) => `У ${table} нет внешних ключей.`,
  noIncoming: (table) => `Ни одна таблица не ссылается на ${table}.`,
  nullKey: 'Здесь ключ равен NULL: он ни на что не ссылается.',
  longKey: 'Ключ представляет собой очень длинный текст: перейти по нему отсюда нельзя.',
  cut: (n) =>
    n === 1
      ? 'Выделено слишком много строк: учитывается только первый ключ.'
      : ru(
          n,
          `Выделено слишком много строк: учитывается только ${n} первый различный ключ.`,
          `Выделено слишком много строк: учитываются только первые ${n} различных ключа.`,
          `Выделено слишком много строк: учитываются только первые ${n} различных ключей.`,
        ),
  path: 'Путь',
  back: 'Назад',
  forward: 'Вперёд',
  keyFilter: (columns, n) => `${columns}: ${n} ${ru(n, 'ключ', 'ключа', 'ключей')}`,
  dropKeys: 'Показать всю таблицу',
  forwardTitle: (table) => `${table} ссылается на`,
  backwardTitle: (table) => `На ${table} ссылаются`,
  listLabel: 'Связи',
  own: 'своя',
  nothingThere: 'NULL',
  count: 'Подсчитать',
  countAll: 'Подсчитать все',
  counting: '…',
  countFailed: '?',
  rows: (n) => `${n} ${ruStr(n, 'строка', 'строки', 'строк')}`,
  openHere: 'Открыть',
  openTab: 'Открыть в новой вкладке',
  close: 'Закрыть',
  peekTitle: (table) => `${table}`,
  peekNone: 'Ни одна строка не содержит этот ключ.',
  peekMore: (n) =>
    n === 1
      ? 'Показана первая строка.'
      : ru(
          n,
          `Показана ${n} первая строка.`,
          `Показаны первые ${n} строки.`,
          `Показаны первые ${n} строк.`,
        ),
  rowN: (n) => `Строка ${n}`,
  nullValue: 'NULL',
  column: 'Столбец',
  value: 'Значение',
  defineTitle: (table) => `Связи таблицы ${table}`,
  defineIntro:
    'Если в базе данных не задан внешний ключ, укажите здесь, на что ссылается столбец. Сохраняется для этого подключения.',
  fromColumn: 'Столбец',
  toSchema: 'Схема',
  toTable: 'Таблица',
  toColumn: 'Целевой столбец',
  offers: 'Определено по имени',
  add: 'Добавить',
  missing: 'Необходимо указать таблицу и столбец.',
  yours: 'Ваши связи для этой таблицы',
  noneYet: 'Пока нет.',
  remove: (text) => `Удалить ${text}`,
};
