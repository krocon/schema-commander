import type { Translation } from './i18n';
import type { COMMON_EN } from './common-texts';

export const COMMON_RU: Translation<typeof COMMON_EN> = {
  ok: 'ОК',
  cancel: 'Отмена',
  close: 'Закрыть',
  save: 'Сохранить',
  delete: 'Удалить',
  remove: 'Убрать',
  yes: 'Да',
  no: 'Нет',
  back: 'Назад',
  next: 'Далее',
  search: 'Поиск',
  reset: 'Сбросить',
  loading: 'Загрузка…',
  none: 'Нет',
  all: 'Все',
  name: 'Имя',
  closeMenu: 'Закрыть меню',
  closeMessage: 'Закрыть сообщение',
  keymapUnreadable:
    'Не удалось прочитать ваши сочетания клавиш; применяются значения по умолчанию.',
};
