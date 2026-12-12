<p align="center"><img src="public/icon.svg" width="112" alt=""></p>

<h1 align="center">Schema Commander</h1>

<p align="center"><b>Ein schneller, tastaturgesteuerter SQL-Client für macOS, Windows und Linux.</b></p>

> [English](README.md) · **[Deutsch](README-de.md)** · [Français](README-fr.md) · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

---

Gebaut mit [Tauri 2](https://tauri.app), Angular 22 (zoneless, Signals) und Rust. Der SQL-Editor ist
[editlicious](https://krocon.de/products/editlicious/), die Tabellen sind das [GuiExpert Table](https://gui.expert).

> Status: **frühe Entwicklung**. Verbindungen, ein SQL-Editor, ein Ergebnisgitter und Farbschemata funktionieren;
> Schema-Baum, Tabs, Bearbeiten und alles Weitere sind geplant – siehe
> [`docs/feature-analysis.md`](docs/feature-analysis.md) und [`prompts/README.md`](prompts/README.md).

## Was funktioniert

- Verbindungen zu PostgreSQL, MySQL/MariaDB, SQL Server, Oracle, ClickHouse, Trino/Presto, libSQL/Turso, Cloudflare D1,
  Firebird, BigQuery, Snowflake, Db2, DuckDB und SQLite-Dateien: Profile in Ordnern mit Farbmarken, Passwörter nur im
  Schlüsselbund des Betriebssystems; eine Demo-Datenbank im Speicher zum Ausprobieren.
  Server, die das PostgreSQL-Protokoll sprechen, laufen als PostgreSQL-Verbindung – getestet mit CockroachDB,
  TimescaleDB und YugabyteDB: Die App erkennt, wer antwortet, und passt sich an (Abbruch, Transaktionszustand, Katalog).
  Oracle funktioniert ohne Oracle-Client (ein reiner Rust-Treiber): verbinden über Host, Port und Service-Name;
  ausführen, blättern, filtern, bearbeiten und suchen. Ausführungspläne, Server-Monitor, Rechte und Strukturbearbeitung
  gibt es für Oracle noch nicht, und das Abbrechen einer Anweisung schließt ihre Sitzung.
  DuckDB ist eingebaut: eine `.duckdb`-Datei öffnen oder `:memory:`, um Parquet-, CSV- und JSON-Dateien direkt vor Ort
  abzufragen (`SELECT * FROM 'sales.parquet'`); nichts wird heruntergeladen, Erweiterungen werden nie von selbst geladen.
  ClickHouse dient zum Lesen und Analysieren: ausführen, blättern, filtern, suchen, abbrechen – über die HTTP-Schnittstelle.
  Zeilen im Gitter bearbeiten, Dateien importieren und Tabellen kopieren werden dafür nicht angeboten (es hat keine
  Transaktionen und keine eindeutigen Schlüssel).
  Trino (und Presto, das dasselbe Protokoll spricht) ebenso: eine Verbindung je Katalog über HTTP; ausführen, blättern,
  filtern, suchen, abbrechen, eine rein lesende Sitzung. Der Katalog nennt keine Schlüssel, daher werden Zeilen im
  Gitter nicht bearbeitet; Passwörter werden nur über TLS gesendet.
  libSQL (ein `sqld`-Server oder eine Turso-Datenbank) ist SQLite über das Netzwerk: alles, was die App mit einer
  SQLite-Datei kann, außer der Dateikopie als Sicherung. Die Adresse `libsql://…?authToken=…` einfügen oder den Benutzer
  leer lassen und das Token als Passwort angeben. Eine offene Transaktion bleibt am Leben, während man nachdenkt; eine
  Anweisung lässt sich auf dem Server nicht abbrechen.
  Cloudflare D1 wird über die Cloudflare-API erreicht (Account-ID, Datenbank-ID, API-Token): ausführen, blättern,
  filtern und suchen im SQLite-Dialekt. Über diese API gibt es keine Transaktionen, daher werden Zeilen im Gitter nicht
  bearbeitet. Nach Cloudflares Dokumentation geschrieben und noch nicht gegen ein echtes Konto gelaufen.
  Firebird (5; reiner Rust-Treiber, keine Client-Bibliothek): verbinden über Host und Pfad oder Alias der Datenbank;
  ausführen, abbrechen, blättern, filtern, Zeilen bearbeiten, suchen, Transaktionen. Ausführungspläne, Server-Monitor,
  Rechte, Strukturbearbeitung und das Statement einer Tabelle gibt es für Firebird noch nicht.
  BigQuery wird über Googles API mit der Schlüsseldatei eines Dienstkontos erreicht: ausführen, abbrechen, blättern,
  filtern und suchen; Zeilen werden nicht bearbeitet. Kosten im Blick behalten: eine Tabellen-Ansicht liest dort die
  gesamte Tabelle. Nur gegen den Emulator geprüft, nicht gegen Google.
  Snowflake wird über seine SQL-API mit einem Programmatic Access Token oder einem Schlüsselpaar erreicht: ausführen,
  abbrechen, blättern, filtern und suchen mit dem Standard-Warehouse und der Standard-Rolle des Benutzers; Zeilen werden
  nicht bearbeitet. Nach Snowflakes Dokumentation geschrieben und noch nicht gegen ein echtes Konto gelaufen.
  Db2 (für Linux, UNIX und Windows) wird über einen reinen Rust-Treiber erreicht, kein IBM-Client nötig: ausführen,
  abbrechen, blättern, filtern und suchen; jede Anweisung wird sofort committet, Zeilen werden nicht bearbeitet. Nach
  dem Treiber-Quelltext und IBMs Dokumentation geschrieben und nie gegen einen Server gelaufen
- Abfrage-Tabs, jeder mit eigener Verbindung und eigenem Ergebnis. Nichts fragt je „Speichern?“: Jeder Text wird einen
  Augenblick nach dem Tippen gesichert und ist nach einem Neustart oder Absturz wieder da; `.sql`-Dateien behalten ihre
  Kodierung
- SQL-Editor mit Syntaxhervorhebung; <kbd>Ctrl/⌘</kbd>+<kbd>Enter</kbd> führt die Auswahl oder die Anweisung unter dem
  Cursor aus, <kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> das ganze Skript – zerlegt nach den Regeln der
  Datenbank (Dollar-Quoting, `DELIMITER`, `GO`), ein Ergebnis-Tab je Anweisung, Meldungen mit Laufzeiten
- Abbrechen (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) beendet eine Anweisung auf dem Server und behält die Sitzung; optionales
  Zeitlimit
- Ergebnisgitter mit virtuellem Scrollen, sortierbaren und skalierbaren Spalten
- 17 Farbschemata (dark, light, One Dark, Solarized Light, Matrix, Amber …), fest oder dem System folgend – und eigene:
  ein Live-Editor für jede Farbe mit Kontrasthinweisen, Import und Export ([docs/de/themes.md](docs/de/themes.md))
- Editor und Gitter folgen jedem Farbschema
- Jede Funktion ist eine Aktion: Befehlspalette (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>), eine Tastaturbelegung
  je Betriebssystem und ein Editor für eigene Kürzel (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>)
- Geteilte Ansicht: zwei Tab-Gruppen nebeneinander oder übereinander, jeder Tab auf seiner eigenen Verbindung; das
  Ergebnis unter oder neben dem Editor, ausgeblendet oder maximiert; die Seitenleiste zeigt Verbindungen und Schema oder
  den Verlauf; ein Zen-Modus
- Tabellen als Tabellen: eine öffnen und mit Bedingungen filtern (Spalte, Operator, Wert – immer gebunden, nie in das
  SQL geschrieben), per Klick auf einen Spaltenkopf sortieren, eine Bedingung aus der Zelle unter dem Cursor hinzufügen
  (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>E</kbd>); der Filter einer Tabelle wird gemerkt. Jedes andere
  Ergebnis wird im Ergebnisspeicher des Backends gefiltert und sortiert, ohne die Abfrage erneut auszuführen
- Daten bearbeiten: Zellen einer Tabelle ändern (<kbd>F2</kbd> oder Doppelklick; NULL und Default griffbereit) – während
  des Tippens wird nichts gesendet. Änderungen werden gesammelt und farbig angezeigt, lassen sich rückgängig machen, als
  SQL vorab prüfen und mit <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd> gemeinsam in einer Transaktion schreiben: alle Zeilen oder
  keine, Werte gebunden, und eine zwischenzeitlich von jemand anderem geänderte Zeile wird gemeldet statt überschrieben
- Auch ganze Zeilen: Zeile hinzufügen (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>), Zeilen duplizieren, Zeilen zum
  Löschen markieren (<kbd>Ctrl/⌘</kbd>+<kbd>⌫</kbd>), einen Zellblock aus einer Tabellenkalkulation einfügen
  (<kbd>Ctrl/⌘</kbd>+<kbd>V</kbd> im Gitter – über die Zeilen unter dem Cursor und weiter in neue Zeilen), nach unten
  ausfüllen (<kbd>Ctrl/⌘</kbd>+<kbd>D</kbd>). Alles wird zusammen geschrieben: erst Löschen, dann Ändern, dann Einfügen
- Eine Zeile als Formular neben dem Gitter (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>L</kbd>): jede Spalte
  eine Zeile, nach Spaltennamen filtern, durch die Zeilen blättern, markierte Zeilen nebeneinander mit den Unterschieden
- Ergebnisse eines Skripts als Unter-Tabs mit Titel und Zeilenzahl; ein Ergebnis anpinnen, damit der nächste Lauf es
  behält, in einen eigenen Tab auslagern und zwei Ergebnisse vergleichen (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>B</kbd>; erneut ausführen und vergleichen: <kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>Y</kbd>) nach Schlüsselspalten oder Position, mit Toleranzen – in Rust berechnet, auch für
  Millionen Zeilen
- Ein Diagramm des Ergebnisses (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>T</kbd>): Linien über die Zeit,
  Balken, Streudiagramme – aus den Spaltentypen vorgeschlagen, gruppiert und aggregiert, mit Zoom, Tooltip und Legende;
  Millionen Punkte werden in Rust ausgedünnt, ohne eine Spitze zu verlieren; Export als SVG
- Die Struktur einer Tabelle als Formular bearbeiten – Spalten, Indizes, Fremdschlüssel, Checks – mit Anzeige der
  Anweisungen vor dem Ausführen, markierten Schritten mit möglichem Datenverlust und einer Transaktion, wo die Datenbank
  es zulässt; neue Tabelle, duplizieren, leeren, löschen; die Definition einer View oder Routine öffnet sich als
  ersetzende Anweisung
- Sichern und Wiederherstellen mit den Werkzeugen der Datenbank (`pg_dump`, `pg_restore`, `psql`, `mysqldump`, `mysql`)
  – auf dem Rechner gefunden, ohne Shell gestartet, das Passwort nie als Argument; Kopie einer SQLite-Datei; und ein
  einfacher SQL-Export, wo es kein Werkzeug gibt
- Tabellen von einer Verbindung in eine andere kopieren, auch datenbankübergreifend (PostgreSQL → MySQL, SQL Server,
  SQLite …): als Strom ohne Zwischendatei, Typen abgebildet mit jedem Verlust vorab benannt, Tabellen in der Reihenfolge
  ihrer Fremdschlüssel
- Ausführungspläne (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>X</kbd>) als Baumtabelle für jede Datenbank:
  geschätzte und tatsächliche Zeilen, Eigen- und Gesamtzeit, Kosten – teure Operationen und Fehlschätzungen stechen
  hervor. „Mit Ausführung“ führt die Anweisung in einer Transaktion aus, die zurückgerollt wird
- Zwei Schemata vergleichen (oder ein Schema mit einem gespeicherten Schnappschuss): was nur auf einer Seite existiert,
  was abweicht, beide Definitionen nebeneinander – und ein Migrationsskript als Vorschlag in einem Tab, bei dem jeder
  Schritt mit möglichem Datenverlust auskommentiert ist
- ER-Diagramm eines Schemas oder einer Tabelle mit ihren Nachbarn: selbstständig angeordnet, Tabellen verschiebbar,
  Zoom, Suche, drei Detailstufen; dasselbe als Listen daneben; Export als SVG, Mermaid oder DBML
- Testdaten: eine Tabelle mit plausiblen Zeilen füllen – ein Generator je Spalte, vorgeschlagen aus Typen, Schlüsseln
  und Namen; derselbe Startwert erzeugt dieselben Zeilen; eindeutige Spalten und Fremdschlüssel werden eingehalten;
  direkt als Job in die Tabelle oder als CSV-Datei bzw. INSERT-Skript
- KI-Steuerung über MCP (standardmäßig aus): ein Assistent auf demselben Rechner liest die Struktur, führt lesende
  Abfragen innerhalb von Grenzen aus und schlägt Anweisungen vor, die du bestätigst – je Verbindung, mit Protokoll jedes
  Aufrufs ([docs/de/mcp.md](docs/de/mcp.md))
- Benutzer und Rechte: Benutzer, Rollen und Mitgliedschaften, was jeder darf und über welche Rolle, eine Matrix aus
  Tabellen × Rechten; Änderungen werden gesammelt, als Anweisungen mit markierten Risiken gezeigt und erst nach Rückfrage
  ausgeführt – ein Passwort wird nie angezeigt und landet nie im Verlauf
- Server-Monitor: Sitzungen und laufende Anweisungen, wer wen blockiert, einige Kennzahlen; liest im Sekundentakt neu,
  bricht eine Anweisung ab oder beendet eine Sitzung nach Rückfrage
- Suche auf dem Server (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>): wo steht ein Text – in den Zeilen
  aller Tabellen (nacheinander, mit Treffer- und Zeitlimit, Text immer gebunden) und in den Definitionen von Views,
  Routinen, Triggern, Checks und Defaults; ein Treffer öffnet die Tabelle gefiltert oder die Definition
- Eine Datei in eine Tabelle importieren: CSV/TSV, JSON oder NDJSON (auch gzip, jede gängige Kodierung), als Strom
  gelesen. Der Dialog zeigt den Anfang der Datei so, wie sie gelesen wird, ordnet Spalten über Namen zu, schlägt ein
  `CREATE TABLE` für eine neue Tabelle vor und schreibt mit gebundenen Werten – alles oder nichts, oder blockweise mit
  den abgelehnten Zeilen in einer Fehlerdatei
- Fremdschlüsseln in einer Tabelle folgen: <kbd>F4</kbd> auf `customer_id = 42` zeigt den Kunden (im selben Tab, in
  einem neuen oder als Schnellblick mit <kbd>Shift</kbd>+<kbd>F4</kbd>); <kbd>Alt</kbd>+<kbd>F7</kbd> listet die Tabellen
  auf, die auf die Zeile verweisen, samt Anzahl. Mehrere markierte Zeilen auf einmal, zusammengesetzte Schlüssel, ein
  Pfad mit Zurück und Vorwärts (<kbd>Alt</kbd>+<kbd>←/→</kbd>) und eigene Beziehungen, wo die Datenbank keine definiert
- Breite Ergebnisse: Spalten links fixieren, ausblenden, verschieben (Ziehen oder
  <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←/→</kbd>), Breiten anpassen; die Spaltenliste (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>C</kbd>) findet eine von 500 Spalten nach Namen. Das Layout wird je Tabelle gemerkt
- Suche im Ergebnis (<kbd>Ctrl/⌘</kbd>+<kbd>F</kbd> im Gitter): Text, ganzes Wort, regulärer Ausdruck, eine Spalte – im
  Backend durchsucht, erste Treffer sofort, <kbd>F3</kbd> von Treffer zu Treffer; gehe zu Zeile
  (<kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>), nächster anderer Wert (<kbd>Alt</kbd>+<kbd>↓</kbd>), nächstes NULL
- Kennzahlen der Auswahl: Zellen markieren und die Statuszeile zeigt Anzahl, Summe, Mittelwert, kleinsten und größten
  Wert – exakt im Backend summiert (eine `NUMERIC(38,10)`-Summe stimmt bis zur letzten Stelle), für Daten die Spanne,
  für Text die Längen; ein Klick kopiert eine Kennzahl. „Spalte zusammenfassen“ (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>A</kbd>) ergänzt die zehn häufigsten Werte
- Werte-Panel (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>V</kbd>): der ganze Wert der Zelle unter dem Cursor
  neben dem Gitter – langer Text, formatiertes JSON und XML (ohne eine Ziffer zu verändern), Binärdaten als Hex oder
  Bild, Zahlen hexadezimal und binär, Zeitpunkte in UTC. 50 MB in einer Zelle bleiben benutzbar; ein Wert wird vom
  Backend vollständig kopiert oder gespeichert
- Parameter: `WHERE customer_id = :kunde AND id IN (:ids)` fragt beim Ausführen nach den Werten, merkt sie je Tab und
  sendet sie gebunden – ein Wert wird nie Teil des SQL-Texts. `:name`, `${name}`, `?`, `$1` …, je Verbindung einstellbar;
  erneut ausführen mit denselben Werten per <kbd>Ctrl/⌘</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>
- Gespeicherte Abfragen: schlichte `.sql`-Dateien in einem Ordner deiner Wahl (mit Git teilbar, überall bearbeitbar),
  mit Name, Beschreibung und Tags im Kopfkommentar; eine Seitenleisten-Ansicht mit Ordnern, Suche über Namen und Texte
  und Vorschau; `q:` in „Gehe zu allem“. Snippets: `sel` + <kbd>Tab</kbd> wird zu einer Anweisung mit Platzhaltern zum
  Durchtabben – ein Satz je Datenbank sowie eigene
- SQL formatieren (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>): die Auswahl, die Anweisung unter dem Cursor oder das
  ganze Skript, als ein Undo-Schritt; Groß-/Kleinschreibung von Schlüsselwörtern, Einrückung, Zeilenbreite, Kommas und
  `AND`/`OR` sind Einstellungen mit Live-Vorschau. Zeichenketten, Kommentare und gequotete Namen werden nie angerührt –
  der Formatierer prüft jedes Ergebnis gegen die Tokens deines Texts und lässt ihn unverändert, wenn sie abweichen.
  Außerdem: zu einer Zeile zusammenfügen, Schlüsselwörter groß oder klein, Zeilenkommentar umschalten
  (<kbd>Ctrl/⌘</kbd>+<kbd>/</kbd>)
- Fehler dort, wo sie entstehen: die von der Datenbank genannte Stelle wird im Editor unterstrichen und der Cursor
  springt dorthin; Code, Detail und Hinweis des Servers stehen separat; die laufende Anweisung ist hervorgehoben
- Vervollständigung, die das Schema kennt: Tabellen nach `FROM`, Spalten eines Alias nach `o.`, die Join-Bedingung aus
  einem Fremdschlüssel nach `JOIN`, Schlüsselwörter und Typen je Datenbank
- Gehe zu allem (<kbd>Ctrl/⌘</kbd>+<kbd>P</kbd>): wenige Buchstaben finden eine Tabelle, View, Routine, Spalte, einen
  offenen Tab oder eine Verbindung über alle Schemata – nach Wortanfängen (`ord_it`), mit Tippfehlern, nach Rangfolge
- Objekt-Details für jede Tabelle, View, Routine, Sequenz und jeden Typ: Spalten, Indizes, Constraints, Beziehungen,
  Rechte, Statistiken – und das DDL zum Lesen, Kopieren oder Öffnen in einem Tab
- Eine Menüleiste (nativ unter macOS, vom Fenster gezeichnet unter Windows und Linux) und Kontextmenüs auf Tabs,
  Ergebnissen und Verbindungen – alle aus denselben Aktionen gebaut, mit ihren aktuellen Kürzeln
- Englisch, Deutsch, Französisch, Spanisch, Polnisch und Russisch, mit automatischer Erkennung der Systemsprache und zur
  Laufzeit umschaltbar; ein Einstellungsdialog mit Suche, Zurücksetzen je Wert, Export und Import
  (<kbd>Ctrl/⌘</kbd>+<kbd>,</kbd>)
- Layout, Tab-Gruppen, Cursor-Positionen, Farbschema und Fensterposition überleben einen Neustart

## Releases

Pakete für macOS, Windows und Linux liegen auf der
[Releases-Seite](https://github.com/krocon/schema-commander/releases). Sie werden über einen GitHub-Workflow aus einem
Tag gebaut ([docs/de/release.md](docs/de/release.md)). Die macOS-App ist mit einer Apple Developer ID signiert und von
Apple notarisiert. Die Windows-Installer sind noch nicht signiert: SmartScreen → Weitere Informationen → Trotzdem
ausführen. Jedes Paket enthält `THIRD-PARTY-NOTICES.txt` mit den Lizenzen aller enthaltenen Teile; *Hilfe → Über Schema
Commander* zeigt sie zusammen mit Version und Build.

*Hilfe → Nach Updates suchen …* fragt GitHub nach dem neuesten Release und meldet eine neuere Version (die App prüft
auch beim Start selbsttätig, höchstens einmal am Tag – eine Einstellung schaltet das ab). Nichts über dich wird
gesendet, nichts geladen oder installiert: Der Dialog öffnet die Download-Seite in deinem Browser.

## Website

Die Produktseite liegt in [`site/`](site/README.md): statische Seiten ohne externe Anfragen. `node site/build.mjs`
schreibt die Kürzeltabelle, die Farbschemata und das Icon aus diesem Repository hinein.

## Entwicklung

```bash
pnpm install
pnpm tauri dev      # App mit Hot Reload (Angular auf Port 1460)
pnpm check          # Kontrast, Format, Lint, Tests, Build, cargo fmt/clippy/test
```

Voraussetzungen: Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.98.1 und die
[Tauri-Voraussetzungen](https://tauri.app/start/prerequisites/) deines Betriebssystems.

Regeln und Aufbau für Mitwirkende (und KI-Assistenten): [`CLAUDE.md`](CLAUDE.md),
[`docs/best-practices.md`](docs/best-practices.md), [`docs/de/architecture.md`](docs/de/architecture.md).

## Dokumentation

- [Architektur](docs/de/architecture.md)
- [Farben und Farbschemata](docs/de/themes.md)
- [KI-Steuerung über MCP](docs/de/mcp.md)
- [Release und Verteilung](docs/de/release.md)
- [Entwickler-Richtlinien (`CLAUDE.md`)](CLAUDE.md)
- [Best Practices](docs/best-practices.md)

## Lizenz

MIT © 2026 Marc Kronberg
