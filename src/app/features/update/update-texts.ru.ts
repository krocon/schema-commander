import type { Translation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from './update-texts';

export const UPDATE_RU: Translation<typeof UPDATE_EN> = {
  title: 'Проверить обновления',
  checking: 'Запрос последнего релиза на GitHub…',
  upToDate: (version) => `Schema Commander ${version} — это последняя версия.`,
  newer: (latest, current) => `Доступна версия ${latest}. У вас установлена ${current}.`,
  published: (day) => `Опубликовано ${day}`,
  notesLabel: 'Примечания к выпуску',
  notesCut: 'Описание длиннее; остальная часть размещена на странице выпуска.',
  failed: 'Не удалось проверить обновления.',
  noRelease: 'Выпусков пока нет.',
  privacy:
    'Проверка запрашивает на GitHub сведения о последнем выпуске. Никакие данные о вас или этом компьютере не отправляются, ничего не скачивается и не устанавливается.',
  openPage: 'Открыть страницу загрузки',
  openFailed: 'Не удалось открыть страницу.',
  skip: 'Пропустить эту версию',
  again: 'Проверить ещё раз',
  close: 'Закрыть',
  available: (version) => `Доступна версия ${version}`,
  availableHint: 'Вышла более новая версия Schema Commander',
};
