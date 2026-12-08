import type { Translation } from '../../core/i18n/i18n';
import type { SNIPPET_EN } from './snippet-texts';

export const SNIPPET_RU: Translation<typeof SNIPPET_EN> = {
  title: 'Фрагменты',
  intro:
    'Введите префикс в редакторе и нажмите Tab: он развернётся в свой текст. Tab переходит от одного заполнителя к следующему.',
  list: 'Фрагменты',
  builtin: 'встроенный',
  own: 'свой',
  onlyFor: (databases) => `только ${databases}`,
  newSnippet: 'Новый',
  prefix: 'Префикс',
  prefixHint: 'Буквы, цифры, _ и -; то, что вы вводите в редакторе.',
  description: 'Описание',
  body: 'Текст',
  bodyHint:
    '${1:name} — заполнитель, одинаковые номера вводятся вместе, $0 — конечная позиция курсора. $TABLE и $SCHEMA — выбор в дереве схемы, $SELECTION — выделенный текст, $DATE — сегодняшняя дата.',
  save: 'Сохранить',
  delete: 'Удалить',
  editCopy: 'Изменить как собственный фрагмент',
  builtinNote:
    'Этот фрагмент входит в состав приложения. Собственный фрагмент с тем же префиксом заменит его.',
  prefixInvalid: 'Префикс содержит от 1 до 32 букв, цифр, _ или -.',
  prefixTaken: 'Собственный фрагмент с таким префиксом уже существует.',
  bodyMissing: 'Фрагменту нужен текст.',
  tooMany: 'Нет места для новых фрагментов.',
};
