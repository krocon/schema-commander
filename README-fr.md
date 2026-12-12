<p align="center"><img src="public/icon.svg" width="112" alt=""></p>

<h1 align="center">Schema Commander</h1>

<p align="center"><b>Un client SQL rapide et piloté au clavier pour macOS, Windows et Linux.</b></p>

> [English](README.md) · [Deutsch](README-de.md) · **[Français](README-fr.md)** · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

---

Construit avec [Tauri 2](https://tauri.app), Angular 22 (sans Zone.js, Signals) et Rust. L'éditeur SQL est
[editlicious](https://krocon.de/products/editlicious/), les grilles reposent sur [GuiExpert Table](https://gui.expert).

> Statut : **développement initial**. Les connexions, un éditeur SQL, une grille de résultats et les thèmes de couleurs
> fonctionnent ; l'arborescence de schémas, les onglets, l'édition et le reste sont planifiés — voir
> [`docs/feature-analysis.md`](docs/feature-analysis.md) et [`prompts/README.md`](prompts/README.md).

## Ce qui fonctionne

- Connexions à PostgreSQL, MySQL/MariaDB, SQL Server, Oracle, ClickHouse, Trino/Presto, libSQL/Turso, Cloudflare D1,
  Firebird, BigQuery, Snowflake, Db2, DuckDB et fichiers SQLite : profils rangés en dossiers avec pastilles de couleur,
  mots de passe stockés uniquement dans le trousseau du système ; une base de démonstration en mémoire pour essayer
  immédiatement.
  Les serveurs qui parlent le protocole PostgreSQL fonctionnent comme des connexions PostgreSQL — testés avec
  CockroachDB, TimescaleDB et YugabyteDB : l'application identifie qui répond et s'adapte (annulation, état de
  transaction, catalogue).
  Oracle fonctionne sans client Oracle (pilote pur Rust) : connexion via hôte, port et nom de service ; exécuter,
  parcourir, filtrer, éditer et rechercher. Les plans d'exécution, le moniteur serveur, les droits et l'édition de
  structure ne sont pas encore disponibles pour Oracle, et interrompre une requête ferme sa session.
  DuckDB est intégré : ouvrez un fichier `.duckdb`, ou `:memory:` pour interroger directement des fichiers Parquet, CSV
  et JSON sur place (`SELECT * FROM 'sales.parquet'`) ; rien n'est téléchargé, aucune extension n'est chargée
  automatiquement.
  ClickHouse est pensé pour la lecture et l'analyse : exécuter, parcourir, filtrer, rechercher, annuler — via son
  interface HTTP. L'édition de lignes dans la grille, l'import de fichiers et la copie de tables ne sont pas proposés
  (il ne dispose ni de transactions ni de clés uniques).
  Il en va de même pour Trino (et Presto, qui parle le même protocole) : une connexion par catalogue via HTTP ; exécuter,
  parcourir, filtrer, rechercher, annuler, en session lecture seule. Son catalogue ne déclare pas de clés, les lignes ne
  sont donc pas éditées dans la grille ; un mot de passe n'est transmis que sur TLS.
  libSQL (un serveur `sqld` ou une base Turso) correspond à SQLite sur le réseau : tout ce que l'application fait avec
  un fichier SQLite, sauf la copie de fichier en sauvegarde. Collez l'adresse `libsql://…?authToken=…`, ou laissez
  l'utilisateur vide et saisissez le jeton comme mot de passe. Une transaction ouverte reste active pendant que vous
  réfléchissez ; une requête ne peut pas être annulée sur le serveur.
  Cloudflare D1 est accessible via l'API Cloudflare (ID de compte, ID de base, jeton API) : exécuter, parcourir, filtrer
  et rechercher avec le dialecte SQLite. Cette API ne gère pas de transactions, les lignes ne sont donc pas éditées dans
  la grille. Écrit d'après la documentation Cloudflare et pas encore exécuté contre un vrai compte.
  Firebird (5 ; pilote pur Rust, sans bibliothèque cliente) : connexion via hôte et chemin ou alias de la base ; exécuter,
  annuler, parcourir, filtrer, éditer des lignes, rechercher, transactions. Les plans d'exécution, le moniteur serveur,
  les droits, l'édition de structure et le DDL d'une table ne sont pas encore disponibles pour Firebird.
  BigQuery est accessible via l'API Google avec le fichier clé d'un compte de service : exécuter, annuler, parcourir,
  filtrer et rechercher ; pas d'édition de lignes. Attention aux coûts : une vue de table lit toute la table. Vérifié
  uniquement contre l'émulateur, pas contre Google.
  Snowflake est accessible via son API SQL avec un jeton d'accès programmatique ou une paire de clés : exécuter, annuler,
  parcourir, filtrer et rechercher avec l'entrepôt et le rôle par défaut de l'utilisateur ; pas d'édition de lignes.
  Écrit d'après la documentation Snowflake et pas encore exécuté contre un vrai compte.
  Db2 (pour Linux, UNIX et Windows) est accessible via un pilote pur Rust, sans client IBM : exécuter, annuler,
  parcourir, filtrer et rechercher ; chaque requête est validée automatiquement, pas d'édition de lignes. Écrit d'après
  le code source du pilote et la documentation IBM, jamais exécuté contre un serveur
- Onglets de requêtes, chacun doté de sa propre connexion et de son propre résultat. Jamais de question « enregistrer ? » :
  chaque texte est sauvegardé un instant après la frappe et réapparaît après un redémarrage ou un plantage ; les fichiers
  `.sql` conservent leur encodage
- Éditeur SQL avec coloration syntaxique ; <kbd>Ctrl/⌘</kbd>+<kbd>Entrée</kbd> exécute la sélection ou l'instruction sous
  le curseur, <kbd>Ctrl/⌘</kbd>+<kbd>Maj</kbd>+<kbd>Entrée</kbd> tout le script — découpé selon les règles de la base
  (dollar-quoting, `DELIMITER`, `GO`), un onglet de résultat par instruction, messages avec temps d'exécution
- Annuler (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) interrompt une instruction sur le serveur tout en gardant la session ; limite
  de temps optionnelle
- Grille de résultats avec défilement virtuel, colonnes triables et redimensionnables
- 17 thèmes de couleurs (dark, light, One Dark, Solarized Light, Matrix, Amber …), fixes ou suivant le système — ainsi
  que les vôtres : un éditeur en direct pour chaque couleur avec indicateurs de contraste, import et export
  ([docs/fr/themes.md](docs/fr/themes.md))
- L'éditeur et la grille suivent chaque thème
- Chaque fonction est une action : palette de commandes (<kbd>Ctrl/⌘</kbd>+<kbd>Maj</kbd>+<kbd>P</kbd>), raccourcis par
  système et éditeur pour vos propres raccourcis (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>)
- Vue scindée : deux groupes d'onglets côte à côte ou empilés, chaque onglet sur sa propre connexion ; résultat sous ou à
  côté de l'éditeur, masqué ou maximisé ; la barre latérale affiche les connexions et le schéma ou l'historique ; mode zen
- Tables en tant que tables : ouvrez-en une et filtrez-la par conditions (colonne, opérateur, valeur — toujours liées,
  jamais injectées dans le SQL), triez d'un clic sur l'en-tête de colonne, ajoutez une condition depuis la cellule sous
  le curseur (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>E</kbd>) ; le filtre d'une table est mémorisé. Tout
  autre résultat est filtré et trié dans le magasin du backend sans relancer la requête
- Édition des données : modifiez les cellules d'une table (<kbd>F2</kbd> ou double-clic ; NULL et valeur par défaut à
  portée de main) — rien n'est envoyé pendant la frappe. Les modifications sont regroupées et colorées, annulables,
  prévisualisables en SQL et écrites ensemble en une seule transaction avec <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd> : toutes les
  lignes ou aucune, valeurs liées, et toute ligne modifiée entre-temps par un tiers est signalée au lieu d'être écrasée
- Les lignes aussi : ajouter une ligne (<kbd>Ctrl/⌘</kbd>+<kbd>Maj</kbd>+<kbd>I</kbd>), dupliquer des lignes, marquer des
  lignes à supprimer (<kbd>Ctrl/⌘</kbd>+<kbd>⌫</kbd>), coller un bloc de cellules depuis un tableur
  (<kbd>Ctrl/⌘</kbd>+<kbd>V</kbd> dans la grille — sur les lignes sous le curseur puis en nouvelles lignes), recopier vers
  le bas (<kbd>Ctrl/⌘</kbd>+<kbd>D</kbd>). Tout est écrit ensemble : suppressions, puis modifications, puis insertions
- Une ligne en formulaire à côté de la grille (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>L</kbd>) : une ligne
  par colonne, filtre par nom de colonne, navigation ligne par ligne, lignes sélectionnées côte à côte avec mise en
  évidence des différences
- Résultats d'un script sous forme de sous-onglets avec titre et nombre de lignes ; épinglez un résultat pour que la
  prochaine exécution le conserve, déplacez-le dans son propre onglet et comparez deux résultats
  (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>B</kbd> ; réexécuter et comparer :
  <kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>Y</kbd>) par colonnes clés ou position, avec tolérances — calculé
  en Rust, même pour des millions de lignes
- Un graphique du résultat (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>T</kbd>) : courbes temporelles, barres,
  nuages de points — suggérés d'après les types de colonnes, groupés et agrégés, avec zoom, infobulle et légende ; des
  millions de points sont décimés en Rust sans perdre un seul pic ; export en SVG
- Édition de la structure d'une table en formulaire — colonnes, index, clés étrangères, contraintes CHECK — avec aperçu
  des instructions avant exécution, signalement des étapes risquant de perdre des données et transaction unique lorsque
  la base l'autorise ; nouvelle table, dupliquer, vider, supprimer ; la définition d'une vue ou routine s'ouvre en
  instruction de remplacement
- Sauvegarde et restauration avec les outils de la base (`pg_dump`, `pg_restore`, `psql`, `mysqldump`, `mysql`) —
  détectés sur la machine, lancés sans shell, mot de passe jamais passé en argument ; copie directe d'un fichier SQLite ;
  et export SQL simple lorsqu'aucun outil n'existe
- Copie de tables d'une connexion à une autre, y compris entre moteurs différents (PostgreSQL → MySQL, SQL Server,
  SQLite …) : en streaming sans fichier intermédiaire, correspondance de types avec annonce de toute perte avant
  l'exécution, tables dans l'ordre de leurs clés étrangères
- Plans d'exécution (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>X</kbd>) en tableau arborescent pour chaque
  base : lignes estimées et réelles, temps propre et total, coût — les opérations coûteuses et mauvaises estimations
  ressortent. « Avec exécution » lance l'instruction dans une transaction annulée par rollback
- Comparaison de deux schémas (ou d'un schéma avec un instantané sauvegardé) : ce qui n'existe que d'un côté, ce qui
  diffère, les deux définitions côte à côte — et un script de migration proposé dans un onglet, avec chaque étape
  risquant de perdre des données mise en commentaire
- Diagramme ER d'un schéma ou d'une table avec ses voisines : mise en page automatique, tables déplaçables, zoom,
  recherche, trois niveaux de détail ; le même contenu en listes à côté ; export en SVG, Mermaid ou DBML
- Données de test : remplissez une table de lignes plausibles — un générateur par colonne, proposé d'après les types,
  clés et noms ; une même graine produit les mêmes lignes ; les colonnes uniques et clés étrangères sont respectées ;
  directement en tâche vers la table, ou en fichier CSV ou script INSERT
- Contrôle IA via MCP (désactivé par défaut) : un assistant sur la même machine lit la structure, exécute des requêtes de
  lecture dans des limites strictes et propose des instructions que vous confirmez — par connexion, avec journal de
  chaque appel ([docs/fr/mcp.md](docs/fr/mcp.md))
- Utilisateurs et privilèges : utilisateurs, rôles et appartenances, ce que chacun peut faire et via quel rôle, matrice
  tables × droits ; les changements sont regroupés, affichés sous forme d'instructions avec marquage des risques et
  exécutés après confirmation — un mot de passe n'est jamais affiché ni enregistré dans l'historique
- Moniteur serveur : sessions et requêtes en cours, qui bloque qui, quelques indicateurs ; se rafraîchit à intervalles
  réguliers, annule une instruction ou termine une session après confirmation
- Recherche sur le serveur (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>) : où se trouve un texte — dans
  les lignes de toutes les tables (l'une après l'autre, avec limites de résultats et de temps, texte toujours lié) et dans
  les définitions de vues, routines, déclencheurs, checks et valeurs par défaut ; un résultat ouvre la table filtrée ou la
  définition
- Import de fichier dans une table : CSV/TSV, JSON ou NDJSON (également gzip, tout encodage courant), lu en flux. La
  boîte de dialogue montre le début du fichier tel qu'il est lu, associe les colonnes par nom, propose un `CREATE TABLE`
  pour une nouvelle table et écrit avec des valeurs liées — tout ou rien, ou par lots avec les lignes refusées dans un
  fichier d'erreurs
- Suivi des clés étrangères dans une table : <kbd>F4</kbd> sur `customer_id = 42` affiche le client (dans le même onglet,
  dans un nouveau ou en aperçu rapide avec <kbd>Maj</kbd>+<kbd>F4</kbd>) ; <kbd>Alt</kbd>+<kbd>F7</kbd> liste les tables
  qui pointent vers la ligne avec les compteurs. Plusieurs lignes sélectionnées à la fois, clés composites, historique
  précédent/suivant (<kbd>Alt</kbd>+<kbd>←/→</kbd>) et relations personnalisées là où la base n'en définit pas
- Résultats larges : épingler des colonnes à gauche, les masquer, les déplacer (glisser-déposer ou
  <kbd>Alt</kbd>+<kbd>Maj</kbd>+<kbd>←/→</kbd>), ajuster les largeurs ; la liste de colonnes
  (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>C</kbd>) trouve une colonne parmi 500 par son nom. La
  disposition est mémorisée par table
- Recherche dans le résultat (<kbd>Ctrl/⌘</kbd>+<kbd>F</kbd> dans la grille) : texte, mot entier, expression régulière,
  une colonne — recherche dans le backend, premiers résultats immédiats, <kbd>F3</kbd> de correspondance en
  correspondance ; aller à la ligne (<kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>), valeur différente suivante
  (<kbd>Alt</kbd>+<kbd>↓</kbd>), prochain NULL
- Statistiques de la sélection : sélectionnez des cellules et la barre d'état affiche nombre, somme, moyenne, minimum et
  maximum — calculés exactement dans le backend (une somme `NUMERIC(38,10)` est exacte au dernier chiffre), durée pour
  les dates, longueurs pour le texte ; un clic copie une valeur. « Résumer la colonne » (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>A</kbd>) ajoute les dix valeurs les plus fréquentes
- Panneau de valeur (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>V</kbd>) : la valeur complète de la cellule
  sous le curseur à côté de la grille — texte long, JSON et XML mis en forme (sans altérer un chiffre), données binaires
  en hexadécimal ou en image, nombres en hex et binaire, horodatages en UTC. 50 Mo dans une cellule restent exploitables ;
  la valeur est copiée ou enregistrée en entier par le backend
- Paramètres : `WHERE customer_id = :kunde AND id IN (:ids)` demande les valeurs à l'exécution, les mémorise par onglet
  et les envoie liées — aucune valeur n'entre dans le texte SQL. `:name`, `${name}`, `?`, `$1` …, configurables par
  connexion ; réexécuter avec les mêmes valeurs via <kbd>Ctrl/⌘</kbd>+<kbd>Alt</kbd>+<kbd>Entrée</kbd>
- Requêtes enregistrées : simples fichiers `.sql` dans le dossier de votre choix (partageables avec Git, éditables
  partout), avec nom, description et tags dans un commentaire d'en-tête ; vue dédiée dans la barre latérale avec
  dossiers, recherche dans les noms et textes et aperçu ; `q:` dans « Aller à tout ». Extraits (snippets) : `sel` +
  <kbd>Tab</kbd> génère une instruction avec emplacements à parcourir — un jeu par base et les vôtres
- Formatage SQL (<kbd>Ctrl/⌘</kbd>+<kbd>Maj</kbd>+<kbd>F</kbd>) : sélection, instruction sous le curseur ou script entier
  en une seule étape d'annulation ; casse des mots-clés, indentation, largeur de ligne, virgules et `AND`/`OR` réglables
  avec aperçu en direct. Chaînes, commentaires et identifiants entre guillemets ne sont jamais touchés — le formateur
  vérifie chaque résultat par rapport aux jetons d'origine et laisse le texte intact en cas d'écart. Aussi : joindre sur
  une ligne, mots-clés en majuscules ou minuscules, basculer le commentaire de ligne (<kbd>Ctrl/⌘</kbd>+<kbd>/</kbd>)
- Erreurs à l'endroit exact : la position indiquée par la base est soulignée dans l'éditeur et le curseur y saute ; code,
  détail et indice du serveur sont affichés à part ; l'instruction en cours d'exécution est surlignée
- Auto-complétion consciente du schéma : tables après `FROM`, colonnes d'un alias après `o.`, condition de jointure
  issue d'une clé étrangère après `JOIN`, mots-clés et types propres à chaque moteur
- Aller à tout (<kbd>Ctrl/⌘</kbd>+<kbd>P</kbd>) : quelques lettres trouvent une table, vue, routine, colonne, un onglet
  ouvert ou une connexion à travers tous les schémas — par débuts de mots (`ord_it`), tolérant aux fautes de frappe,
  classés par pertinence
- Détails d'objet pour chaque table, vue, routine, séquence et type : colonnes, index, contraintes, relations,
  privilèges, statistiques — et le DDL à lire, copier ou ouvrir dans un onglet
- Barre de menus (native sur macOS, dessinée dans la fenêtre sous Windows et Linux) et menus contextuels sur les onglets,
  résultats et connexions — tous construits à partir des mêmes actions avec leurs raccourcis à jour
- Anglais, allemand, français, espagnol, polonais et russe, avec détection automatique de la langue du système et
  changement à la volée ; boîte de dialogue des paramètres avec recherche, réinitialisation par réglage, export et import
  (<kbd>Ctrl/⌘</kbd>+<kbd>,</kbd>)
- Disposition, groupes d'onglets, positions de curseur, thème de couleurs et position de la fenêtre persistent après
  redémarrage

## Versions et téléchargements

Les paquets pour macOS, Windows et Linux sont disponibles sur la
[page des releases](https://github.com/krocon/schema-commander/releases). Ils sont construits par un workflow GitHub à
partir d'un tag ([docs/fr/release.md](docs/fr/release.md)). L'app macOS est signée avec un Apple Developer ID et
notarisée par Apple. Les installeurs Windows ne sont pas encore signés : SmartScreen → Informations complémentaires →
Exécuter quand même. Chaque paquet inclut `THIRD-PARTY-NOTICES.txt` avec les licences de tous les composants embarqués ;
*Aide → À propos de Schema Commander* l'affiche avec la version et le build.

*Aide → Rechercher des mises à jour …* interroge GitHub pour la dernière version publiée et vous avertit lorsqu'une mise
à jour existe (l'application vérifie aussi d'elle-même au démarrage, au plus une fois par jour — désactivable dans les
paramètres). Aucune donnée personnelle n'est transmise, rien n'est téléchargé ni installé : la boîte de dialogue ouvre la
page de téléchargement dans votre navigateur.

## Site web

Le site produit se trouve dans [`site/`](site/README.md) : des pages statiques sans aucune requête externe.
`node site/build.mjs` y génère le tableau des raccourcis, les thèmes de couleurs et l'icône depuis ce dépôt.

## Développement

```bash
pnpm install
pnpm tauri dev      # application avec rechargement à chaud (Angular sur le port 1460)
pnpm check          # contraste, formatage, lint, tests, build, cargo fmt/clippy/test
```

Prérequis : Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.98.1 et les
[prérequis Tauri](https://tauri.app/start/prerequisites/) de votre système.

Règles et organisation pour les contributeurs (et assistants IA) : [`CLAUDE.md`](CLAUDE.md),
[`docs/best-practices.md`](docs/best-practices.md), [`docs/fr/architecture.md`](docs/fr/architecture.md).

## Documentation

- [Architecture](docs/fr/architecture.md)
- [Couleurs et thèmes](docs/fr/themes.md)
- [Contrôle IA via MCP](docs/fr/mcp.md)
- [Versions et distribution](docs/fr/release.md)
- [Guide développeur (`CLAUDE.md`)](CLAUDE.md)
- [Bonnes pratiques](docs/best-practices.md)

## Licence

MIT © 2026 Marc Kronberg
