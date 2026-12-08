# Versions et distribution

> [English](../release.md) · [Deutsch](../de/release.md) · **[Français](release.md)** · [Español](../es/release.md) · [Polski](../pl/release.md) · [Русский](../ru/release.md)

> État : Prompt 034 (design : `prompts/done/034-release.design.md`). **Les releases, tags, signatures et publications
> nécessitent l'accord explicite de Marc.** Licence : **MIT** (`LICENSE`, `license` dans `Cargo.toml` et
> `package.json`, `bundle.license` dans `tauri.conf.json`). Canaux de paquets :
> [`distribution.md`](../distribution.md), signature macOS étape par étape :
> [`macos-signing.md`](../macos-signing.md).

## Version — source unique

| Fichier | Version |
|---|---|
| `package.json` | **Source** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` — Tauri la lit directement (app, paquets, À propos) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copie, mise à jour par `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # met à jour package.json, Cargo.toml, Cargo.lock (sans commit ni tag)
pnpm version:check          # inclus dans `pnpm check` et la CI ; le test Rust dans `about.rs` vérifie la même chose
```

La version s'affiche dans **À propos de Schema Commander** (action `SHOW_ABOUT` : menu Aide, ou menu App sur macOS)
avec le mode de build, la plateforme, la version Tauri et WebView. « Copier le diagnostic » place ces lignes dans le
presse-papiers pour un rapport de bug — aucun chemin, aucune connexion, aucune donnée personnelle.

## Déroulement d'une release (check-list)

1. `main` est au vert (CI réussie sur les trois systèmes).
2. `pnpm version:set X.Y.Z`, `pnpm notices` (si les dépendances ont changé), `pnpm check`, commit
   `chore: release X.Y.Z`.
3. Notes : `pnpm release:notes` (Conventional Commits depuis le dernier tag, regroupés : Breaking, Features, Fixes,
   Performance, Docs ; `chore`/`test`/`ci` masqués).
4. Pousser le tag `vX.Y.Z` **ou** lancer Actions → Release → Run workflow. Le workflow vérifie la correspondance entre
   le tag et la version, compile sur les trois OS et crée un **brouillon** ; un dernier job joint `SHA256SUMS.txt` avec
   les empreintes de tous les paquets.
5. Installer et démarrer les paquets du brouillon sur une machine par OS (voir « Vérification »), coller les notes et
   publier le brouillon.

## Paquets par OS (`tauri.conf.json` → `bundle`)

| Système | Paquets | Réglages |
|---|---|---|
| macOS | `.app`, `.dmg` (universel : Apple Silicon + Intel) | `minimumSystemVersion` 12.0, `hardenedRuntime`, catégorie `DeveloperTool` |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (sans droits admin), anglais/allemand ; WebView2 par bootstrapper |
| Linux | `.deb`, `.rpm`, `.AppImage` | Dépendances (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) ajoutées par Tauri |

Chaque paquet embarque `THIRD-PARTY-NOTICES.txt` (`bundle.resources`) ; la fenêtre À propos l'affiche.

## Signature (préparée, **non configurée**)

Depuis le Prompt 048, le workflow compile le sidecar MCP avant l'empaquetage (`node scripts/mcp-sidecar.mjs`, universel
sur macOS) et l'inclut via `--config src-tauri/tauri.sidecar.conf.json` en `externalBin` à côté de l'application. En
local, même marche à suivre : d'abord le script, puis `pnpm tauri build --config src-tauri/tauri.sidecar.conf.json`.
Pas encore vérifié avec un vrai paquet. Sur macOS, le sidecar doit être signé avec l'app (Tauri signe `externalBin`).

Sans secrets, `release.yml` produit des paquets **non signés** : macOS avertit via Gatekeeper (clic droit → Ouvrir),
Windows via SmartScreen. Les secrets résident uniquement dans les secrets du dépôt, jamais dans un fichier.

### macOS — Developer ID et notarisation

| Secret | Contenu |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` du certificat « Developer ID Application » encodé en base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | Mot de passe du `.p12` |
| `APPLE_SIGNING_IDENTITY` | p. ex. `Developer ID Application: Name (TEAMID)` |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | Clé API App Store Connect pour la notarisation (recommandé) : Issuer ID, Key ID, contenu du `.p8` |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | Alternative : Apple ID, mot de passe spécifique d'app, Team ID |

Tauri signe avec Hardened Runtime et soumet à la notarisation dès que ces secrets sont définis.

**Entitlements :** aucun configuré. L'application n'est pas sandboxée ; JavaScript et **WebAssembly** (le moteur de
l'éditeur dans un Worker) tournent dans le processus WebContent de WKWebView, qui possède les droits JIT propres à
Apple — le processus principal ne devrait donc pas nécessiter `com.apple.security.cs.allow-jit`. **Non vérifié :**
aucun paquet signé et notarisé n'a encore été produit (pas de certificat). Premier point à tester après mise en place :
ouvrir l'éditeur, taper, exécuter une requête. Si le Worker échoue, `bundle.macOS.entitlements` est l'endroit à ajuster
(`macos-signing.md`).

**Trousseau :** Les mots de passe des connexions résident dans le trousseau du système. macOS lie l'autorisation d'accès
à la signature de code — un paquet non signé redemande l'accès à chaque build, tandis qu'une signature Developer ID
préserve l'autorisation au fil des mises à jour.

### Windows — Signature de code

| Secret | Contenu |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, encodé en base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | Mot de passe du `.pfx` |

Le workflow importe le certificat et définit `bundle.windows.certificateThumbprint` ; Tauri signe `.exe`, `.msi` et
l'installeur NSIS. Les nouvelles clés OV/EV résident souvent sur jeton matériel ou HSM — dans ce cas, utiliser
`bundle.windows.signCommand` (p. ex. Azure Trusted Signing). Décision ouverte (coût).

### Linux

Pas de signature. `SHA256SUMS.txt` accompagne la release.

## Rechercher des mises à jour (sans installation)

*Aide → Rechercher des mises à jour …* interroge GitHub pour la dernière release publiée
(`api.github.com/repos/krocon/schema-commander/releases/latest`) et la compare à la version locale
(`src-tauri/src/update.rs`). Si une version plus récente existe, le dialogue affiche version, date et notes et ouvre au
choix la page de la release dans le navigateur — rien n'est téléchargé ni installé. Au démarrage, l'application vérifie
automatiquement au plus une fois par jour (option *Général → Rechercher des mises à jour au démarrage*, activée par
défaut) ; une nouvelle version s'affiche simplement en bouton dans la barre d'état, et « Ignorer cette version » le
masque.

- Aucune donnée sur l'utilisateur n'est envoyée : ni identifiant, ni version, ni plateforme — seulement la requête.
- GitHub exclut brouillons et préversions de `latest` ; l'app les refuse aussi même si une réponse en mentionne.
  **Tant qu'aucune release n'est publiée (brouillon uniquement), GitHub renvoie 404** et le dialogue indique qu'il n'y
  a pas encore de release.
- Le tag d'une release doit être une version (`vX.Y.Z`), sinon la réponse est jugée illisible.

## Mise à jour automatique (`tauri-plugin-updater`) — évaluée, **non retenue**

| Point | Évaluation |
|---|---|
| Bénéfice | Mises à jour sans nouveau téléchargement pour Windows, macOS et AppImage (`.deb`/`.rpm` : gestionnaire de paquets) |
| Prérequis | Paire de clés dédiée (`pnpm tauri signer generate`) : clé publique dans `tauri.conf.json` (`plugins.updater.pubkey`), clé privée en secret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`) ; `bundle.createUpdaterArtifacts: true` ; point `latest.json` des GitHub Releases (généré par `tauri-action`) |
| Sécurité | Vérification de signature dans le plugin ; une capability supplémentaire (`updater:default`). **Perdre la clé privée empêche définitivement de mettre à jour les versions installées** — elle appartient à Marc, jamais à ce dépôt |
| macOS | Pertinent uniquement avec une application signée et notarisée |
| Décision | **Pas maintenant.** Sans paire de clés, sans signature et sans première release publique, le plugin serait une dépendance inactive et intestable. Les points d'ancrage sont prêts (commentaires dans `release.yml`) |

Comment l'activer le moment venu : générer et sauvegarder la paire de clés ; ajouter `tauri-plugin-updater` (justifier
dans `architecture.md`), ajouter `updater:default` à la capability ; l'option « Rechercher au démarrage » et l'action
« Rechercher des mises à jour » existent déjà (ci-dessus) et appelleront alors l'updater ; toute mise à jour trouvée
est **annoncée** (version, notes, « Installer maintenant »/« Plus tard »), jamais silencieuse ; canal « stable » =
releases publiées uniquement (hors brouillons et préversions).

## Mentions de licences tierces

`THIRD-PARTY-NOTICES.txt` à la racine, généré par `pnpm notices` (`scripts/notices.mjs`, sans outil externe) : les
licences de tous les composants livrés — crates Rust des dépendances normales sur toutes les plateformes cibles
(`cargo metadata`, soit une borne supérieure) et paquets npm de production (`pnpm licenses list --prod`), y compris
`editlicious-editor` avec son propre `THIRD-PARTY-NOTICES.txt` pour les crates de son WebAssembly. Les textes
identiques sont dédupliqués avec la liste de leurs composants ; les crates sans fichier de licence reçoivent le texte
standard d'une licence proposée. `pnpm check`, la CI et le workflow de release contrôlent avec `pnpm notices:check` que
le fichier correspond aux dépendances — après tout changement dans `Cargo.lock` ou `pnpm-lock.yaml` : `pnpm notices`.

État 034 : presque tout est MIT, Apache-2.0, BSD, ISC, Zlib ou Unicode. **MPL-2.0** dans `cssparser`,
`cssparser-macros`, `dtoa-short`, `selectors` (traitement HTML de Tauri) et `option-ext` (via `dirs`) : copyleft au
niveau fichier, utilisé sans modification la mention avec source suffit. **BSL-1.0** (`clipboard-win`, `error-code`)
n'exige le texte qu'en redistribution de code source ; ces crates ne livrent pas de fichier de licence et figurent donc
sous « sans fichier de licence ».

## Vérification (recette)

| Système | À vérifier | État 034 |
|---|---|---|
| macOS | Ouvrir `.dmg`, glisser l'app vers Applications, démarrer (non signée : clic droit → Ouvrir) ; l'éditeur saisit, une requête s'exécute, À propos affiche la version ; supprimer l'app | **ouvert** — aucun paquet compilé ni tag posé |
| Windows | Installer `-setup.exe` sans droits admin, démarrer, désinstaller ; idem pour `.msi` | **ouvert** |
| Linux | Installer `.deb` (`apt install ./…deb`), démarrer, désinstaller ; lancer AppImage | **ouvert** |

Le workflow lui-même n'a encore jamais tourné : il reprend celui de `files-and-folders-tauri`, où il compile les
paquets ; ici il attend le premier tag.
