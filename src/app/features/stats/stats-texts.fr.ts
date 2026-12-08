import type { Translation } from '../../core/i18n/i18n';
import type { STATS_EN } from './stats-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const STATS_FR: Translation<typeof STATS_EN> = {
  labels: {
    cells: 'Nombre',
    nonNull: 'Non NULL',
    distinct: 'Distincts',
    sum: 'Somme',
    mean: 'Moyenne',
    min: 'Min',
    max: 'Max',
    first: 'Premier',
    last: 'Dernier',
    span: 'Étendue',
    shortest: 'Plus court',
    longest: 'Plus long',
  },
  working: '…',
  region: 'Statistiques de la sélection',
  copyHint: (label) => `Copier : ${label}`,
  copied: (label) => `${label} copié.`,
  ignored: (n) =>
    n <= 1 ? `${n} cellule n’est pas un nombre` : `${n} cellules ne sont pas des nombres`,
  moreThan: (n) => `plus de ${n}`,
  days: (n) => `${n} ${digits(n) <= 1 ? 'jour' : 'jours'}`,
  chars: (n) => `${n} ${digits(n) <= 1 ? 'caractère' : 'caractères'}`,
  noSum: 'La sélection n’a pas de somme : aucun nombre trouvé.',
  noCell: 'Choisissez d’abord une cellule : sa colonne est résumée.',
  summaryTitle: (column) => `Colonne ${column}`,
  summaryWorking: 'Lecture de la colonne…',
  summaryFailed: (why) => `Impossible de résumer la colonne : ${why}`,
  figure: 'Indicateur',
  value: 'Valeur',
  inStatus: 'Barre d’état',
  inStatusHint: (label) => `Afficher « ${label} » dans la barre d’état`,
  copy: 'Copier',
  top: 'Valeurs les plus fréquentes',
  topPartial:
    'La colonne comporte énormément de valeurs différentes : la liste peut en omettre certaines.',
  times: 'Nombre',
  share: 'Part',
  nullValue: 'NULL',
  emptyText: '(vide)',
  close: 'Fermer',
};
