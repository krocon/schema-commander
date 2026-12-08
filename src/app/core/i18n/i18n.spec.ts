import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  language,
  localeFor,
  phrasebook,
  plural,
  setLanguage,
  systemLanguage,
  translatable,
} from './i18n';
import { computed } from '@angular/core';

describe('i18n', () => {
  // the tests of the app run in German (src/testing/setup.ts); these start from the source language
  beforeEach(() => setLanguage('en'));
  afterEach(() => setLanguage('en'));

  it('follows the language signal, functions included', () => {
    const t = translatable(
      'test.a',
      { hi: 'Hello', n: (k: number) => `${k} files`, sub: { x: 'X' } },
      {
        de: { hi: 'Hallo', n: (k: number) => `${k} Dateien`, sub: { x: 'Ix' } },
        fr: { hi: 'Bonjour', n: (k: number) => `${k} fichiers`, sub: { x: 'X' } },
        es: { hi: 'Hola', n: (k: number) => `${k} archivos`, sub: { x: 'X' } },
        pl: { hi: 'Cześć', n: (k: number) => `${k} plików`, sub: { x: 'X' } },
        ru: { hi: 'Привет', n: (k: number) => `${k} файлов`, sub: { x: 'X' } },
      },
    );
    const c = computed(() => t.hi);
    expect(c()).toBe('Hello');
    setLanguage('de');
    expect(language()).toBe('de');
    expect(c()).toBe('Hallo');
    expect(t.n(3)).toBe('3 Dateien');
    expect(t.sub.x).toBe('Ix');
    setLanguage('fr');
    expect(c()).toBe('Bonjour');
    expect(t.n(3)).toBe('3 fichiers');
    setLanguage('ru');
    expect(c()).toBe('Привет');
  });

  it('falls back to English for a missing key', () => {
    const t = translatable(
      'test.b',
      { a: 'A', b: 'B' },
      {
        de: { a: 'Ä' } as never,
        fr: { a: 'À' } as never,
        es: { a: 'Á' } as never,
        pl: { a: 'Ą' } as never,
        ru: { a: 'А' } as never,
      },
    );
    setLanguage('de');
    expect(t.a).toBe('Ä');
    expect(t.b).toBe('B');
  });

  it('phrase books translate by the English text', () => {
    const tr = phrasebook('test.c', {
      de: { Red: 'Rot' },
      fr: { Red: 'Rouge' },
      es: { Red: 'Rojo' },
      pl: { Red: 'Czerwony' },
      ru: { Red: 'Красный' },
    });
    setLanguage('de');
    expect(tr('Red')).toBe('Rot');
    expect(tr('Blue')).toBe('Blue');
    setLanguage('pl');
    expect(tr('Red')).toBe('Czerwony');
  });

  it('system language and locale', () => {
    expect(systemLanguage(['de-AT', 'en'])).toBe('de');
    expect(systemLanguage(['en-GB'])).toBe('en');
    expect(systemLanguage(['fr-FR'])).toBe('fr');
    expect(systemLanguage(['es-ES'])).toBe('es');
    expect(systemLanguage(['pl-PL'])).toBe('pl');
    expect(systemLanguage(['ru-RU'])).toBe('ru');
    expect(systemLanguage(['ja-JP'])).toBe('en');
    expect(systemLanguage(['ja-JP', 'fr-CA'])).toBe('fr');
    expect(systemLanguage([])).toBe('en');
    expect(localeFor('de', ['de-AT'])).toBe('de-AT');
    expect(localeFor('en', ['de-DE'])).toBe('en-DE');
    expect(localeFor('de', ['en-US'])).toBe('de-US');
    expect(localeFor('de', [])).toBe('de');
    expect(localeFor('pl', ['pl-PL'])).toBe('pl-PL');
  });

  it('plural rules', () => {
    expect(plural(1)).toBe('one');
    expect(plural(2)).toBe('other');
    setLanguage('pl');
    expect(plural(1)).toBe('one');
    expect(plural(2)).toBe('few');
    expect(plural(5)).toBe('many');
    setLanguage('ru');
    expect(plural(1)).toBe('one');
    expect(plural(2)).toBe('few');
    expect(plural(5)).toBe('many');
  });
});
