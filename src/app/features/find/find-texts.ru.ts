import type { Translation } from '../../core/i18n/i18n';
import type { FIND_EN } from './find-texts';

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

export const FIND_RU: Translation<typeof FIND_EN> = {
  bar: 'Поиск в результате',
  field: 'Поиск',
  placeholder: 'Поиск в результате',
  caseSensitive: 'Учитывать регистр',
  wholeWord: 'Слово целиком',
  regex: 'Регулярное выражение',
  inColumn: 'Искать в',
  allColumns: 'Все столбцы',
  previous: 'Предыдущее совпадение',
  next: 'Следующее совпадение',
  close: 'Закрыть поиск',
  none: 'Нет совпадений',
  hits: (n) => `${n} ${ruStr(n, 'совпадение', 'совпадения', 'совпадений')}`,
  hitOf: (at, n) => `${at} из ${n}`,
  counting: (n) => `пока ${n} ${ruStr(n, 'совпадение', 'совпадения', 'совпадений')}…`,
  manyHits: (kept) =>
    String(kept).trim() === '1'
      ? 'Отмечается и доступно для перехода только первое совпадение.'
      : ruStr(
          kept,
          `Отмечается и доступно для перехода только ${kept} первое совпадение.`,
          `Отмечаются и доступны для перехода только первые ${kept} совпадения.`,
          `Отмечаются и доступны для перехода только первые ${kept} совпадений.`,
        ),
  badPattern: (why) => `Некорректное регулярное выражение: ${why}`,
  row: 'Строка',
  goToRow: 'Перейти к строке',
  go: 'Перейти',
  noOther: 'Ниже в этом столбце нет другого значения.',
  noNull: 'Ниже в этом столбце нет значений NULL.',
  noCursor: 'Сначала выберите ячейку.',
  noResult: 'Нет результата для поиска.',
  columns: 'Столбцы',
  columnsTitle: 'Столбцы результата',
  columnFilter: 'Фильтровать столбцы',
  columnList: 'Столбцы',
  shown: 'Показан',
  pinned: 'Закреплён',
  showColumn: (name) => `Показать ${name}`,
  pinColumn: (name) => `Закрепить ${name} слева`,
  moveUp: (name) => `Переместить ${name} вперёд`,
  moveDown: (name) => `Переместить ${name} назад`,
  jump: 'Перейти к столбцу',
  showAll: 'Показать все',
  fit: 'Подогнать ширину всех столбцов',
  reset: 'Сбросить',
  done: 'Закрыть',
  hint: 'Enter переходит к столбцу; Alt+↑/↓ перемещает его.',
  noColumns: 'Нет подходящих столбцов.',
  columnCount: (shown, all) => `Показано ${shown} из ${all}`,
};
