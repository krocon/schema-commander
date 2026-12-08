import type { Translation } from '../../core/i18n/i18n';
import type { RESULTS_EN } from './results-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const RESULTS_PL: Translation<typeof RESULTS_EN> = {
  loadingRows: 'Wczytywanie wierszy…',
  formats: {
    tsv: 'TSV (dla arkuszy kalkulacyjnych)',
    csv: 'CSV',
    json: 'JSON',
    markdown: 'Tabela Markdown',
    html: 'Tabela HTML',
    insert: 'Instrukcje INSERT',
    inlist: 'IN (…) – lista z pierwszej kolumny',
    where: 'Warunek WHERE',
    values: 'Wartości z pierwszej kolumny',
  },
  bigCopyQuestion: (rows, cells) =>
    `Skopiować ${rows} ${pl(digits(rows), 'wiersz', 'wiersze', 'wierszy')} (${cells} ${pl(digits(cells), 'komórkę', 'komórki', 'komórek')}) do schowka? Może to chwilę potrwać i zająć dużo pamięci.`,
  copied: (n, rows, format) =>
    `Skopiowano ${rows} ${pl(n, 'wiersz', 'wiersze', 'wierszy')} (${format})`,
  tablePlaceholder: 'nazwa_tabeli',
  bigCopyTitle: 'Dużo danych do skopiowania',
  copy: 'Kopiuj',
  copying: 'Kopiowanie…',
  copyCancelled: 'Kopiowanie anulowane.',
  tooLarge: 'Za dużo danych do schowka (ponad 256 MB tekstu). Zaznacz mniej.',
  notCopied: (reason) => `Nie skopiowano: ${reason}`,
  copiedText: 'Skopiowano.',
};
