import type { McpTexts } from './mcp-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const MCP_PL: McpTexts = {
  title: 'Sterowanie AI (MCP)',
  intro:
    'Asystent AI na tym komputerze (Claude Code i inne) może odczytywać strukturę Twoich baz danych, wykonywać zapytania odczytujące i proponować instrukcje – tylko gdy ta funkcja jest włączona i wyłącznie w zakresie dozwolonym poniżej.',
  leaves:
    'Wszystko, co asystent odczyta, trafia do niego, a tym samym do jego dostawcy. Zezwalaj tylko na dane, które mogą opuścić ten komputer.',
  enabled: 'Sterowanie AI jest włączone',
  off: 'Wyłączone: żaden port nie nasłuchuje, żaden asystent nie ma dostępu do tej aplikacji.',
  running:
    'Włączone. Połączyć mogą się wyłącznie programy na tym komputerze, które mają dostęp do Twoich plików.',
  connected: (n) =>
    n === 0
      ? 'Brak połączonych asystentów'
      : n === 1
        ? '1 połączony asystent'
        : `${n} połączonych asystentów`,
  disconnect: 'Rozłącz',
  badge: (n) => (n === 1 ? 'AI połączone' : `AI połączone (${n})`),
  badgeHint: 'Asystent AI jest połączony. Otwórz sterowanie AI.',
  setup: 'Konfiguracja asystenta',
  sidecar: 'Program serwera MCP',
  sidecarMissing:
    'Nie znaleziono programu obok aplikacji. W środowisku deweloperskim: pnpm mcp:dev.',
  copyCommand: 'Kopiuj polecenie dla Claude Code',
  copyConfig: 'Kopiuj wpis do pliku konfiguracyjnego',
  copied: 'Skopiowano.',
  test: 'Testuj połączenie',
  testing: 'Testowanie…',
  testOk: (server, version, tools) =>
    `Działa: ${server} ${version}, ${tools} ${pl(tools, 'narzędzie', 'narzędzia', 'narzędzi')}, a aplikacja odpowiedziała.`,
  testFailed: (step, code) => `Niepowodzenie na etapie „${step}”: ${code}`,
  steps: {
    start: 'uruchamianie programu',
    initialize: 'uzgadnianie połączenia',
    tools: 'pobieranie listy narzędzi',
    app: 'zapytanie do aplikacji',
  },
  limits: 'Co może opuścić komputer',
  structureOnly: 'Tylko struktura, nigdy dane',
  maxRows: 'Wiersze na odpowiedź',
  maxChars: 'Znaki na odpowiedź',
  exclude: 'Ukryj kolumny wyników, których nazwa zawiera',
  excludeHint:
    'Jedno wyrażenie w wierszu. Zawsze ukrywane: password, passwd, pwd, secret, token, api_key, private_key, credential. Działa na podstawie nazwy kolumny w wyniku: zapytanie zmieniające jej nazwę omija to ograniczenie. Dla danych, które nie mogą opuścić komputera, ustaw „tylko struktura”.',
  access: 'Uprawnienia asystenta dla poszczególnych połączeń',
  defaultAccess: 'Połączenia bez ochrony',
  connection: 'Połączenie',
  level: 'Dostęp',
  levels: {
    off: 'wyłączony',
    schema: 'tylko struktura',
    read: 'zapytania odczytujące',
    write: 'zapis jako propozycja',
  },
  byDefault: (level) => `domyślnie (${level})`,
  protectedHint: 'chronione: wyłączone, chyba że ustawisz inaczej',
  log: 'Dziennik',
  logHint:
    'Każde wywołanie asystenta od uruchomienia aplikacji. Przechowywane wyłącznie w pamięci.',
  logEmpty: 'Brak wywołań.',
  clearLog: 'Wyczyść dziennik',
  columns: {
    time: 'Czas',
    tool: 'Narzędzie',
    connection: 'Połączenie',
    statement: 'Instrukcja',
    rows: 'Wiersze',
    outcome: 'Wynik',
  },
  ok: 'ok',
  close: 'Zamknij',
  proposalTitle: 'Asystent AI proponuje instrukcję',
  proposalWrites: 'Ta instrukcja zmienia dane lub strukturę.',
  proposalReads: 'Ta instrukcja tylko odczytuje.',
  proposalOn: (connection) => `W: ${connection}`,
  proposalReason: 'Jego uzasadnienie, jego własnymi słowami',
  proposalNote:
    'Przeczytaj samą instrukcję: uzasadnienie to tylko słowa asystenta, a nie to, co instrukcja rzeczywiście robi. Wykona się jak wpisana przez Ciebie, z zachowaniem zabezpieczeń połączenia.',
  proposalDangerous: 'Ta instrukcja niszczy dane lub nadaje uprawnienia (DROP, TRUNCATE, GRANT…).',
  proposalLines: (n) => `${n} ${pl(n, 'wiersz', 'wiersze', 'wierszy')} – przeczytaj do końca.`,
  proposalExpired: 'Asystent nie czeka już na tę propozycję: nie została wykonana.',
  run: 'Uruchom',
  toTab: 'Tylko otwórz w karcie',
  decline: 'Odrzuć',
  unknownConnection: 'to połączenie nie jest już znane',
};
