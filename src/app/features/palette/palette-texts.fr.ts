import type { Translation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from './palette-texts';

export const PALETTE_FR: Translation<typeof PALETTE_EN> = {
  title: 'Palette de commandes',
  search: 'Rechercher une commande',
  placeholder: 'Rechercher une commande…',
  commands: 'Commandes',
  none: 'Aucune commande ne correspond.',
  count: (n) => `${n} ${n === 0 || n === 1 ? 'commande' : 'commandes'}`,
  gotoTitle: 'Aller à tout',
  gotoSearch: 'Rechercher tables, vues, routines, onglets et connexions',
  gotoPlaceholder:
    'Aller à… (t: tables, c: colonnes, f: routines, q: requêtes enregistrées, @ connexions, > commandes)',
  gotoList: 'Résultats',
  gotoNone: 'Rien ne correspond.',
  gotoReading: 'Lecture des noms de la base de données…',
  gotoNoSaved: 'Aucune requête enregistrée ne correspond.',
  gotoSavedKeys:
    'Entrée : ouvrir · Alt+Entrée : insérer le texte · Ctrl/⌘+Entrée : ouvrir et exécuter',
  gotoCount: (n) => `${n} ${n === 0 || n === 1 ? 'résultat' : 'résultats'}`,
  gotoCountOf: (shown, all) =>
    `${shown} sur ${all} ${all === 0 || all === 1 ? 'résultat' : 'résultats'} – saisissez davantage pour affiner`,
  gotoKeys:
    "Entrée : ouvrir · Maj+Entrée : détails · Alt+Entrée : insérer le nom · Ctrl/⌘+Entrée : SELECT · Ctrl/⌘+Maj+Entrée : afficher dans l'arborescence",
  kinds: {
    table: 'Table',
    view: 'Vue',
    matview: 'Vue matérialisée',
    routine: 'Routine',
    sequence: 'Séquence',
    column: 'Colonne',
    tab: 'Onglet ouvert',
    connection: 'Connexion',
    saved: 'Requête enregistrée',
  },
  icons: {
    table: 'T',
    view: 'V',
    matview: 'M',
    routine: 'ƒ',
    sequence: '#',
    column: 'c',
    tab: '▭',
    connection: '@',
    saved: 'Q',
  },
};
