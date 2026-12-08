import type { Translation } from '../../core/i18n/i18n';
import type { EDIT_EN } from './edit-texts';

export const EDIT_FR: Translation<typeof EDIT_EN> = {
  reasons: {
    noTable:
      'Les cellules peuvent être modifiées dans une table ouverte depuis l’arborescence du schéma (« Ouvrir les données »).',
    noSchema: 'Le schéma de la table est inconnu : impossible de la modifier ici.',
    noKey:
      'La table n’a pas de clé primaire : ses lignes ne peuvent pas être distinguées, elle est donc en lecture seule.',
    keyMissing: 'La clé primaire ne figure pas parmi les colonnes affichées : lecture seule.',
    readonly: 'Cette connexion est en lecture seule.',
    unknown: 'Les colonnes de la table sont encore en cours de lecture.',
    local:
      'Réinitialisez d’abord le tri et le filtre locaux : les lignes sont modifiées à leur emplacement dans la table.',
    running: 'Les lignes sont encore en cours de lecture.',
    unsupported:
      'Les lignes de cette base de données ne peuvent pas être modifiées ici : elle n’a ni transactions ni clés uniques permettant de distinguer les lignes.',
  },
  noCell: 'Choisissez d’abord une cellule.',
  noRowKey: 'La clé de cette ligne est NULL : elle ne peut pas être modifiée.',
  tooBig: 'Cette valeur est trop volumineuse pour être modifiée ici.',
  binary: 'Les données binaires ne peuvent pas être modifiées ici.',
  bar: 'Modifier la cellule',
  where: (row, column) => `Ligne ${row} · ${column}`,
  value: 'Nouvelle valeur',
  setNull: 'NULL',
  setNullHint: 'Définir la cellule sur NULL',
  setDefault: 'Par défaut',
  setDefaultHint: 'Définir la cellule sur la valeur par défaut de sa colonne',
  take: 'OK',
  cancel: 'Annuler',
  problems: {
    notNull: 'La colonne n’accepte pas NULL.',
    number: 'Ce n’est pas un nombre.',
    integer: 'Ce n’est pas un nombre entier.',
    bool: 'true ou false.',
    json: 'JSON non valide.',
    tooLong: (max) =>
      `Plus long que la limite de ${max} ${max === 0 || max === 1 ? 'caractère' : 'caractères'} de la colonne.`,
    date: 'Une date s’écrit 2026-11-11.',
  },
  pending: (cells, rows, inserts, deletes) =>
    `${[
      cells > 0
        ? `${cells === 1 ? '1 modification' : `${cells} modifications`} dans ${rows === 1 ? '1 ligne' : `${rows} lignes`}`
        : '',
      inserts > 0 ? (inserts === 1 ? '1 nouvelle ligne' : `${inserts} nouvelles lignes`) : '',
      deletes > 0 ? (deletes === 1 ? '1 ligne à supprimer' : `${deletes} lignes à supprimer`) : '',
    ]
      .filter(Boolean)
      .join(', ')} – pas encore écrit`,
  preview: 'Aperçu',
  write: 'Écrire',
  discard: 'Abandonner',
  undo: 'Annuler',
  redo: 'Rétablir',
  nothing: 'Aucune modification à écrire.',
  tooMany: (max) =>
    `Plus de ${max} ${max === 0 || max === 1 ? 'ligne modifiée' : 'lignes modifiées'} : écrivez-les en plusieurs fois.`,
  written: (rows) =>
    rows === 0 || rows === 1 ? `${rows} ligne écrite.` : `${rows} lignes écrites.`,
  conflict: (what) =>
    `${what} a été modifié entre-temps par quelqu’un d’autre (ou a disparu). Rien n’a été écrit.`,
  conflictSome:
    'Une ligne a été modifiée entre-temps par quelqu’un d’autre (ou a disparu). Rien n’a été écrit.',
  failed: (what, why) => `${what} : ${why} Rien n’a été écrit.`,
  notWritten: (why) => `Rien n’a été écrit : ${why}`,
  txOpen:
    'Une transaction est ouverte dans cet onglet : validez-la (commit) ou annulez-la (rollback) d’abord.',
  unknownOutcome:
    'La connexion a été perdue lors de la validation : on ignore si les lignes ont été écrites. Relisez la table pour vérifier.',
  stale:
    'Ces modifications ont été faites dans une autre table, connexion ou un autre résultat que celui affiché maintenant. Elles ne peuvent qu’être abandonnées.',
  staleCell: 'Les lignes ont été relues depuis l’ouverture de cette cellule : rouvrez-la.',
  busy: 'Les modifications sont en cours d’écriture.',
  blocksSwitch:
    'Des modifications ne sont pas encore écrites : écrivez-les ou abandonnez-les avant de changer la connexion de l’onglet.',
  previewTitle: (rows) =>
    rows === 0 || rows === 1
      ? `${rows} instruction sera écrite`
      : `${rows} instructions seront écrites`,
  previewNote:
    'Affiché avec les valeurs en clair ; elles sont envoyées liées. Le tout dans une seule transaction : tout ou rien.',
  locked: 'Une ligne modifiée entre-temps par quelqu’un d’autre n’est pas écrasée.',
  unlocked:
    'Les lignes sont retrouvées uniquement par leur clé : une modification faite par quelqu’un d’autre sera écrasée.',
  close: 'Fermer',
  discardTitle: 'Abandonner les modifications ?',
  discardMessage: (cells) =>
    cells === 1
      ? 'Une cellule modifiée n’est pas écrite. Elle sera perdue si vous continuez.'
      : `${cells} cellules modifiées ne sont pas écrites. Elles seront perdues si vous continuez.`,
  discardYes: 'Abandonner',
  rowN: (n) => `Ligne ${n}`,
  newRowsSpan: (from, to) => `Nouvelles lignes ${from}–${to} (l’une d’elles)`,
  notOneRow: (what) =>
    `${what} n’a pas affecté exactement une ligne : elle a été modifiée ou a disparu, ou un déclencheur ou une règle a rejeté l’instruction. Rien n’a été écrit.`,
  deleteTitle: 'Supprimer les lignes ?',
  deleteQuestion: (n, table) =>
    n === 0 || n === 1
      ? `${n} ligne de ${table} sera supprimée.`
      : `${n} lignes de ${table} seront supprimées.`,
  deleteYes: 'Supprimer et écrire',
  newRowN: (n) => `Nouvelle ligne ${n}`,
  rowDeleted: 'Cette ligne est marquée pour suppression : retirez le marquage pour la modifier.',
  tooManyRows: (max) =>
    `Plus de ${max} ${max === 0 || max === 1 ? 'ligne marquée' : 'lignes marquées'}.`,
  duplicated: (n) =>
    n === 0 || n === 1
      ? `${n} ligne dupliquée en nouvelle ligne.`
      : `${n} lignes dupliquées en nouvelles lignes.`,
  nothingToPaste: 'Il n’y a aucun texte dans le presse-papiers.',
  nothingToFill:
    'Sélectionnez des cellules sur au moins deux lignes : la valeur de la cellule supérieure remplit celles en dessous.',
  pasteTitle: 'Coller le bloc ?',
  pasteQuestion: (rows, columns, over, added) =>
    `${rows} ${rows === 0 || rows === 1 ? 'ligne' : 'lignes'} de ${columns} ${columns === 0 || columns === 1 ? 'cellule' : 'cellules'} : ${over} ${over === 0 || over === 1 ? 'ligne existante sera écrasée' : 'lignes existantes seront écrasées'}, ${added} ${added === 0 || added === 1 ? 'nouvelle ligne sera ajoutée' : 'nouvelles lignes seront ajoutées'}. Rien n’est encore écrit.`,
  pasteYes: 'Coller',
  pasted: (cells, added, invalid, skipped, cut) =>
    [
      `${cells} ${cells === 0 || cells === 1 ? 'cellule collée' : 'cellules collées'}`,
      added > 0 ? `${added} ${added === 1 ? 'nouvelle ligne' : 'nouvelles lignes'}` : '',
      invalid > 0
        ? `${invalid} ${invalid === 1 ? 'cellule contient une valeur refusée par sa colonne (marquée)' : 'cellules contiennent une valeur refusée par leur colonne (marquées)'}`
        : '',
      skipped > 0
        ? `${skipped} ${skipped === 1 ? 'ligne sans clé ignorée' : 'lignes sans clé ignorées'}`
        : '',
      cut ? 'le bloc dépassait ce qui peut être collé en une fois' : '',
    ]
      .filter(Boolean)
      .join(' ; ') + '.',
  invalidCells: (n) =>
    n === 1
      ? 'Une cellule contient une valeur que sa colonne n’accepte pas (marquée). Corrigez-la d’abord.'
      : `${n} cellules contiennent une valeur que leur colonne n’accepte pas (marquées). Corrigez-les d’abord.`,
  writtenAll: (deleted, changed, inserted, keys) =>
    [
      deleted > 0 ? `${deleted} ${deleted === 1 ? 'supprimée' : 'supprimées'}` : '',
      changed > 0 ? `${changed} ${changed === 1 ? 'modifiée' : 'modifiées'}` : '',
      inserted > 0 ? `${inserted} ${inserted === 1 ? 'insérée' : 'insérées'}` : '',
    ]
      .filter(Boolean)
      .join(', ') +
    ' – écrit.' +
    (keys.length > 0 ? ` Nouvelles clés : ${keys.join(', ')}.` : ''),
  previewCounts: (deleted, changed, inserted) =>
    `Lignes à supprimer : ${deleted} · à modifier : ${changed} · à insérer : ${inserted}. Dans cet ordre.`,
  addRow: 'Nouvelle ligne',
  marked: { null: 'NULL', default: 'DEFAULT' },
};
