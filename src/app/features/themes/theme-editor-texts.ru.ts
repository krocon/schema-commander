import type { Translation } from '../../core/i18n/i18n';
import type { THEME_EDITOR_EN } from './theme-editor-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const THEME_EDITOR_RU: Translation<typeof THEME_EDITOR_EN> = {
  title: 'Редактировать схему',
  brightness: 'Яркость',
  dark: 'тёмная',
  light: 'светлая',
  filter: 'Фильтр',
  filterPlaceholder: 'Имя токена',
  dropped: (n, names) =>
    `${ru(n, `Отброшена ${n} запись из файла`, `Отброшены ${n} записи из файла`, `Отброшено ${n} записей из файла`)}: ${names}`,
  chooseColor: (token) => `${token}, выбрать цвет`,
  valueOf: (token) => `${token}, значение`,
  resetToken: (token) => `Сбросить ${token}`,
  resetHint: 'Сбросить к базовому значению',
  noToken: 'Ни один токен не подходит под фильтр.',
  allPairsOk: 'Все пары контрастности соответствуют WCAG AA.',
  failingPairs: (n) =>
    `⚠ ${n} ${ru(n, 'пара контрастности ниже', 'пары контрастности ниже', 'пар контрастности ниже')} WCAG AA.`,
  export: 'Экспорт…',
  reallyDelete: 'Действительно удалить?',
  nameTaken: 'Такое название уже существует.',
  exportTitle: 'Экспорт цветовой схемы',
  fileKind: 'Цветовая схема',
  unnamed: 'Схема',
  contrast: (ratio, against, min) => `Контраст ${ratio}:1 на фоне ${against} (требуется ${min}:1)`,
  copyOf: (name, n) => (n < 2 ? `${name} (копия)` : `${name} (копия ${n})`),
  nameMissing: 'Введите название.',
  nameTooLong: (max) => `Не более ${max} ${ru(max, 'символа', 'символов', 'символов')}.`,
  nameControl: 'Название содержит управляющие символы.',
  imported: 'Импортированная схема',
};
