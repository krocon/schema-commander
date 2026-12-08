import type { Translation } from '../../core/i18n/i18n';
import type { FORMAT_EN } from './format-texts';

export const FORMAT_PL: Translation<typeof FORMAT_EN> = {
  running: 'Formatowanie…',
  cancel: 'Anuluj',
  unchanged: 'Nic do zmiany: tekst ma już taki układ.',
  nothing: 'Nie ma tu nic do sformatowania.',
  stale: 'Tekst został zmieniony podczas formatowania; pozostawiono go bez zmian.',
  busy: 'Formatowanie nadal trwa.',
  cancelled: 'Formatowanie zostało przerwane; tekst pozostał bez zmian.',
};
