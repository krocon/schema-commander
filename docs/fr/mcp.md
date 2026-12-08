# Contrôle IA via MCP

> [English](../mcp.md) · [Deutsch](../de/mcp.md) · **[Français](mcp.md)** · [Español](../es/mcp.md) · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

Un assistant IA exécuté sur la même machine (Claude Code et autres) peut piloter Schema Commander via le
[Model Context Protocol](https://modelcontextprotocol.io) : lire la structure, exécuter des requêtes en lecture seule
et **proposer** des instructions. **Désactivé** par défaut. Prompt 048, design `prompts/done/048-mcp-ki.design.md`.

## Architecture

```
Assistant ──stdio (MCP)──▶ schema-commander-mcp ──TCP 127.0.0.1 + jeton──▶ App (pont) ──▶ Outils dans le backend
                           (sidecar à côté de l'app)                        src-tauri/src/mcp.rs
```

- Le **sidecar** (`src-tauri/mcp`, crate `sc-mcp`, bibliothèque standard et `serde` uniquement) parle MCP sur stdio et
  transmet chaque appel à l'application via le pont. Il n'accède à aucune base et ne journalise rien.
- Le **pont** n'écoute que lorsque le contrôle IA est activé, uniquement sur `127.0.0.1`, sur un port aléatoire. Le
  port et un jeton neuf de 256 bits sont écrits dans `mcp.json` dans le dossier de configuration de l'app, lisible
  uniquement par l'utilisateur (Unix : `0600`). Désactivé : aucun port, aucun fichier.
- Les **outils** s'exécutent dans le backend (`mcp.rs`). C'est là — et uniquement là — que sont vérifiées les
  autorisations par connexion.

## Mise en place

1. Menu **Schema → Contrôle IA (MCP) …**, activer.
2. Choisir pour chaque connexion ce qu'un assistant est autorisé à faire.
3. Cliquer sur « Copier la commande pour Claude Code » et l'exécuter dans un terminal
   (`claude mcp add schema-commander -- <chemin>/schema-commander-mcp`), ou copier le bloc de configuration pour un
   autre assistant.
4. « Tester la connexion » démarre le sidecar comme un assistant et interroge l'application à travers lui.

En développement, `pnpm mcp:dev` place le sidecar dans `src-tauri/target/debug`. Pour un paquet,
`node scripts/mcp-sidecar.mjs [cible]` le compile dans `src-tauri/binaries/` et il est empaqueté avec
`--config src-tauri/tauri.sidecar.conf.json` (comme le fait le workflow de release).

## Autorisation par connexion

| Niveau | Autorisé |
|---|---|
| désactivé | rien — la connexion n'est même pas listée |
| structure uniquement | schémas, tables, colonnes, clés, DDL |
| requêtes de lecture | en plus, `run_query` et `explain_query` |
| écriture en proposition | en plus, propositions d'écriture — chacune confirmée individuellement par l'utilisateur |

- Une connexion protégée (confirmation ou lecture seule) reste **désactivée** tant que l'utilisateur ne lui attribue
  pas un niveau explicite ; la valeur par défaut ne s'applique qu'aux connexions non protégées — et vaut elle-même
  « désactivé ».
- Une connexion « lecture seule » n'écrit jamais, même via proposition.
- L'assistant n'ouvre jamais de connexion : il ne travaille que sur celles déjà ouvertes par l'utilisateur.

## Outils

| Outil | Niveau | Ce qu'il fait |
|---|---|---|
| `status` | – | Version et limites |
| `list_connections` | – | ID, nom, type, ouverte, niveau — sans hôte, utilisateur ni mot de passe |
| `get_schema` | structure | Schémas ou objets d'un schéma |
| `describe_table` | structure | Colonnes, clés, relations, DDL |
| `run_query` | lecture | **Une** instruction de lecture seule, bornée |
| `explain_query` | lecture | Plan estimé, sans exécution |
| `write_to_tab` | structure (avec connexion) | Place du texte dans un nouvel onglet — rien n'est exécuté |
| `propose_query` | lecture / écriture | Propose une instruction à l'utilisateur ; ne s'exécute qu'après clic |

`tools.snapshot.json` fige la description des outils ; toute modification est un choix explicite
(`UPDATE_SNAPSHOT=1 cargo test -p sc-mcp`).

## Ce que signifie « lecture seule »

`run_query` n'accepte que ce que la garde (`guard::classify`, Prompt 012) classe en lecture et l'exécute sur une
session dédiée configurée en lecture seule **sur le serveur** (PostgreSQL `default_transaction_read_only`, MySQL
`SET SESSION TRANSACTION READ ONLY`, SQLite `query_only`, ClickHouse `readonly = 1`, Trino/Presto
`START TRANSACTION READ ONLY` maintenue par le pilote ; SQL Server et Oracle n'ont pas de tel mode : l'instruction y
tourne dans une transaction toujours annulée ; sous DuckDB, aucune requête d'assistant n'est exécutée car elle pourrait
lire n'importe quel fichier de la machine). Durée maximale : 30 secondes. Une seule instruction par appel ; `BEGIN`,
`COMMIT`, `USE`, `SET` et équivalents ne sont pas considérés comme de la lecture.

## Ce qui peut sortir de l'application

- Lignes par réponse (200 par défaut, 1 000 max), caractères par réponse (100 000 par défaut), caractères par valeur
  (2 000). Toute troncature est signalée (`truncated`, avis).
- Les colonnes dont le **nom** contient `password`, `passwd`, `pwd`, `secret`, `token`, `api_key`, `private_key`,
  `credential` ou un motif défini par l'utilisateur sont renvoyées comme `[hidden]`. C'est un filtre par nom : un alias
  (`SELECT password AS x`) ou une expression le contourne. Pour une garantie réelle, réglez la connexion sur
  « structure uniquement » ou créez un utilisateur de base dédié sans droit sur ces colonnes.
- « Structure uniquement, jamais de données » : aucune instruction de l'assistant ne s'exécute, pas même un plan
  d'exécution (ses estimations proviennent des données).
- Si une instruction mentionnant un motif masqué échoue, seule l'information d'échec est renvoyée — un message d'erreur
  pouvant citer des valeurs.
- Tout ce que lit un assistant lui est transmis et donc envoyé à son fournisseur.

## Propositions

Toute écriture ne s'exécute jamais directement. `propose_query` présente à l'utilisateur l'instruction, la connexion et
la justification de l'assistant (en texte brut). « Exécuter » ouvre un onglet et lance l'instruction comme une requête
saisie — avec la garde de la connexion et l'enregistrement dans l'historique. L'assistant ne sait que si elle a été
acceptée, le nombre de lignes affectées ou le début de l'erreur. Chaque proposition a sa propre boîte de dialogue ;
« Exécuter » reste brièvement désactivé et, au bout de cinq minutes (attente maximale de l'assistant), la proposition
expire. Les caractères invisibles ou de contrôle bidirectionnel sont rejetés : ce que vous lisez est ce qui s'exécute.

## Visibilité

- Barre d'état : affiche « IA connectée » tant qu'un assistant est connecté.
- Journal dans la boîte de dialogue : chaque appel avec outil, connexion, instruction, lignes et résultat — en mémoire
  uniquement.
- « Déconnecter » coupe tous les assistants ; désactiver MCP ferme le port et supprime `mcp.json`.

## Les données ne sont pas des instructions

Du texte issu d'une base — valeurs, noms, commentaires — peut se faire passer pour une instruction destinée à
l'assistant. L'application n'exécute rien de ce qui figure dans les données ; les réponses et les consignes rappellent
à l'assistant que les valeurs sont des données. Le fait qu'il s'y tienne échappe au contrôle de l'application : c'est
pourquoi toute écriture exige le clic de l'utilisateur sur une instruction qu'il peut lire lui-même.
