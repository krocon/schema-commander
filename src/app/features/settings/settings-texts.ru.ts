import type { Translation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from './settings-texts';

const ru = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SETTINGS_RU: Translation<typeof SETTINGS_EN> = {
  title: 'Настройки',
  search: 'Поиск настроек',
  groupsLabel: 'Группы',
  found: (n) => ru(n, `Найдена ${n} настройка`, `Найдены ${n} настройки`, `Найдено ${n} настроек`),
  nothingFound: 'Подходящих настроек нет.',
  reset: 'Сбросить',
  resetOne: (label) => `Сбросить «${label}» к значению по умолчанию`,
  resetAll: 'Сбросить все…',
  resetAllTitle: 'Сбросить все настройки',
  resetAllQuestion:
    'Все настройки этого окна вернутся к значениям по умолчанию. Пользовательские сочетания клавиш, цветовые схемы и подключения сохранятся.',
  export: 'Экспорт…',
  import: 'Импорт…',
  exportTitle: 'Экспорт настроек',
  importTitle: 'Импорт настроек',
  exportName: 'schema-commander-settings.json',
  exported: 'Настройки экспортированы. Файл не содержит паролей.',
  imported: 'Настройки импортированы.',
  notSettings: 'Этот файл не является экспортом настроек Schema Commander.',
  colorScheme: 'Цветовая схема',
  chooseScheme: 'Выбрать…',
  shortcuts: 'Сочетания клавиш',
  editShortcuts: 'Изменить…',
  defaultValue: (value) => `По умолчанию: ${value}`,
  on: 'вкл.',
  off: 'выкл.',
  formatPreview: 'Предпросмотр',
  formatPreviewFailed: 'Нет предпросмотра: для форматирования нужно настольное приложение.',
  groups: {
    general: 'Общие',
    editor: 'Редактор',
    format: 'Форматирование',
    result: 'Результат',
    run: 'Выполнение',
    history: 'История',
    security: 'Безопасность',
  },
  labels: {
    updateCheck: 'Проверять обновления при запуске',
    language: 'Язык',
    editorFontFamily: 'Шрифт',
    editorFontSize: 'Размер шрифта (px)',
    editorTabWidth: 'Ширина табуляции',
    editorWordWrap: 'Переносить длинные строки',
    editorLineNumbers: 'Номера строк',
    editorSuggest: 'Подсказки при вводе',
    completionKeywordCase: 'Регистр ключевых слов автодополнения',
    formatKeywordCase: 'Ключевые слова',
    formatIndent: 'Пробелов на уровень',
    formatWidth: 'Ширина строки',
    formatComma: 'Запятая при переносе списка',
    formatAndOr: 'AND / OR при переносе условия',
    formatBlankLines: 'Пустые строки между инструкциями',
    resultFontSize: 'Размер шрифта (px)',
    resultRowHeight: 'Высота строки (px)',
    nullText: 'Отображать NULL как',
    groupDigits: 'Группировать разряды чисел',
    resultPlacement: 'Расположение результата',
    copyHeader: 'Копировать с именами столбцов',
    editLock: 'Не перезаписывать чужие изменения',
    copyNullAs: 'NULL в скопированном тексте',
    csvDelimiter: 'Разделитель CSV',
    stopOnError: 'Останавливать скрипт при первой ошибке',
    keepResults: 'Сохранять результаты прошлых запусков',
    statementTimeoutSec: 'Ограничение времени на инструкцию (секунды)',
    monitorIntervalSec: 'Монитор сервера: обновлять каждые … секунд',
    paramsEnabled: 'Запрашивать значения параметров',
    autoCommit: 'Автоматический коммит в новых вкладках',
    txWarnMinutes: 'Предупреждать об открытой транзакции через (минуты)',
    historyEnabled: 'Сохранять инструкции в истории',
    historyMaxEntries: 'Максимум хранимых записей',
    historyMaxDays: 'Сколько дней хранить запись',
    confirmDangerous: 'Подтверждать опасные инструкции',
    showSystemSchemas: 'Показывать системные схемы в дереве',
  },
  help: {
    updateCheck:
      'Запрашивает последний релиз на GitHub не чаще одного раза в день. Личные данные не отправляются и ничего не устанавливается — новая версия просто упоминается в строке состояния.',
    language: 'Сразу меняет все тексты, включая открытые диалоги и редактор.',
    editorFontFamily: 'Шрифт, установленный на этом компьютере; пусто = шрифт редактора.',
    editorFontSize: '',
    editorTabWidth: 'Сколько столбцов занимает символ табуляции.',
    editorWordWrap: '',
    editorLineNumbers: '',
    editorSuggest:
      'Таблицы, столбцы и ключевые слова, подходящие в позиции курсора; Ctrl+Пробел вызывает их в любой момент.',
    completionKeywordCase: '',
    formatKeywordCase:
      'Только слова, являющиеся ключевыми в данном месте; имена, строки и комментарии остаются как есть.',
    formatIndent: '',
    formatWidth:
      'Список, условие или скобки остаются в одной строке, пока помещаются; иначе каждый элемент переносится на свою строку.',
    formatComma: '',
    formatAndOr: '',
    formatBlankLines: '',
    resultFontSize: '',
    resultRowHeight: '',
    nullText:
      'Влияет только на отображение в таблице; для копирования и экспорта есть отдельная настройка.',
    groupDigits: 'Только в таблице, никогда в скопированных или экспортированных значениях.',
    resultPlacement: 'Под редактором или рядом с ним, для всех вкладок.',
    copyHeader: 'Первая строка с именами столбцов.',
    editLock:
      'При сохранении изменённых ячеек проверяется, что в них осталось прочитанное значение; строка, изменённая кем-то ещё, сообщается как конфликт и не перезаписывается.',
    copyNullAs: '',
    csvDelimiter: '',
    stopOnError: 'Оставшаяся часть скрипта пропускается.',
    keepResults:
      'Каждый запуск открывает новые вкладки результатов; прежние остаются до закрытия (не более 20 незакреплённых).',
    statementTimeoutSec: '0 = без ограничения времени.',
    monitorIntervalSec: '0 = только вручную. Ставится на паузу, пока монитор скрыт.',
    paramsEnabled:
      ':name, ${name}, $1 или ? в инструкции: значения запрашиваются и отправляются отдельно от текста. Какие формы действуют, настраивается для каждого подключения в окне запроса.',
    autoCommit:
      'Выкл.: новые вкладки начинаются с ручного коммита; изменения остаются открытыми до подтверждения.',
    txWarnMinutes: '0 = никогда.',
    historyEnabled:
      'Только инструкции — никогда не результаты и не пароли. Хранится на этом компьютере.',
    historyMaxEntries: '',
    historyMaxDays: '0 = без ограничения срока.',
    confirmDangerous:
      'UPDATE или DELETE без WHERE, DROP, TRUNCATE… в том числе для незащищённых подключений.',
    showSystemSchemas: '',
  },
  choices: {
    language: {
      system: 'Системный',
      de: 'Deutsch',
      en: 'English',
      fr: 'Français',
      es: 'Español',
      pl: 'Polski',
      ru: 'Русский',
    },
    editorLineNumbers: { absolute: 'Абсолютные', relative: 'Относительно курсора', off: 'Выкл.' },
    completionKeywordCase: { upper: 'SELECT', lower: 'select' },
    formatKeywordCase: { upper: 'SELECT', lower: 'select', preserve: 'Как написано' },
    formatComma: { trailing: 'В конце строки', leading: 'В начале строки' },
    formatAndOr: { leading: 'В начале строки', trailing: 'В конце строки' },
    nullText: { NULL: 'NULL', '∅': '∅', '(null)': '(null)', '': 'пусто' },
    resultPlacement: { bottom: 'Под редактором', right: 'Рядом с редактором' },
    copyNullAs: { '': 'пусто', NULL: 'NULL', '\\N': '\\N' },
    csvDelimiter: { ',': 'Запятая', ';': 'Точка с запятой', '\t': 'Табуляция' },
  },
};
