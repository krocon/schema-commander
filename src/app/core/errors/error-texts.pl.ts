import type { Translation } from '../i18n/i18n';
import type { ERROR_EN } from './error-texts';

export const ERROR_PL: Translation<typeof ERROR_EN> = {
  invalid_query: 'Instrukcja jest nieprawidłowa.',
  unsupported: 'Ta funkcja nie jest obsługiwana.',
  invalid_theme: 'To nie jest prawidłowy motyw kolorystyczny.',
  too_large: 'Plik jest za duży.',
  program_not_found: 'Program bazy danych nie jest dostępny na tym komputerze.',
  not_found: 'Nie znaleziono.',
  invalid_session: 'Zapisana sesja jest nieprawidłowa.',
  unknown_result: 'Ten wynik już nie istnieje.',
  encoding_failed: 'Kodowanie pliku nie może zapisać wszystkich znaków tekstu.',
  connection_failed: 'Połączenie nie powiodło się.',
  auth_failed: 'Logowanie zostało odrzucone.',
  tls_failed: 'Nie udało się nawiązać szyfrowanego połączenia (TLS).',
  timeout: 'Brak odpowiedzi w wyznaczonym czasie.',
  cancelled: 'Anulowano.',
  permission_denied: 'Brak uprawnień do wykonania tej operacji.',
  confirmation_required: 'Ta instrukcja wymaga potwierdzenia.',
  secret_required: 'Wymagane jest hasło.',
  host_key_unknown: 'Serwer SSH przedstawia klucz, który nie został jeszcze potwierdzony.',
  host_key_changed:
    'Klucz serwera SSH nie zgadza się ze znanym kluczem. Połączenie nie zostało nawiązane.',
  ssh_secret_required: 'Tunel SSH wymaga hasła lub hasła klucza (passphrase).',
  keychain_unavailable: 'Pęk kluczy systemu jest niedostępny.',
  invalid_profile: 'Dane połączenia są niekompletne lub nieprawidłowe.',
  unknown_connection: 'To połączenie już nie istnieje.',
  not_connected: 'Połączenie nie jest otwarte.',
  format_incomplete:
    'Nie sformatowano: tekst kończy się wewnątrz łańcucha znaków, nazwy w cudzysłowie lub komentarza.',
  format_too_deep: 'Nie sformatowano: nawiasy i bloki są zagnieżdżone zbyt głęboko.',
  format_unsafe: 'Nie sformatowano: wynik nie byłby tym samym kodem SQL. Tekst pozostał bez zmian.',
  io: 'Nie udało się odczytać lub zapisać pliku.',
  backend_unavailable: 'To działa tylko w aplikacji desktopowej.',
  unknown: 'Nieoczekiwany błąd.',
};
