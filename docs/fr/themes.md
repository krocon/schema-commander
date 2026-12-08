# Couleurs et thèmes

> [English](../themes.md) · [Deutsch](../de/themes.md) · **[Français](themes.md)** · [Español](../es/themes.md) · [Polski](../pl/themes.md) · [Русский](../ru/themes.md)

Schema Commander inclut **17 thèmes de couleurs intégrés** — les bases **dark** et **light** plus 15 thèmes inspirés
d'éditeurs connus — ainsi qu'un nombre illimité de thèmes **personnalisés**. On les sélectionne dans une galerie avec
aperçus (« ◐ » dans la barre d'outils) et on édite ses propres thèmes dans l'éditeur de thèmes. La mécanique et les
thèmes viennent de `log-commander` (Prompt 020), lui-même dérivé de `files-and-folders-tauri`. Origines et licences des
inspirations : `files-and-folders-tauri/docs/themes.md` (uniquement des valeurs de couleur, aucun fichier original).

## Structure

- **`src/styles.css` fait foi pour dark et light** (blocs `/* @theme dark */`, `/* @theme light */`). `dark` est la
  valeur par défaut sur `:root`, `light` la surcharge via `data-theme='light'`. Chaque jeton de couleur figure dans les
  deux blocs en hexadécimal à six chiffres.
- **Tous les autres thèmes** sont des fichiers JSON dans `src/app/core/theme/themes/<id>.json`
  (`{ id, name, dark, tokens }`).
- `themes/dark.json` et `themes/light.json` ne sont pas édités à la main : `pnpm contrast --write-base` les génère
  depuis `styles.css`, et `pnpm contrast` échoue en cas d'écart.
- **Catalogue** `core/theme/tokens.ts` : chaque jeton avec groupe, nom et nature. Seuls les jetons du catalogue portant
  une valeur valide atteignent `<html>`.
- **Contraste** : `core/theme/contrast-pairs.json` (texte 4.5:1, graphiques 3:1). `pnpm contrast` contrôle tous les
  thèmes, tout comme le test `builtin-themes.spec.ts`.

## Jetons

| Groupe | Jetons |
|---|---|
| Surfaces | `--bg-app`, `--bg-panel`, `--bg-raised`, `--bg-hover`, `--bg-gutter`, `--border` |
| Texte | `--text`, `--text-dim` |
| Accent et statut | `--accent`, `--accent-text`, `--danger`, `--ok`, `--warn-fg/-bg`, `--error-fg/-bg/-edge`, `--badge-danger-fg/-bg` |
| Sélection et correspondances | `--row-selected`, `--hit-bg`, `--hit-text`, `--hit-current-bg`, `--hit-current-text` |
| SQL | `--sql-keyword`, `--sql-string`, `--sql-number`, `--sql-comment`, `--sql-ident`, `--sql-function` |
| Résultats | `--cell-null` |
| Séparateurs | `--splitter-bg`, `--splitter-grip`, `--splitter-hover-bg` |
| Connexions | `--conn-1` … `--conn-8` (pastille de couleur d'une connexion ; la classe `conn-N` définit `--conn`) |
| Graphiques | `--chart-1` … `--chart-8`, `--chart-grid` |
| Typographie | `--font-ui`, `--font-mono` |

Les jetons ont été renommés depuis `log-commander` (les couleurs de niveau, règle et timeline ont été retirées) ; les
valeurs des thèmes restent identiques.

## Sélection et application

Le paramètre `themeSelection` = `{ mode: 'system' | 'fixed', theme, light, dark }`. « Suivre le système » associe un
thème clair et un thème sombre configurables. `ThemeService` applique `data-theme`, `color-scheme` et les jetons
surchargés en inline sur `<html>`, et met à jour le fond et l'apparence du cadre de fenêtre via la commande
`set_window_chrome`. La fenêtre démarre masquée puis s'affiche dès le premier thème appliqué (sans flash blanc), au
plus tard après 1 s.

## Thèmes personnalisés (Prompt 001)

- **Création** : dans la galerie, « Nouveau d'après la sélection … » (copie d'un thème quelconque) ou « Importer … ».
  Les thèmes intégrés ne sont pas modifiables.
- **Éditeur de thèmes** (`features/themes/theme-editor.ts`, panneau latéral droit) : nom, luminosité, chaque jeton avec
  sélecteur de couleur et champ texte (`#hex`, `rgb()`, `hsl()`, `var(--token)` ; noms de polices pour la typographie),
  et ↺ pour réinitialiser sur la base. Chaque modification s'affiche immédiatement ; « Annuler » restaure l'état
  antérieur.
- **Contraste** : pour chaque jeton, la paire la plus faible dans `contrast-pairs.json`, signalée par « ⚠ » sous le
  seuil ; en bas, le nombre de paires sous WCAG AA. C'est un avertissement — l'enregistrement reste possible.
- **Enregistrement** : seules les différences par rapport à `dark` ou `light` sont enregistrées dans **`themes.json`**
  dans le dossier de configuration de l'application (Rust `src-tauri/src/themes.rs`, commandes `load_themes`,
  `save_themes`). Limites : 50 thèmes, 300 jetons, 256 Kio ; les identifiants commencent par `user-` et ne peuvent
  jamais masquer un thème intégré. Un fichier corrompu est mis de côté sous `themes.json.broken` et l'application
  démarre avec les thèmes intégrés.
- **Export / Import** : un fichier par thème (`{ id, name, dark, tokens }`, `*.theme.json`), chemin uniquement issu du
  dialogue natif. À l'import, seuls survivent les jetons du catalogue à valeur valide ; l'éditeur indique ce qui a été
  écarté. Si `dark` manque, la luminosité de `--bg-app` décide.
- **Double contrôle** : Rust vérifie forme, limites et innocuité (pas de `url(`, pas de `; { } < > \ @`), et le
  frontend vérifie en plus contre le catalogue (`sanitizeTokens`, `tokenValueOk`). Seul ce qui passe les deux atteint
  `<html>`.
- **Démarrage** : les paramètres et thèmes personnalisés sont chargés avant l'affichage de la fenêtre.

## Grille et éditeur

- **GuiExpert Table** : `src/styles/ge-table-theme.css` associe les variables `--ge-table-*` à nos jetons.
- **editlicious** tourne avec `scheme="none"` et tire **chaque** couleur de nos jetons :
  `features/editor/editor-colors.ts` (`EDITOR_COLORS`) est posé en style inline sur l'élément (les variables de
  l'éditeur n'agissent que là) et se résout sur les jetons de `<html>`. L'éditeur suit ainsi immédiatement tout thème
  intégré ou personnalisé. Sélection et résultats de recherche sont mélangés en transparence car l'éditeur ne change pas
  la couleur du texte par-dessus. `color-scheme` sur l'élément suit la luminosité du thème. Un test vérifie que la
  gauche n'utilise que des variables documentées du paquet et la droite uniquement des jetons du catalogue.
- Hauteurs de lignes de la table : `HEADER_ROW_HEIGHT`/`BODY_ROW_HEIGHT` dans `features/results/result-model.ts` ; la
  hauteur de ligne du texte dans `ge-table-theme.css` doit correspondre.

## Encore ouvert

Raccourci et entrée de menu pour la galerie (Prompts 002, 018), traduction des textes (017), import de thèmes d'autres
outils (VS Code, files-and-folders).
