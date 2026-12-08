import type { Translation } from '../../core/i18n/i18n';
import type { SAVED_EN } from './saved-texts';

const ru = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SAVED_RU: Translation<typeof SAVED_EN> = {
  search: 'Поиск сохранённых запросов',
  tree: 'Сохранённые запросы',
  empty:
    'Сохранённых запросов пока нет. Команда «Сохранить как запрос…» сохраняет здесь текст вкладки.',
  nothingFound: 'Подходящих сохранённых запросов нет.',
  reading: 'Чтение…',
  truncated: 'В этой папке больше файлов, чем показано.',
  folderCount: (n) => `${n} ${ru(n, 'запрос', 'запроса', 'запросов')}`,
  open: 'Открыть',
  openHint: 'Открыть в новой вкладке (Enter)',
  insert: 'Вставить',
  insertHint: 'Вставить в редактор (Alt+Enter)',
  run: 'Выполнить',
  runHint: 'Открыть в новой вкладке и выполнить (Ctrl/Cmd+Enter)',
  edit: 'Свойства…',
  delete: 'Удалить',
  deleteTitle: 'Удалить сохранённый запрос',
  deleteQuestion: (name) =>
    `«${name}» будет перемещён в системную корзину. Оттуда его можно восстановить.`,
  folder: 'Папка сохранённых запросов',
  chooseFolder: 'Выбрать папку…',
  defaultFolder: 'Использовать папку по умолчанию',
  folderGone: 'Папка сохранённых запросов не найдена; используется папка по умолчанию.',
  saved: (name) => `«${name}» сохранён.`,
  nothingToSave: 'Нет текста для сохранения.',
  saveTitle: 'Сохранить как запрос',
  editTitle: 'Свойства сохранённого запроса',
  name: 'Имя',
  folderField: 'Папка',
  folderHint:
    'Пусто = корневая папка; a/b = папка b внутри папки a. Новые папки создаются автоматически.',
  description: 'Описание',
  tags: 'Теги',
  tagsHint: 'Через запятую.',
  bind: (connection) => `Привязан к подключению «${connection}»`,
  bindNone: 'Привязан к подключению',
  bindHint: 'При открытии отсюда запрос запускается на этом подключении.',
  save: 'Сохранить',
  nameMissing: 'Сохранённому запросу нужно имя.',
  folderInvalid: 'Недопустимое имя папки.',
  preview: 'Предпросмотр',
  boundTo: (connection) => `Подключение: ${connection}`,
};
