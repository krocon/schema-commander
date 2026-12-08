import type { Translation } from '../../core/i18n/i18n';
import type { PLAN_EN } from './plan-texts';

export const PLAN_FR: Translation<typeof PLAN_EN> = {
  locale: 'fr',
  title: "Plan d'exécution",
  estimated: "estimé – rien n'a été exécuté",
  analyzed: "avec exécution – l'instruction a été exécutée puis annulée",
  loading: 'Interrogation de la base de données…',
  failed: (why) => `Aucun plan : ${why}`,
  noStatement: "Il n'y a aucune instruction à l'emplacement du curseur.",
  unknown:
    "Ce plan a un format que l'application ne reconnaît pas. Il est affiché tel que la base de données l'a renvoyé.",
  cut: "Le plan comporte plus d'opérations que celles affichées.",
  operation: 'Opération',
  object: 'Objet',
  estRows: 'Lignes est.',
  actRows: 'Lignes',
  factor: 'Écart',
  self: 'Temps propre',
  total: 'Temps total',
  cost: 'Coût',
  buffers: 'Pages',
  loops: 'Boucles',
  expand: (op) => `Afficher ce qui se trouve sous ${op}`,
  collapse: (op) => `Masquer ce qui se trouve sous ${op}`,
  details: 'Détails',
  noNode: 'Sélectionnez une opération pour voir ce que la base de données en dit.',
  hintsHeading: 'À examiner',
  hintNote:
    'Des pistes, pas des verdicts : des règles empiriques qui ne connaissent pas vos données.',
  hints: {
    scanFilter:
      'Toute une table est lue et la plupart de ses lignes sont écartées : un index sur la condition peut aider.',
    sortOnDisk: "Un tri n'a pas tenu en mémoire et a débordé sur le disque.",
    misestimate:
      "Le nombre de lignes obtenues diffère de l'estimation d'un facteur dix ou plus : les statistiques sont peut-être obsolètes.",
    manyLoops: "Cette opération s'est exécutée mille fois ou plus (côté interne d'une boucle).",
  },
  raw: 'Plan tel que renvoyé par la base de données',
  showRaw: 'Afficher le plan brut',
  hideRaw: 'Masquer le plan brut',
  runAnalyze: 'Plan avec exécution…',
  runEstimate: 'Estimer à nouveau',
  copy: 'Copier en texte',
  copied: 'Copié.',
  save: 'Enregistrer le plan brut…',
  saved: (file) => `Enregistré sous ${file}.`,
  saveFailed: "Impossible d'écrire le fichier.",
  close: 'Fermer',
  analyzeTitle: "Exécuter l'instruction pour obtenir son plan ?",
  analyzeQuestion:
    "Pour mesurer, la base de données exécute l'instruction. L'application l'annule ensuite – mais elle s'exécute réellement, avec ses verrous, ses déclencheurs et ses effets hors de la base de données.",
  analyzeYes: 'Exécuter et annuler',
};
