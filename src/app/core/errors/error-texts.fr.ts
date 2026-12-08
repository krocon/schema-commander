import type { Translation } from '../i18n/i18n';
import type { ERROR_EN } from './error-texts';

export const ERROR_FR: Translation<typeof ERROR_EN> = {
  invalid_query: 'L’instruction est invalide.',
  unsupported: 'Cette fonctionnalité n’est pas prise en charge.',
  invalid_theme: 'Ce n’est pas un thème de couleurs valide.',
  too_large: 'Le fichier est trop volumineux.',
  program_not_found: 'Un programme de la base de données est introuvable sur cette machine.',
  not_found: 'Introuvable.',
  invalid_session: 'La session enregistrée est invalide.',
  unknown_result: 'Ce résultat n’existe plus.',
  encoding_failed: 'L’encodage du fichier ne peut pas représenter tous les caractères du texte.',
  connection_failed: 'La connexion a échoué.',
  auth_failed: 'L’authentification a été refusée.',
  tls_failed: 'La connexion chiffrée (TLS) n’a pas pu être établie.',
  timeout: 'Aucune réponse dans le délai imparti.',
  cancelled: 'Annulé.',
  permission_denied: 'Vous n’avez pas la permission d’effectuer cette action.',
  confirmation_required: 'Cette instruction nécessite une confirmation.',
  secret_required: 'Un mot de passe est requis.',
  host_key_unknown: 'Le serveur SSH présente une clé qui n’a pas encore été confirmée.',
  host_key_changed:
    'La clé du serveur SSH ne correspond pas à la clé connue. La connexion n’est pas établie.',
  ssh_secret_required: 'Le tunnel SSH nécessite un mot de passe ou la phrase secrète de la clé.',
  keychain_unavailable: 'Le trousseau du système n’est pas disponible.',
  invalid_profile: 'Les paramètres de la connexion sont incomplets ou invalides.',
  unknown_connection: 'Cette connexion n’existe (plus).',
  not_connected: 'La connexion n’est pas ouverte.',
  format_incomplete:
    'Non formaté : le texte se termine dans une chaîne, un identifiant entre guillemets ou un commentaire.',
  format_too_deep: 'Non formaté : les parenthèses et blocs sont trop profondément imbriqués.',
  format_unsafe: 'Non formaté : le résultat n’aurait pas été le même SQL. Le texte reste inchangé.',
  io: 'Le fichier n’a pas pu être lu ou écrit.',
  backend_unavailable: 'Cela ne fonctionne que dans l’application de bureau.',
  unknown: 'Erreur inattendue.',
};
