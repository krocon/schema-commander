import type { Translation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from './update-texts';

export const UPDATE_PL: Translation<typeof UPDATE_EN> = {
  title: 'Sprawdź aktualizacje',
  checking: 'Sprawdzanie najnowszego wydania w GitHubie…',
  upToDate: (version) => `Schema Commander ${version} to najnowsza wersja.`,
  newer: (latest, current) => `Dostępna jest wersja ${latest}. Zainstalowana to ${current}.`,
  published: (day) => `Opublikowano ${day}`,
  notesLabel: 'Informacje o wydaniu',
  notesCut: 'Opis jest dłuższy; reszta znajduje się na stronie wydania.',
  failed: 'Nie udało się sprawdzić aktualizacji.',
  noRelease: 'Nie opublikowano jeszcze żadnego wydania.',
  privacy:
    'Sprawdzanie pyta GitHuba o najnowsze wydanie. Nie są wysyłane żadne dane o Tobie ani tym komputerze, nic nie jest pobierane ani instalowane.',
  openPage: 'Otwórz stronę pobierania',
  openFailed: 'Nie udało się otworzyć strony.',
  skip: 'Pomiń tę wersję',
  again: 'Sprawdź ponownie',
  close: 'Zamknij',
  available: (version) => `Dostępna wersja ${version}`,
  availableHint: 'Ukazała się nowsza wersja Schema Commander',
};
