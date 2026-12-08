import type { Translation } from '../../core/i18n/i18n';
import type { PARAM_EN } from './param-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const PARAM_RU: Translation<typeof PARAM_EN> = {
  title: 'Параметры',
  intro:
    'Значения передаются в базу данных отдельно от инструкции и никогда не становятся частью её текста.',
  value: (name) => `Значение ${name}`,
  type: (name) => `Тип ${name}`,
  listHint: 'По одному значению в строке или через запятую.',
  run: 'Выполнить',
  types: {
    auto: 'Автоматически',
    text: 'Текст',
    number: 'Число',
    date: 'Дата',
    bool: 'Да / нет',
    list: 'Список',
    null: 'NULL',
  },
  reads: {
    text: 'текст',
    int: 'целое число',
    decimal: 'число',
    bool: 'да / нет',
    date: 'дата',
    datetime: 'дата и время',
    null: 'NULL',
    list: (n) => `${n} ${ru(n, 'элемент', 'элемента', 'элементов')}`,
  },
  problems: {
    missing: (name) => `У ${name} не задано значение.`,
    number: (name) => `${name} не является числом (например, 42 или 3.14).`,
    date: (name) =>
      `${name} не является датой (например, 2026-11-11 или 11.11.2026, со временем 12:30).`,
    bool: (name) => `${name} не является ни да, ни нет (true, false, 1, 0).`,
  },
  forms: 'Что считается параметром для этого подключения',
  formsReset: 'По умолчанию',
  none: 'При этих форматах в инструкции нет параметров. «Выполнить» запустит её в том виде, как она написана.',
  noValues: 'Пока нет значений для повторного выполнения.',
  notBound: (name) => `Не выполнено: у ${name} нет допустимого значения.`,
  with: (values) => `с ${values}`,
};
