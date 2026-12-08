import type { Translation } from '../../core/i18n/i18n';
import type { FORMAT_EN } from './format-texts';

export const FORMAT_RU: Translation<typeof FORMAT_EN> = {
  running: 'Форматирование…',
  cancel: 'Отмена',
  unchanged: 'Изменять нечего: текст уже отформатирован таким образом.',
  nothing: 'Здесь нечего форматировать.',
  stale: 'Текст изменился во время форматирования и остался без изменений.',
  busy: 'Форматирование всё ещё выполняется.',
  cancelled: 'Форматирование остановлено; текст не изменился.',
};
