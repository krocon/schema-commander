import type { Translation } from '../../core/i18n/i18n';
import type { EDIT_EN } from './edit-texts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

export const EDIT_PL: Translation<typeof EDIT_EN> = {
  reasons: {
    noTable: 'Komórki można edytować w tabeli otwartej z drzewa schematu („Otwórz dane”).',
    noSchema: 'Schemat tabeli jest nieznany: nie można jej tutaj edytować.',
    noKey:
      'Tabela nie ma klucza głównego: nie da się rozróżnić jej wierszy, więc jest tylko do odczytu.',
    keyMissing: 'Klucza głównego nie ma wśród wyświetlonych kolumn: tylko do odczytu.',
    readonly: 'To połączenie działa tylko w trybie odczytu.',
    unknown: 'Kolumny tabeli są nadal odczytywane.',
    local:
      'Najpierw zresetuj lokalne sortowanie i filtr: wiersze są edytowane w oryginalnym układzie tabeli.',
    running: 'Wiersze są nadal odczytywane.',
    unsupported:
      'Wierszy tej bazy danych nie można tutaj edytować: nie obsługuje transakcji ani unikalnych kluczy do rozróżniania wierszy.',
  },
  noCell: 'Najpierw wybierz komórkę.',
  noRowKey: 'Klucz tego wiersza ma wartość NULL: nie można go edytować.',
  tooBig: 'Ta wartość jest zbyt duża, aby edytować ją tutaj.',
  binary: 'Danych binarnych nie można tutaj edytować.',
  bar: 'Edytuj komórkę',
  where: (row, column) => `Wiersz ${row} · ${column}`,
  value: 'Nowa wartość',
  setNull: 'NULL',
  setNullHint: 'Ustaw komórkę na NULL',
  setDefault: 'Domyślna',
  setDefaultHint: 'Ustaw komórkę na wartość domyślną jej kolumny',
  take: 'OK',
  cancel: 'Anuluj',
  problems: {
    notNull: 'Kolumna nie przyjmuje wartości NULL.',
    number: 'To nie jest liczba.',
    integer: 'To nie jest liczba całkowita.',
    bool: 'true lub false.',
    json: 'Nieprawidłowy JSON.',
    tooLong: (max) =>
      `Przekracza limit ${max} ${pl(max, 'znaku', 'znaków', 'znaków')} dopuszczany przez kolumnę.`,
    date: 'Datę zapisuje się w formacie 2026-11-11.',
  },
  pending: (cells, rows, inserts, deletes) =>
    `${[
      cells > 0
        ? `${cells} ${pl(cells, 'zmiana', 'zmiany', 'zmian')} w ${rows} ${pl(rows, 'wierszu', 'wierszach', 'wierszach')}`
        : '',
      inserts > 0
        ? `${inserts} ${pl(inserts, 'nowy wiersz', 'nowe wiersze', 'nowych wierszy')}`
        : '',
      deletes > 0
        ? `${deletes} ${pl(deletes, 'wiersz do usunięcia', 'wiersze do usunięcia', 'wierszy do usunięcia')}`
        : '',
    ]
      .filter(Boolean)
      .join(', ')} – nie zapisano`,
  preview: 'Podgląd',
  write: 'Zapisz',
  discard: 'Odrzuć',
  undo: 'Cofnij',
  redo: 'Ponów',
  nothing: 'Brak zmian do zapisania.',
  tooMany: (max) =>
    `Ponad ${max} ${pl(max, 'zmieniony wiersz', 'zmienione wiersze', 'zmienionych wierszy')}: zapisz je partiami.`,
  written: (rows) => `Zapisano ${rows} ${pl(rows, 'wiersz', 'wiersze', 'wierszy')}.`,
  conflict: (what) =>
    `${what} został w międzyczasie zmieniony przez kogoś innego (lub zniknął). Nic nie zapisano.`,
  conflictSome:
    'Wiersz został w międzyczasie zmieniony przez kogoś innego (lub zniknął). Nic nie zapisano.',
  failed: (what, why) => `${what}: ${why} Nic nie zapisano.`,
  notWritten: (why) => `Nic nie zapisano: ${why}`,
  txOpen:
    'W tej karcie otwarta jest transakcja: najpierw ją zatwierdź (commit) lub wycofaj (rollback).',
  unknownOutcome:
    'Połączenie zostało utracone podczas zatwierdzania: nie wiadomo, czy wiersze zostały zapisane. Wczytaj tabelę ponownie i sprawdź.',
  stale:
    'Te zmiany wprowadzono w innej tabeli, połączeniu lub wyniku niż obecnie widoczny w karcie. Można je tylko odrzucić.',
  staleCell: 'Wiersze zostały wczytane ponownie od otwarcia tej komórki: otwórz ją jeszcze raz.',
  busy: 'Trwa zapisywanie zmian.',
  blocksSwitch:
    'Zmiany nie zostały jeszcze zapisane: zapisz je lub odrzuć przed zmianą połączenia w karcie.',
  previewTitle: (rows) =>
    `${rows} ${pl(rows, 'instrukcja zostanie wykonana', 'instrukcje zostaną wykonane', 'instrukcji zostanie wykonanych')}`,
  previewNote:
    'Wyświetlane z jawnymi wartościami; wysyłane jako parametry powiązane. Wszystko w jednej transakcji: wszystko albo nic.',
  locked: 'Wiersz zmieniony w międzyczasie przez kogoś innego nie zostanie nadpisany.',
  unlocked:
    'Wiersze są wyszukiwane wyłącznie po kluczu: zmiana wprowadzona przez kogoś innego zostanie nadpisana.',
  close: 'Zamknij',
  discardTitle: 'Odrzucić zmiany?',
  discardMessage: (cells) =>
    cells === 1
      ? 'Jedna zmieniona komórka nie została zapisana. Zostanie utracona, jeśli przejdziesz dalej.'
      : `${cells} ${pl(cells, 'zmieniona komórka nie została zapisana', 'zmienione komórki nie zostały zapisane', 'zmienionych komórek nie zostało zapisanych')}. Zostaną utracone, jeśli przejdziesz dalej.`,
  discardYes: 'Odrzuć',
  rowN: (n) => `Wiersz ${n}`,
  newRowsSpan: (from, to) => `Nowe wiersze ${from}–${to} (jeden z nich)`,
  notOneRow: (what) =>
    `${what} nie objął dokładnie jednego wiersza: został zmieniony lub usunięty, albo wyzwalacz lub reguła odrzuciły instrukcję. Nic nie zapisano.`,
  deleteTitle: 'Usunąć wiersze?',
  deleteQuestion: (n, table) =>
    `${n} ${pl(n, 'wiersz tabeli', 'wiersze tabeli', 'wierszy tabeli')} ${table} ${pl(n, 'zostanie usunięty', 'zostaną usunięte', 'zostanie usuniętych')}.`,
  deleteYes: 'Usuń i zapisz',
  newRowN: (n) => `Nowy wiersz ${n}`,
  rowDeleted: 'Ten wiersz jest oznaczony do usunięcia: usuń oznaczenie, aby móc go edytować.',
  tooManyRows: (max) => `Zaznaczono ponad ${max} ${pl(max, 'wiersz', 'wiersze', 'wierszy')}.`,
  duplicated: (n) =>
    `Zduplikowano ${n} ${pl(n, 'wiersz jako nowy wiersz', 'wiersze jako nowe wiersze', 'wierszy jako nowe wiersze')}.`,
  nothingToPaste: 'W schowku nie ma tekstu.',
  nothingToFill:
    'Zaznacz komórki w co najmniej dwóch wierszach: wartość z górnej komórki wypełni poniższe.',
  pasteTitle: 'Wkleić blok?',
  pasteQuestion: (rows, columns, over, added) =>
    `${rows} ${pl(rows, 'wiersz', 'wiersze', 'wierszy')} po ${columns} ${pl(columns, 'komórce', 'komórki', 'komórek')}: ${over} ${pl(over, 'istniejący wiersz zostanie nadpisany', 'istniejące wiersze zostaną nadpisane', 'istniejących wierszy zostanie nadpisanych')}, ${added} ${pl(added, 'nowy wiersz zostanie dodany', 'nowe wiersze zostaną dodane', 'nowych wierszy zostanie dodanych')}. Nic jeszcze nie zostanie zapisane.`,
  pasteYes: 'Wklej',
  pasted: (cells, added, invalid, skipped, cut) =>
    [
      `Wklejono ${cells} ${pl(cells, 'komórkę', 'komórki', 'komórek')}`,
      added > 0 ? `${added} ${pl(added, 'nowy wiersz', 'nowe wiersze', 'nowych wierszy')}` : '',
      invalid > 0
        ? `${invalid} ${pl(invalid, 'komórka zawiera wartość nieakceptowaną przez kolumnę (oznaczona)', 'komórki zawierają wartości nieakceptowane przez kolumnę (oznaczone)', 'komórek zawiera wartości nieakceptowane przez kolumnę (oznaczone)')}`
        : '',
      skipped > 0
        ? `pominięto ${skipped} ${pl(skipped, 'wiersz', 'wiersze', 'wierszy')} bez klucza`
        : '',
      cut ? 'blok był dłuższy niż limit jednorazowego wklejania' : '',
    ]
      .filter(Boolean)
      .join('; ') + '.',
  invalidCells: (n) =>
    n === 1
      ? 'Jedna komórka zawiera wartość nieakceptowaną przez swoją kolumnę (oznaczona). Najpierw ją popraw.'
      : `${n} ${pl(n, 'komórka zawiera', 'komórki zawierają', 'komórek zawiera')} wartość nieakceptowaną przez swoją kolumnę (oznaczone). Najpierw je popraw.`,
  writtenAll: (deleted, changed, inserted, keys) =>
    [
      deleted > 0 ? `usunięto: ${deleted}` : '',
      changed > 0 ? `zmieniono: ${changed}` : '',
      inserted > 0 ? `wstawiono: ${inserted}` : '',
    ]
      .filter(Boolean)
      .join(', ') +
    ' – zapisano.' +
    (keys.length > 0 ? ` Nowe klucze: ${keys.join(', ')}.` : ''),
  previewCounts: (deleted, changed, inserted) =>
    `Wiersze do usunięcia: ${deleted} · do zmiany: ${changed} · do wstawienia: ${inserted}. W tej kolejności.`,
  addRow: 'Nowy wiersz',
  marked: { null: 'NULL', default: 'DEFAULT' },
};
