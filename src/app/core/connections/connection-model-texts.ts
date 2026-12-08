import { translatable } from '../i18n/i18n';
import { CONNECTION_MODEL_DE } from './connection-model-texts.de';
import { CONNECTION_MODEL_ES } from './connection-model-texts.es';
import { CONNECTION_MODEL_FR } from './connection-model-texts.fr';
import { CONNECTION_MODEL_PL } from './connection-model-texts.pl';
import { CONNECTION_MODEL_RU } from './connection-model-texts.ru';

/** Texts of the connection model: the kinds of databases (the product names stay as they are). */
export const CONNECTION_MODEL_EN = {
  sqliteFile: 'SQLite (file)',
};

export const CONNECTION_MODEL_TEXTS = translatable('connectionModel', CONNECTION_MODEL_EN, {
  de: CONNECTION_MODEL_DE,
  fr: CONNECTION_MODEL_FR,
  es: CONNECTION_MODEL_ES,
  pl: CONNECTION_MODEL_PL,
  ru: CONNECTION_MODEL_RU,
});
