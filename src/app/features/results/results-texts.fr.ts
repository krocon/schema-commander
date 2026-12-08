import type { Translation } from '../../core/i18n/i18n';
import type { RESULTS_EN } from './results-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const RESULTS_FR: Translation<typeof RESULTS_EN> = {
  loadingRows: 'Chargement des lignes…',
  formats: {
    tsv: 'TSV (pour tableurs)',
    csv: 'CSV',
    json: 'JSON',
    markdown: 'Tableau Markdown',
    html: 'Tableau HTML',
    insert: 'Instructions INSERT',
    inlist: 'IN (…) – liste de la première colonne',
    where: 'Condition WHERE',
    values: 'Valeurs de la première colonne',
  },
  bigCopyQuestion: (rows, cells) =>
    `Copier ${rows} ${digits(rows) <= 1 ? 'ligne' : 'lignes'} (${cells} ${digits(cells) <= 1 ? 'cellule' : 'cellules'}) dans le presse-papiers ? Cela peut prendre du temps et consommer beaucoup de mémoire.`,
  copied: (n, rows, format) => `${rows} ${n <= 1 ? 'ligne copiée' : 'lignes copiées'} (${format})`,
  tablePlaceholder: 'nom_table',
  bigCopyTitle: 'Copie volumineuse',
  copy: 'Copier',
  copying: 'Copie en cours…',
  copyCancelled: 'Copie annulée.',
  tooLarge: 'Trop volumineux pour le presse-papiers (plus de 256 Mo de texte). Sélectionnez moins.',
  notCopied: (reason) => `Non copié : ${reason}`,
  copiedText: 'Copié.',
};
