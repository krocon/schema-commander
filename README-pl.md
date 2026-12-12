<p align="center"><img src="public/icon.svg" width="112" alt=""></p>

<h1 align="center">Schema Commander</h1>

<p align="center"><b>Szybki, sterowany klawiaturą klient SQL dla macOS, Windows i Linux.</b></p>

> [English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · [Español](README-es.md) · **[Polski](README-pl.md)** · [Русский](README-ru.md)

---

Zbudowany w oparciu o [Tauri 2](https://tauri.app), Angular 22 (bez Zone.js, Signals) oraz Rust. Edytorem SQL jest
[editlicious](https://krocon.de/products/editlicious/), a tabele oparte są na [GuiExpert Table](https://gui.expert).

> Status: **wczesny rozwój**. Połączenia, edytor SQL, siatka wyników i motywy kolorystyczne już działają; drzewo
> schematu, karty, edycja i pozostałe funkcje są zaplanowane — zob.
> [`docs/feature-analysis.md`](docs/feature-analysis.md) oraz [`prompts/README.md`](prompts/README.md).

## Co już działa

- Połączenia z PostgreSQL, MySQL/MariaDB, SQL Server, Oracle, ClickHouse, Trino/Presto, libSQL/Turso, Cloudflare D1,
  Firebird, BigQuery, Snowflake, Db2, DuckDB oraz plikami SQLite: profile w folderach z kolorowymi znacznikami, hasła
  wyłącznie w pęku kluczy systemu operacyjnego; wbudowana baza demonstracyjna w pamięci do szybkiego wypróbowania.
  Serwery mówiące protokołem PostgreSQL działają jako połączenia PostgreSQL — sprawdzone z CockroachDB, TimescaleDB i
  YugabyteDB: aplikacja rozpoznaje, kto odpowiada, i dostosowuje się (anulowanie, stan transakcji, katalog).
  Oracle działa bez klienta Oracle (sterownik w czystym Ruście): połączenie przez host, port i nazwę usługi;
  wykonywanie, przeglądanie, filtrowanie, edycja i wyszukiwanie. Plany wykonania, monitor serwera, uprawnienia i edycja
  struktury nie są jeszcze dostępne dla Oracle, a przerwanie zapytania zamyka jego sesję.
  DuckDB jest wbudowany: otwórz plik `.duckdb` lub `:memory:`, aby odpytywać pliki Parquet, CSV i JSON bezpośrednio na
  miejscu (`SELECT * FROM 'sales.parquet'`); nic nie jest pobierane, rozszerzenia nigdy nie ładują się samoczynnie.
  ClickHouse służy do odczytu i analizy: wykonywanie, przeglądanie, filtrowanie, wyszukiwanie, anulowanie — przez
  interfejs HTTP. Edycja wierszy w siatce, import plików i kopiowanie tabel nie są oferowane (brak transakcji i
  unikalnych kluczy).
  Trino (oraz Presto, które używa tego samego protokołu) podobnie: jedno połączenie na katalog przez HTTP; wykonywanie,
  przeglądanie, filtrowanie, wyszukiwanie, anulowanie, sesja tylko do odczytu. Katalog nie wskazuje kluczy, więc wiersze
  nie są edytowane w siatce; hasło wysyłane jest wyłącznie po TLS.
  libSQL (serwer `sqld` lub baza Turso) to SQLite przez sieć: wszystko, co aplikacja robi z plikiem SQLite, oprócz kopii
  pliku jako backupu. Wklej adres `libsql://…?authToken=…` albo zostaw puste pole użytkownika i podaj token jako hasło.
  Otwarta transakcja jest podtrzymywana, gdy się zastanawiasz; zapytania nie można zatrzymać na serwerze.
  Cloudflare D1 działa przez API Cloudflare (account ID, database ID, token API): wykonywanie, przeglądanie, filtrowanie
  i wyszukiwanie w dialekcie SQLite. To API nie ma transakcji, więc wiersze nie są edytowane w siatce. Napisane na
  podstawie dokumentacji Cloudflare i jeszcze nieuruchamiane przeciwko prawdziwemu kontu.
  Firebird (5; sterownik w czystym Ruście, bez biblioteki klienta): połączenie przez host oraz ścieżkę lub alias bazy;
  wykonywanie, anulowanie, przeglądanie, filtrowanie, edycja wierszy, wyszukiwanie, transakcje. Plany, monitor serwera,
  uprawnienia, edycja struktury i DDL tabeli nie są jeszcze dostępne dla Firebirda.
  BigQuery działa przez API Google z plikiem klucza konta usługi: wykonywanie, anulowanie, przeglądanie, filtrowanie i
  wyszukiwanie; bez edycji wierszy. Pamiętaj o kosztach: widok tabeli odczytuje całą tabelę. Sprawdzone wyłącznie wobec
  emulatora, nie wobec Google.
  Snowflake działa przez SQL API z tokenem dostępu programowego lub parą kluczy: wykonywanie, anulowanie, przeglądanie,
  filtrowanie i wyszukiwanie z domyślnym warehouse i rolą użytkownika; bez edycji wierszy. Napisane na podstawie
  dokumentacji Snowflake i jeszcze nieuruchamiane przeciwko prawdziwemu kontu.
  Db2 (dla Linux, UNIX i Windows) korzysta ze sterownika w czystym Ruście bez klienta IBM: wykonywanie, anulowanie,
  przeglądanie, filtrowanie i wyszukiwanie; każda instrukcja jest automatycznie zatwierdzana, bez edycji wierszy.
  Napisane na podstawie źródeł sterownika i dokumentacji IBM, nigdy nieuruchamiane przeciwko serwerowi
- Karty zapytań, każda z własnym połączeniem i wynikiem. Nic nigdy nie pyta „zapisać?”: każdy tekst jest zabezpieczany
  chwilę po wpisaniu i wraca po restarcie lub awarii; pliki `.sql` zachowują swoje kodowanie
- Edytor SQL z podświetlaniem składni; <kbd>Ctrl/⌘</kbd>+<kbd>Enter</kbd> uruchamia zaznaczenie lub instrukcję pod
  kursorem, <kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> cały skrypt — dzielony według reguł bazy danych (dollar
  quoting, `DELIMITER`, `GO`), jedna karta wyniku na instrukcję, komunikaty z czasami wykonania
- Anulowanie (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) kończy instrukcję na serwerze z zachowaniem sesji; opcjonalny limit czasu
- Siatka wyników z wirtualnym przewijaniem, sortowalnymi kolumnami i zmianą ich szerokości
- 17 motywów kolorystycznych (dark, light, One Dark, Solarized Light, Matrix, Amber …), na stałe lub zgodnie z systemem
  — oraz własne: edytor na żywo dla każdego koloru z podpowiedziami kontrastu, importem i eksportem
  ([docs/pl/themes.md](docs/pl/themes.md))
- Edytor i siatka podążają za każdym motywem
- Każda funkcja to akcja: paleta poleceń (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>), mapa klawiszy dla każdego
  systemu i edytor własnych skrótów (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>)
- Podzielony widok: dwie grupy kart obok siebie lub jedna nad drugą, każda karta na własnym połączeniu; wynik pod lub
  obok edytora, ukryty albo zmaksymalizowany; panel boczny pokazuje połączenia i schemat albo historię; tryb zen
- Tabele jak tabele: otwórz tabelę i filtruj ją warunkami (kolumna, operator, wartość — zawsze bindowane, nigdy
  niewpisywane do SQL), sortuj kliknięciem nagłówka kolumny, dodaj warunek z komórki pod kursorem
  (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>E</kbd>); filtr tabeli jest zapamiętywany. Każdy inny wynik jest
  filtrowany i sortowany w magazynie backendu bez ponownego uruchamiania zapytania
- Edycja danych: zmieniaj komórki tabeli (<kbd>F2</kbd> lub podwójne kliknięcie; NULL i wartość domyślna pod ręką) — nic
  nie jest wysyłane podczas pisania. Zmiany są zbierane i wyróżniane kolorem, można je cofać, podejrzeć jako SQL i
  zapisać razem w jednej transakcji przez <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>: wszystkie wiersze albo żaden, wartości
  bindowane, a wiersz zmieniony w międzyczasie przez kogoś innego zostaje zgłoszony zamiast nadpisany
- Również całe wiersze: dodawanie wiersza (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>), duplikowanie wierszy,
  oznaczanie do usunięcia (<kbd>Ctrl/⌘</kbd>+<kbd>⌫</kbd>), wklejanie bloku komórek z arkusza kalkulacyjnego
  (<kbd>Ctrl/⌘</kbd>+<kbd>V</kbd> w siatce — nad wierszami pod kursorem i dalej w nowe wiersze), wypełnianie w dół
  (<kbd>Ctrl/⌘</kbd>+<kbd>D</kbd>). Wszystko zapisywane jest razem: najpierw usunięcia, potem zmiany, na końcu wstawienia
- Wiersz jako formularz obok siatki (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>L</kbd>): każda kolumna w
  osobnej linii, filtrowanie po nazwie kolumny, przechodzenie między wierszami, zaznaczone wiersze obok siebie z
  wyróżnieniem różnic
- Wyniki skryptu jako podkarty z tytułem i liczbą wierszy; przypnij wynik, aby kolejne uruchomienie go zachowało, przenieś
  do osobnej karty i porównaj dwa wyniki (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>B</kbd>; uruchom ponownie
  i porównaj: <kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>Y</kbd>) według kolumn klucza lub pozycji, z
  tolerancjami — obliczane w Ruście także dla milionów wierszy
- Wykres z wyniku (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>T</kbd>): linie w czasie, słupki, wykresy
  punktowe — proponowane na podstawie typów kolumn, grupowane i agregowane, z powiększaniem, podpowiedziami i legendą;
  miliony punktów są przerzedzane w Ruście bez utraty wartości szczytowych; eksport do SVG
- Edycja struktury tabeli w formularzu — kolumny, indeksy, klucze obce, ograniczenia CHECK — z podglądem instrukcji przed
  uruchomieniem, oznaczeniem kroków grożących utratą danych i jedną transakcją tam, gdzie baza na to pozwala; nowa
  tabela, duplikacja, czyszczenie, usuwanie; definicja widoku lub procedury otwiera się jako instrukcja zastępująca
- Kopie zapasowe i przywracanie za pomocą narzędzi bazy (`pg_dump`, `pg_restore`, `psql`, `mysqldump`, `mysql`) —
  wyszukiwane na komputerze, uruchamiane bez powłoki, hasło nigdy jako argument; kopia pliku SQLite; oraz prosty eksport
  SQL tam, gdzie brak dedykowanego narzędzia
- Kopiowanie tabel między połączeniami, także między różnymi silnikami (PostgreSQL → MySQL, SQL Server, SQLite …):
  strumieniowo bez pliku pośredniego, mapowanie typów z nazwaniem każdej ewentualnej straty przed uruchomieniem, tabele w
  kolejności kluczy obcych
- Plany wykonania (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>X</kbd>) jako tabela drzewiasta dla każdej bazy:
  szacowane i rzeczywiste wiersze, czas własny i łączny, koszt — kosztowne operacje i błędne estymacje od razu się
  wyróżniają. „Z wykonaniem” uruchamia instrukcję w transakcji wycofywanej przez rollback
- Porównywanie dwóch schematów (lub schematu z zapisaną migawką): co występuje tylko po jednej stronie, co się różni,
  obie definicje obok siebie — oraz skrypt migracyjny jako propozycja w karcie, z zakomentowanym każdym krokiem mogącym
  spowodować utratę danych
- Diagram ER schematu lub tabeli wraz z jej sąsiadami: automatyczny układ, przesuwanie tabel, powiększanie, wyszukiwanie,
  trzy poziomy szczegółowości; to samo w formie list obok; eksport do SVG, Mermaid lub DBML
- Dane testowe: wypełnij tabelę wiarygodnymi wierszami — generator dla każdej kolumny proponowany na podstawie typów,
  kluczy i nazw; to samo ziarno daje te same wiersze; uwzględniane są kolumny unikalne i klucze obce; bezpośrednio jako
  zadanie do tabeli albo jako plik CSV lub skrypt INSERT
- Sterowanie AI przez MCP (domyślnie wyłączone): asystent na tym samym komputerze czyta strukturę, uruchamia zapytania
  odczytu w wyznaczonych limitach i proponuje instrukcje do zatwierdzenia — osobno dla każdego połączenia, z dziennikiem
  każdego wywołania ([docs/pl/mcp.md](docs/pl/mcp.md))
- Użytkownicy i uprawnienia: użytkownicy, role i członkostwa, co kto może zrobić i przez jaką rolę, macierz tabele ×
  uprawnienia; zmiany są zbierane, prezentowane jako instrukcje z oznaczeniem ryzykownych kroków i wykonywane po
  potwierdzeniu — hasło nigdy nie jest wyświetlane ani zapisywane w historii
- Monitor serwera: sesje i uruchomione instrukcje, kto kogo blokuje, kluczowe statystyki; cykliczne odświeżanie,
  anulowanie zapytania lub kończenie sesji po potwierdzeniu
- Wyszukiwanie na serwerze (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>): gdzie występuje dany tekst —
  w wierszach wszystkich tabel (po kolei, z limitami trafień i czasu, tekst zawsze bindowany) oraz w definicjach widoków,
  procedur, wyzwalaczy, ograniczeń CHECK i wartości domyślnych; trafienie otwiera odfiltrowaną tabelę albo definicję
- Import pliku do tabeli: CSV/TSV, JSON lub NDJSON (również gzip, każde popularne kodowanie), czytany strumieniowo. Okno
  pokazuje początek pliku tak, jak jest odczytywany, mapuje kolumny po nazwie, proponuje `CREATE TABLE` dla nowej tabeli
  i zapisuje bindowanymi wartościami — wszystko albo nic, lub blokami z zapisem odrzuconych wierszy do pliku błędów
- Podążanie za kluczami obcymi w tabeli: <kbd>F4</kbd> na `customer_id = 42` pokazuje klienta (w tej samej karcie, w
  nowej albo w szybkim podglądzie przez <kbd>Shift</kbd>+<kbd>F4</kbd>); <kbd>Alt</kbd>+<kbd>F7</kbd> wypisuje tabele
  wskazujące na dany wiersz wraz z liczbą rekordów. Wiele zaznaczonych wierszy naraz, klucze złożone, historia wstecz i
  dalej (<kbd>Alt</kbd>+<kbd>←/→</kbd>) oraz własne relacje tam, gdzie baza ich nie definiuje
- Szerokie wyniki: przypinanie kolumn po lewej, ukrywanie, przesuwanie (przeciąganiem lub
  <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←/→</kbd>), dopasowanie szerokości; lista kolumn (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>C</kbd>) znajduje jedną z 500 kolumn po nazwie. Układ zapamiętywany jest dla każdej tabeli
- Wyszukiwanie w wyniku (<kbd>Ctrl/⌘</kbd>+<kbd>F</kbd> w siatce): tekst, całe słowo, wyrażenie regularne, pojedyncza
  kolumna — realizowane w backendzie, pierwsze trafienia natychmiast, <kbd>F3</kbd> skacze między trafieniami; przejdź do
  wiersza (<kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>), następna inna wartość (<kbd>Alt</kbd>+<kbd>↓</kbd>), następny NULL
- Statystyki zaznaczenia: zaznacz komórki, a pasek stanu pokaże liczbę, sumę, średnią, minimum i maksimum — sumowane
  dokładnie w backendzie (suma `NUMERIC(38,10)` jest dokładna co do ostatniej cyfry), dla dat rozpiętość, dla tekstu
  długości; kliknięcie kopiuje wartość. „Podsumuj kolumnę” (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>A</kbd>)
  dodaje dziesięć najczęstszych wartości
- Panel wartości (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>V</kbd>): pełna zawartość komórki pod kursorem
  obok siatki — długi tekst, sformatowany JSON i XML (bez zmiany ani jednej cyfry), dane binarne jako hex lub obraz,
  liczby szesnastkowo i binarnie, znaczniki czasu w UTC. 50 MB w jednej komórce pozostaje użyteczne; pełną wartość kopiuje
  lub zapisuje backend
- Parametry: `WHERE customer_id = :kunde AND id IN (:ids)` pyta o wartości przy uruchomieniu, pamięta je dla każdej karty
  i przesyła jako bindowane — wartość nigdy nie staje się częścią tekstu SQL. `:name`, `${name}`, `?`, `$1` …, ustawiane
  dla każdego połączenia; ponowne uruchomienie z tymi samymi wartościami przez
  <kbd>Ctrl/⌘</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>
- Zapisane zapytania: zwykłe pliki `.sql` w wybranym folderze (można współdzielić przez Git i edytować w dowolnym
  edytorze), z nazwą, opisem i tagami w komentarzu nagłówkowym; widok w panelu bocznym z folderami, wyszukiwaniem po
  nazwach i treści oraz podglądem; `q:` w „Przejdź do wszystkiego”. Snippety: `sel` + <kbd>Tab</kbd> rozwija się do
  instrukcji z polami do przełączania Tabem — zestaw dla każdej bazy oraz własne
- Formatowanie SQL (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>): zaznaczenie, instrukcja pod kursorem lub cały
  skrypt jako jeden krok cofania; wielkość liter słów kluczowych, wcięcia, szerokość linii, przecinki i `AND`/`OR` z
  podglądem na żywo. Literały napisowe, komentarze i cytowane nazwy nigdy nie są ruszane — formater sprawdza każdy wynik
  względem oryginalnych tokenów i nie zmienia tekstu, jeśli się różnią. Ponadto: łączenie w jedną linię, zamiana słów
  kluczowych na wielkie lub małe litery, przełączanie komentarza linii (<kbd>Ctrl/⌘</kbd>+<kbd>/</kbd>)
- Błędy dokładnie tam, gdzie powstają: miejsce wskazane przez bazę jest podkreślane w edytorze, a kursor od razu tam
  przeskakuje; kod, szczegół i podpowiedź serwera wyświetlane są osobno; bieżąca instrukcja jest podświetlona
- Podpowiadanie składni świadome schematu: tabele po `FROM`, kolumny aliasu po `o.`, warunek złączenia z klucza obcego
  po `JOIN`, słowa kluczowe i typy specyficzne dla bazy
- Przejdź do wszystkiego (<kbd>Ctrl/⌘</kbd>+<kbd>P</kbd>): kilka liter wystarcza, aby znaleźć tabelę, widok, procedurę,
  kolumnę, otwartą kartę lub połączenie we wszystkich schematach — po początkach słów (`ord_it`), z tolerancją literówek,
  posortowane według trafności
- Szczegóły obiektu dla każdej tabeli, widoku, procedury, sekwencji i typu: kolumny, indeksy, ograniczenia, relacje,
  uprawnienia, statystyki — oraz DDL do odczytu, skopiowania lub otwarcia w karcie
- Pasek menu (natywny na macOS, rysowany w oknie na Windows i Linux) oraz menu kontekstowe dla kart, wyników i połączeń
  — wszystkie zbudowane z tych samych akcji z aktualnymi skrótami
- Angielski, niemiecki, francuski, hiszpański, polski i rosyjski, z automatycznym wykrywaniem języka systemu i zmianą w
  locie; okno ustawień z wyszukiwaniem, resetowaniem pojedynczych wartości, eksportem i importem
  (<kbd>Ctrl/⌘</kbd>+<kbd>,</kbd>)
- Układ, grupy kart, pozycje kursora, motyw kolorystyczny i pozycja okna przetrwają restart

## Wydania

Pakiety dla macOS, Windows i Linux znajdują się na
[stronie wydań](https://github.com/krocon/schema-commander/releases). Buduje je workflow GitHub na podstawie tagu
([docs/pl/release.md](docs/pl/release.md)). Aplikacja dla macOS jest podpisana certyfikatem Apple Developer ID
i notaryzowana przez Apple. Instalatory dla Windows nie są jeszcze podpisane: SmartScreen → Więcej informacji → Uruchom
mimo to. Każdy pakiet zawiera plik `THIRD-PARTY-NOTICES.txt` z licencjami wszystkich składników; *Pomoc → O Schema
Commander* pokazuje go wraz z wersją i informacją o kompilacji.

*Pomoc → Sprawdź aktualizacje …* pyta GitHub o najnowsze wydanie i informuje, gdy dostępna jest nowsza wersja (aplikacja
sprawdza to także sama przy starcie, najwyżej raz dziennie — można to wyłączyć w ustawieniach). Nic o Tobie nie jest
wysyłane, nic nie jest pobierane ani instalowane: okno otwiera stronę pobierania w przeglądarce.

## Strona internetowa

Strona produktu znajduje się w [`site/`](site/README.md): statyczne strony bez zewnętrznych zapytań.
`node site/build.mjs` generuje w niej tabelę skrótów, motywy kolorystyczne oraz ikonę z tego repozytorium.

## Rozwój

```bash
pnpm install
pnpm tauri dev      # aplikacja z hot reload (Angular na porcie 1460)
pnpm check          # kontrast, format, lint, testy, build, cargo fmt/clippy/test
```

Wymagania: Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.98.1 oraz
[wymagania wstępne Tauri](https://tauri.app/start/prerequisites/) dla Twojego systemu.

Zasady i układ projektu dla współtwórców (i asystentów AI): [`CLAUDE.md`](CLAUDE.md),
[`docs/best-practices.md`](docs/best-practices.md), [`docs/pl/architecture.md`](docs/pl/architecture.md).

## Dokumentacja

- [Architektura](docs/pl/architecture.md)
- [Kolory i motywy kolorystyczne](docs/pl/themes.md)
- [Sterowanie AI przez MCP](docs/pl/mcp.md)
- [Wydania i dystrybucja](docs/pl/release.md)
- [Wytyczne dla programistów (`CLAUDE.md`)](CLAUDE.md)
- [Dobre praktyki](docs/best-practices.md)

## Licencja

MIT © 2026 Marc Kronberg
