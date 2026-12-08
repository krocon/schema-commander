import type { Translation } from '../../core/i18n/i18n';
import type { PARAM_EN } from './param-texts';

export const PARAM_FR: Translation<typeof PARAM_EN> = {
  title: 'Paramètres',
  intro:
    "Les valeurs sont envoyées à la base de données séparément de l'instruction ; elles ne font jamais partie de son texte.",
  value: (name) => `Valeur de ${name}`,
  type: (name) => `Type de ${name}`,
  listHint: 'Une entrée par ligne, ou séparées par des virgules.',
  run: 'Exécuter',
  types: {
    auto: 'Automatique',
    text: 'Texte',
    number: 'Nombre',
    date: 'Date',
    bool: 'Oui / non',
    list: 'Liste',
    null: 'NULL',
  },
  reads: {
    text: 'texte',
    int: 'nombre entier',
    decimal: 'nombre',
    bool: 'oui / non',
    date: 'date',
    datetime: 'date et heure',
    null: 'NULL',
    list: (n) => `${n} ${n === 0 || n === 1 ? 'entrée' : 'entrées'}`,
  },
  problems: {
    missing: (name) => `${name} n'a pas de valeur.`,
    number: (name) => `${name} n'est pas un nombre (comme 42 ou 3.14).`,
    date: (name) =>
      `${name} n'est pas une date (comme 2026-11-11 ou 11.11.2026, avec heure 12:30).`,
    bool: (name) => `${name} n'est ni oui ni non (true, false, 1, 0).`,
  },
  forms: 'Ce qui compte comme paramètre sur cette connexion',
  formsReset: 'Valeurs par défaut',
  none: "Avec ces formes, l'instruction n'a aucun paramètre. « Exécuter » la lance telle qu'elle est écrite.",
  noValues: "Il n'y a pas encore de valeurs pour exécuter à nouveau.",
  notBound: (name) => `Non exécuté : ${name} n'a pas de valeur utilisable.`,
  with: (values) => `avec ${values}`,
};
