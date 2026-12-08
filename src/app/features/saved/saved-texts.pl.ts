import type { Translation } from '../../core/i18n/i18n';
import type { SAVED_EN } from './saved-texts';

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SAVED_PL: Translation<typeof SAVED_EN> = {
  search: 'Szukaj zapisanych zapytań',
  tree: 'Zapisane zapytania',
  empty: 'Brak zapisanych zapytań. Polecenie „Zapisz jako zapytanie…” zapisuje tutaj treść karty.',
  nothingFound: 'Żadne zapisane zapytanie nie pasuje.',
  reading: 'Odczytywanie…',
  truncated: 'W tym folderze znajduje się więcej plików, niż zostało wyświetlonych.',
  folderCount: (n) => `${n} ${pl(n, 'zapytanie', 'zapytania', 'zapytań')}`,
  open: 'Otwórz',
  openHint: 'Otwórz w nowej karcie (Enter)',
  insert: 'Wstaw',
  insertHint: 'Wstaw do edytora (Alt+Enter)',
  run: 'Uruchom',
  runHint: 'Otwórz w nowej karcie i uruchom (Ctrl/Cmd+Enter)',
  edit: 'Właściwości…',
  delete: 'Usuń',
  deleteTitle: 'Usuń zapisane zapytanie',
  deleteQuestion: (name) => `„${name}” trafi do kosza systemowego. Można je stamtąd przywrócić.`,
  folder: 'Folder zapisanych zapytań',
  chooseFolder: 'Wybierz folder…',
  defaultFolder: 'Użyj folderu domyślnego',
  folderGone: 'Folder zapisanych zapytań przestał istnieć; używany jest folder domyślny.',
  saved: (name) => `Zapisano „${name}”.`,
  nothingToSave: 'Brak tekstu do zapisania.',
  saveTitle: 'Zapisz jako zapytanie',
  editTitle: 'Właściwości zapisanego zapytania',
  name: 'Nazwa',
  folderField: 'Folder',
  folderHint:
    'Puste = folder główny; a/b = folder b w folderze a. Nowe foldery są tworzone automatycznie.',
  description: 'Opis',
  tags: 'Tagi',
  tagsHint: 'Oddzielone przecinkami.',
  bind: (connection) => `Powiązane z połączeniem „${connection}”`,
  bindNone: 'Powiązane z połączeniem',
  bindHint: 'Po otwarciu stąd zapytanie uruchamia się na tym połączeniu.',
  save: 'Zapisz',
  nameMissing: 'Zapisane zapytanie musi mieć nazwę.',
  folderInvalid: 'To nie jest poprawna nazwa folderu.',
  preview: 'Podgląd',
  boundTo: (connection) => `Połączenie: ${connection}`,
};
