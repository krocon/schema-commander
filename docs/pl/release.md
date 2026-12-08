# Wydania i dystrybucja

> [English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · [Español](../es/release.md) · **[Polski](release.md)** · [Русский](../ru/release.md)

> Stan: Prompt 034 (projekt: `prompts/done/034-release.design.md`). **Wydania, tagi, podpisywanie i publikacja wyłącznie
> za wyraźną zgodą Marca.** Licencja: **MIT** (`LICENSE`, `license` w `Cargo.toml` i `package.json`, `bundle.license` w
> `tauri.conf.json`). Źródła pakietów: [`distribution.md`](../distribution.md), podpisywanie na macOS krok po kroku:
> [`macos-signing.md`](../macos-signing.md).

## Wersja — jedno źródło prawdy

| Plik | Wersja |
|---|---|
| `package.json` | **Źródło** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` — Tauri czyta ją stamtąd (aplikacja, pakiety, O programie) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Kopia, ustawiana przez `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # zapisuje package.json, Cargo.toml, Cargo.lock (bez commita i bez tagu)
pnpm version:check          # część `pnpm check` i CI; test Rust w `about.rs` sprawdza to samo
```

Wersja widoczna jest w oknie **O Schema Commander** (akcja `SHOW_ABOUT`: menu Pomoc, na macOS w menu aplikacji) razem z
trybem kompilacji, platformą, wersją Tauri i WebView. „Kopiuj diagnostykę” wrzuca te wiersze do schowka na potrzeby
zgłoszenia błędu — bez ścieżek, bez połączeń, bez danych użytkownika.

## Przebieg wydania (lista kontrolna)

1. `main` jest zielony (CI przechodzi na wszystkich trzech systemach).
2. `pnpm version:set X.Y.Z`, `pnpm notices` (jeśli zmieniły się zależności), `pnpm check`, commit
   `chore: release X.Y.Z`.
3. Notatki: `pnpm release:notes` (Conventional Commits od ostatniego tagu, pogrupowane: Breaking, Features, Fixes,
   Performance, Docs; `chore`/`test`/`ci` ukryte).
4. Wypchnąć tag `vX.Y.Z` **albo** uruchomić Actions → Release → Run workflow. Workflow sprawdza zgodność tagu z wersją,
   buduje na wszystkich trzech systemach i tworzy **szkic** wydania; ostatnie zadanie dołącza `SHA256SUMS.txt` z sumami
   kontrolnymi wszystkich pakietów.
5. Zainstalować i uruchomić pakiety ze szkicu na jednym komputerze na każdy system (zob. „Weryfikacja”), wkleić notatki
   i opublikować szkic.

## Pakiety dla systemów (`tauri.conf.json` → `bundle`)

| System | Pakiety | Ustawienia |
|---|---|---|
| macOS | `.app`, `.dmg` (uniwersalne: Apple Silicon + Intel) | `minimumSystemVersion` 12.0, `hardenedRuntime`, kategoria `DeveloperTool` |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (bez praw administratora), angielski/niemiecki; WebView2 przez bootstrapper |
| Linux | `.deb`, `.rpm`, `.AppImage` | Zależności (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) dodaje Tauri |

Każdy pakiet zawiera `THIRD-PARTY-NOTICES.txt` (`bundle.resources`); okno O programie wyświetla ten plik.

## Podpisywanie (przygotowane, **nieskonfigurowane**)

Od Promptu 048 workflow przed spakowaniem buduje sidecar MCP (`node scripts/mcp-sidecar.mjs`, na macOS uniwersalny) i
dołącza go przez `--config src-tauri/tauri.sidecar.conf.json` jako `externalBin` obok aplikacji. Lokalnie tak samo:
najpierw skrypt, potem `pnpm tauri build --config src-tauri/tauri.sidecar.conf.json`. Jeszcze niesprawdzone na
prawdziwym pakiecie. Na macOS sidecar musi zostać podpisany razem z aplikacją (Tauri podpisuje `externalBin`).

Bez sekretów `release.yml` buduje pakiety **niepodpisane**: macOS ostrzega przez Gatekeeper (prawy przycisk → Otwórz),
Windows przez SmartScreen. Sekrety istnieją wyłącznie jako sekrety repozytorium, nigdy w plikach.

### macOS — Developer ID i notoryzacja

| Sekret | Zawartość |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` certyfikatu „Developer ID Application” w base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | Hasło do `.p12` |
| `APPLE_SIGNING_IDENTITY` | np. `Developer ID Application: Name (TEAMID)` |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | Klucz API App Store Connect do notoryzacji (zalecane): Issuer ID, Key ID, zawartość `.p8` |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | Alternatywnie: Apple ID, hasło specyficzne dla aplikacji, Team ID |

Tauri podpisuje z Hardened Runtime i wysyła do notoryzacji, gdy tylko dane są ustawione.

**Entitlements:** nie ustawiono żadnych. Aplikacja nie ma piaskownicy; JavaScript i **WebAssembly** (silnik edytora w
Workerze) działają w procesie WebContent WKWebView, który ma własne uprawnienia JIT Apple — według naszej wiedzy główny
proces aplikacji nie potrzebuje `com.apple.security.cs.allow-jit`. **Niesprawdzone:** nie powstał jeszcze podpisany i
notoryzowany pakiet (brak certyfikatu). Pierwszy punkt sprawdzenia po konfiguracji: otworzyć edytor, pisać, uruchomić
zapytanie. Jeśli Worker zawiedzie, właściwym miejscem jest `bundle.macOS.entitlements` (`macos-signing.md`).

**Pęk kluczy:** Hasła połączeń znajdują się w pęku kluczy systemu. macOS wiąże dostęp z podpisem kodu — niepodpisany
pakiet pyta raz po każdej nowej kompilacji, a podpis Developer ID zachowuje uprawnienie między aktualizacjami.

### Windows — Podpisywanie kodu

| Sekret | Zawartość |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | Hasło do `.pfx` |

Workflow importuje certyfikat i ustawia `bundle.windows.certificateThumbprint`; Tauri podpisuje `.exe`, `.msi` oraz
instalator NSIS. Nowe klucze OV/EV najczęściej leżą na sprzęcie lub w HSM — wtedy używa się
`bundle.windows.signCommand` (np. Azure Trusted Signing). Decyzja otwarta (koszty).

### Linux

Brak podpisu. Do wydania dołączany jest plik `SHA256SUMS.txt`.

## Sprawdzanie aktualizacji (bez instalacji)

*Pomoc → Sprawdź aktualizacje …* pyta GitHub o najnowsze opublikowane wydanie
(`api.github.com/repos/krocon/schema-commander/releases/latest`) i porównuje je z własną wersją
(`src-tauri/src/update.rs`). Gdy jest nowsze, okno pokazuje wersję, datę oraz notatki i na życzenie otwiera stronę
wydania w przeglądarce — nic nie jest pobierane ani instalowane. Przy starcie aplikacja sprawdza sama najwyżej raz
dziennie (ustawienie *Ogólne → Sprawdzaj aktualizacje przy starcie*, domyślnie włączone); nowsza wersja pojawia się
wtedy jedynie jako przycisk na pasku stanu, a „Pomiń tę wersję” go ukrywa.

- Nic o użytkowniku nie jest wysyłane: brak identyfikatora, wersji, platformy — wyłącznie samo zapytanie.
- GitHub pomija w `latest` szkice i wersje wstępne; aplikacja również ich nie proponuje, nawet jeśli pojawią się w
  odpowiedzi. **Dopóki żadne wydanie nie jest opublikowane (tylko szkice), GitHub zwraca 404**, a okno informuje, że nie
  ma jeszcze wydania.
- Tag wydania musi być wersją (`vX.Y.Z`), w przeciwnym razie odpowiedź uznawana jest za nieczytelną.

## Autoaktualizacja (`tauri-plugin-updater`) — oceniona, **nieprzyjęta**

| Kwestia | Ocena |
|---|---|
| Korzyść | Aktualizacje bez ponownego pobierania na Windows, macOS i AppImage (`.deb`/`.rpm`: menedżer pakietów) |
| Wymagania | Własna para kluczy (`pnpm tauri signer generate`): klucz publiczny w `tauri.conf.json` (`plugins.updater.pubkey`), prywatny jako sekret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; punkt końcowy `latest.json` z GitHub Releases (generuje `tauri-action`) |
| Bezpieczeństwo | Weryfikacja podpisu we wtyczce; dodatkowa capability (`updater:default`). **Utrata klucza prywatnego uniemożliwia aktualizację już zainstalowanych wersji na zawsze** — należy on do Marca, nigdy do tego repozytorium |
| macOS | Ma sens wyłącznie dla podpisanej i notoryzowanej aplikacji |
| Decyzja | **Nie teraz.** Bez pary kluczy, bez podpisu i bez pierwszego publicznego wydania wtyczka byłaby martwą zależnością bez możliwości testu. Miejsca integracji są przygotowane (komentarze w `release.yml`) |

Jak włączyć, gdy przyjdzie pora: wygenerować i bezpiecznie przechować parę kluczy; dodać `tauri-plugin-updater`
(uzasadnić w `architecture.md`), dopisać `updater:default` do capability; ustawienie „Sprawdzaj aktualizacje przy
starcie” i akcja „Sprawdź aktualizacje” już istnieją (powyżej) i będą wywoływać updater; znalezione aktualizacje są
**zgłaszane** (wersja, notatki, „Zainstaluj teraz”/„Później”), nigdy instalowane po cichu; kanał „stable” = wyłącznie
opublikowane wydania (bez szkiców i wersji wstępnych).

## Informacje o licencjach zewnętrznych

`THIRD-PARTY-NOTICES.txt` w katalogu głównym, generowany przez `pnpm notices` (`scripts/notices.mjs`, bez dodatkowych
narzędzi): teksty licencji wszystkich dostarczanych składników — crate'ów Rusta ze zwykłych zależności wszystkich
platform docelowych (`cargo metadata`, czyli górne ograniczenie) oraz produkcyjnych pakietów npm
(`pnpm licenses list --prod`), w tym `editlicious-editor` z jego własnym `THIRD-PARTY-NOTICES.txt` dla crate'ów w jego
WebAssembly. Identyczne teksty występują raz z listą wszystkich składników; crate'y bez pliku licencji otrzymują tekst
standardowy jednej z oferowanych licencji. `pnpm check`, CI i workflow wydaniowy weryfikują przez `pnpm notices:check`,
że plik odpowiada zależnościom — po każdej zmianie w `Cargo.lock` lub `pnpm-lock.yaml` uruchom `pnpm notices`.

Stan 034: niemal wszystko to MIT, Apache-2.0, BSD, ISC, Zlib, Unicode. **MPL-2.0** w `cssparser`, `cssparser-macros`,
`dtoa-short`, `selectors` (przetwarzanie HTML w Tauri) oraz `option-ext` (przez `dirs`): copyleft na poziomie pliku —
używane bez modyfikacji wymagają jedynie wzmianki ze źródłem. **BSL-1.0** (`clipboard-win`, `error-code`) wymaga tekstu
wyłącznie przy redystrybucji kodu źródłowego; crate'y nie dołączają pliku licencji, więc widnieją na liście „bez pliku
licencji”.

## Weryfikacja (akceptacja)

| System | Co sprawdzić | Stan 034 |
|---|---|---|
| macOS | Otworzyć `.dmg`, przeciągnąć aplikację do Aplikacji, uruchomić (niepodpisana: prawy przycisk → Otwórz); pisanie w edytorze, zapytanie działa, O programie pokazuje wersję; usunąć aplikację | **otwarte** — nie zbudowano pakietu ani nie postawiono tagu |
| Windows | Zainstalować `-setup.exe` bez praw admina, uruchomić, odinstalować; powtórzyć dla `.msi` | **otwarte** |
| Linux | Zainstalować `.deb` (`apt install ./…deb`), uruchomić, usunąć; uruchomić AppImage | **otwarte** |

Sam workflow jeszcze nigdy nie ruszył: wywodzi się z `files-and-folders-tauri`, gdzie buduje pakiety; tutaj czeka na
pierwszy tag.
