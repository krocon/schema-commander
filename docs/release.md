# Release and Distribution

> **[English](release.md)** · [Deutsch](de/release.md) · [Français](fr/release.md) · [Español](es/release.md) · [Polski](pl/release.md) · [Русский](ru/release.md)

> Status: Prompt 034 (design: `prompts/done/034-release.design.md`). **Releases, tags, signing, and publishing require
> Marc's explicit approval.** Licence: **MIT** (`LICENSE`, `license` in `Cargo.toml` and `package.json`,
> `bundle.license` in `tauri.conf.json`). Package channels: [`distribution.md`](distribution.md), step-by-step macOS
> signing: [`macos-signing.md`](macos-signing.md).

## Version — Single Source of Truth

| File | Version |
|---|---|
| `package.json` | **Source** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` — Tauri reads it directly (app, packages, About) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copy, updated by `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # updates package.json, Cargo.toml, Cargo.lock (no commit, no tag)
pnpm version:check          # part of `pnpm check` and CI; the Rust test in `about.rs` verifies the same
```

The version appears in **About Schema Commander** (action `SHOW_ABOUT`: Help menu, or App menu on macOS) along with
build mode, platform, Tauri version, and WebView version. "Copy diagnostics" places those lines on the clipboard for
bug reports — no file paths, no connections, nothing private.

## Release Workflow (Checklist)

1. `main` is green (CI passing on all three operating systems).
2. Run `pnpm version:set X.Y.Z`, `pnpm notices` (if dependencies changed), `pnpm check`, and commit
   `chore: release X.Y.Z`.
3. Generate notes: `pnpm release:notes` (Conventional Commits since the last tag, grouped under Breaking, Features,
   Fixes, Performance, Docs; `chore`/`test`/`ci` omitted).
4. Push tag `vX.Y.Z` **or** trigger Actions → Release → Run workflow. The workflow verifies that the tag matches the
   version, builds on all three operating systems, and creates a **draft** release; a final job attaches
   `SHA256SUMS.txt` with checksums for all packages.
5. Install and launch the draft packages on one machine per OS (see "Verification"), paste release notes, and publish
   the draft.

## Packages per OS (`tauri.conf.json` → `bundle`)

| OS | Packages | Settings |
|---|---|---|
| macOS | `.app`, `.dmg` (universal: Apple Silicon + Intel) | `minimumSystemVersion` 12.0, `hardenedRuntime`, category `DeveloperTool` |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (no admin rights), English/German; WebView2 via bootstrapper |
| Linux | `.deb`, `.rpm`, `.AppImage` | Dependencies (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) added by Tauri |

Every package includes `THIRD-PARTY-NOTICES.txt` (`bundle.resources`); the About dialog displays it.

## Code Signing (prepared, **not configured**)

Since Prompt 048, the workflow builds the MCP sidecar before packaging (`node scripts/mcp-sidecar.mjs`, universal on
macOS) and bundles it via `--config src-tauri/tauri.sidecar.conf.json` as an `externalBin` next to the app. Locally the
same applies: run the script first, then `pnpm tauri build --config src-tauri/tauri.sidecar.conf.json`. Not yet tested
with a real package. On macOS the sidecar must be signed alongside the app (Tauri signs `externalBin`).

Without secrets, `release.yml` produces **unsigned** packages: macOS warns via Gatekeeper (right-click → Open), Windows
warns via SmartScreen. Secrets live exclusively in repository secrets, never in committed files.

### macOS — Developer ID and Notarization

| Secret | Contents |
|---|---|
| `APPLE_CERTIFICATE` | Base64-encoded `.p12` of the "Developer ID Application" certificate (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | Password of the `.p12` |
| `APPLE_SIGNING_IDENTITY` | e.g. `Developer ID Application: Name (TEAMID)` |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | App Store Connect API key for notarization (recommended): issuer ID, key ID, contents of `.p8` |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | Alternative: Apple ID, app-specific password, team ID |

Tauri signs with Hardened Runtime and submits for notarization as soon as these secrets are configured.

**Entitlements:** none configured. The app is not sandboxed; JavaScript and **WebAssembly** (the editor engine running
in a Web Worker) execute inside WKWebView's WebContent process, which carries Apple's own JIT entitlements — to our
understanding, the main app process does not need `com.apple.security.cs.allow-jit`. **Unverified:** no signed,
notarized package has been built yet (no certificate). First verification step once set up: open the editor, type, run
a query. If the worker fails, `bundle.macOS.entitlements` is the place to adjust (`macos-signing.md`).

**Keychain:** Connection passwords live in the OS keychain. macOS ties access permission to the code signature — an
unsigned build prompts once after every rebuild, whereas a Developer ID signature preserves access across updates.

### Windows — Code Signing

| Secret | Contents |
|---|---|
| `WINDOWS_CERTIFICATE` | Base64-encoded `.pfx` |
| `WINDOWS_CERTIFICATE_PASSWORD` | Password of the `.pfx` |

The workflow imports the certificate and sets `bundle.windows.certificateThumbprint`; Tauri signs `.exe`, `.msi`, and
the NSIS installer. Newer OV/EV keys typically live on hardware tokens or HSMs — in that case use
`bundle.windows.signCommand` (e.g. Azure Trusted Signing). Decision open (cost).

### Linux

No signing. `SHA256SUMS.txt` is attached to the release.

## Check for Updates (without auto-install)

*Help → Check for updates …* queries GitHub for the latest published release
(`api.github.com/repos/krocon/schema-commander/releases/latest`) and compares it against the running version
(`src-tauri/src/update.rs`). If newer, the dialog displays the version, date, and release notes and optionally opens the
release page in the browser — nothing is downloaded or installed. On startup the app checks automatically at most once
per day (setting *General → Check for updates on startup*, on by default); a newer version appears only as a status-bar
button, and "Skip this version" dismisses it.

- Nothing about the user is sent: no identifier, no version, no platform — only the request itself.
- GitHub omits drafts and pre-releases from `latest`; the app also refuses to offer them even if a response mentions
  one. **Until a release is published (drafts only), GitHub returns 404** and the dialog reports that no release exists
  yet.
- A release tag must be a version (`vX.Y.Z`), otherwise the response is treated as unreadable.

## Auto-Update (`tauri-plugin-updater`) — evaluated, **not adopted**

| Aspect | Assessment |
|---|---|
| Benefit | In-place updates without manual download on Windows, macOS, and AppImage (`.deb`/`.rpm` use package managers) |
| Prerequisites | Dedicated key pair (`pnpm tauri signer generate`): public key in `tauri.conf.json` (`plugins.updater.pubkey`), private key as secret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; GitHub Releases `latest.json` endpoint (generated by `tauri-action`) |
| Security | Signature verification in the plugin; one extra capability (`updater:default`). **Losing the private key permanently prevents updating installed builds** — it belongs to Marc, never in this repository |
| macOS | Only sensible with a signed and notarized app |
| Decision | **Not now.** Without a key pair, code signing, or a first public release, the plugin would be an untestable dependency doing nothing. Integration points are prepared (commented in `release.yml`) |

How to enable it when ready: generate and safely store the key pair; add `tauri-plugin-updater` (document rationale in
`architecture.md`), add `updater:default` to capabilities; the "Check for updates on startup" setting and "Check for
updates" action already exist (above) and will simply call the updater; discovered updates are **announced** (version,
notes, "Install now"/"Later"), never installed silently; channel "stable" = published releases only (drafts and
pre-releases excluded).

## Third-Party Licence Notices

`THIRD-PARTY-NOTICES.txt` in the repository root, generated with `pnpm notices` (`scripts/notices.mjs`, zero extra
tools): licence texts of all shipped components — normal Rust crate dependencies across all target platforms
(`cargo metadata`, an upper bound) and production npm packages (`pnpm licenses list --prod`), including
`editlicious-editor` with its own `THIRD-PARTY-NOTICES.txt` for the crates compiled into its WebAssembly. Identical
licence texts are deduplicated with all applicable components listed; crates lacking a licence file receive the standard
text of an offered licence. `pnpm check`, CI, and the release workflow verify via `pnpm notices:check` that the file
matches current dependencies — run `pnpm notices` after any change to `Cargo.lock` or `pnpm-lock.yaml`.

Status as of 034: almost everything is MIT, Apache-2.0, BSD, ISC, Zlib, or Unicode. **MPL-2.0** in `cssparser`,
`cssparser-macros`, `dtoa-short`, `selectors` (Tauri's HTML handling) and `option-ext` (via `dirs`): file-level
copyleft; used unmodified, attribution and source link suffice. **BSL-1.0** (`clipboard-win`, `error-code`) requires the
licence text only for source redistributions; those crates omit a licence file and therefore appear under "without
licence file".

## Verification (Acceptance)

| OS | Steps | Status (034) |
|---|---|---|
| macOS | Open `.dmg`, drag app to Applications, launch (unsigned: right-click → Open); editor types, query runs, About shows version; remove app | **open** — no package built and no tag created yet |
| Windows | Install `-setup.exe` without admin rights, launch, uninstall; repeat with `.msi` | **open** |
| Linux | Install `.deb` (`apt install ./…deb`), launch, remove; run AppImage | **open** |

The workflow itself has not run yet: it is derived from `files-and-folders-tauri`, where it builds packages; here it
awaits the first tag.
