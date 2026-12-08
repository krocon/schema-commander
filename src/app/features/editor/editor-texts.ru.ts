import type { Translation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from './editor-texts';

export const EDITOR_RU: Translation<typeof EDITOR_EN> = {
  running: (n, of) =>
    of > 1 ? `Выполнение: инструкция ${n} из ${of}` : 'Эта инструкция выполняется',
  label: 'SQL-редактор',
  loadFailed: 'Не удалось загрузить редактор.',
  loading: 'Загрузка редактора…',
};
