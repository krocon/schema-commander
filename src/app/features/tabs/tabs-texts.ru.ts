import type { Translation } from '../../core/i18n/i18n';
import type { TABS_EN } from './tabs-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const TABS_RU: Translation<typeof TABS_EN> = {
  errorCode: 'Код',
  errorDetail: 'Подробности',
  errorHint: 'Подсказка',
  errorContext: 'Контекст',
  errorObject: 'Объект',
  errorGoTo: 'Перейти к месту',
  errorCopy: 'Скопировать сообщение',
  errorShowTable: (table) => `Сведения о таблице ${table}`,
  editorLabel: (title) => `Редактор SQL: ${title}`,
  loadingText: 'Загрузка текста…',
  resultWidth: 'Ширина области результатов',
  resultHeight: 'Высота области результатов',
  result: 'Результат',
  results: 'Результаты',
  messages: 'Сообщения',
  compareTitle: (left, right) => `${left} ↔ ${right}`,
  pinResult: 'Закрепить: сохранить этот результат при следующем запуске',
  unpinResult: 'Открепить: этот результат исчезнет при следующем запуске',
  closeResult: 'Закрыть этот результат',
  renameResult: 'Название результата',
  renameHint: 'Двойной щелчок или F2 для переименования',
  pinnedMark: 'закреплён',
  compareMark: 'сравнение',
  keptUsage: (results, size) =>
    `${results} ${ru(results, 'сохранённый результат', 'сохранённых результата', 'сохранённых результатов')} · ${size}`,
  releaseKept: 'Закрыть сохранённые результаты',
  releaseKeptHint: 'Закрывает все сохранённые результаты этой вкладки и освобождает память',
  noMessages: 'Сообщений пока нет.',
  runningNow: 'Выполнение…',
  cancelledNow: 'Отменено.',
  noResult: 'Результатов пока нет.',

  rows: (n, rows) => `${rows} ${ru(n, 'строка', 'строки', 'строк')}`,
  rowsChanged: (n, rows) =>
    `${rows} ${ru(n, 'строка изменена', 'строки изменены', 'строк изменено')}`,
  truncated: ' (обрезано)',
  error: 'Ошибка',
  cancelled: 'Отменено',
  notRun: 'Не выполнено',
  ready: 'Готово',
  resultNotKept: (rows, kept) =>
    `Этот результат (${rows} ${ru(rows, 'строка', 'строки', 'строк')}) не сохранён: запуск сохраняет ${kept === 1 ? 'первый результат' : ru(kept, `${kept} первый результат`, `первые ${kept} результата`, `первые ${kept} результатов`)}. Выполните инструкцию отдельно, чтобы увидеть его.`,
  position: (at, total) => ` (${at} из ${total})`,
  rowsRead: (rows) => ` · прочитано строк: ${rows}`,
  statements: (n) => `${n} ${ru(n, 'инструкция', 'инструкции', 'инструкций')}`,
  executed: (n) => `${n} ${ru(n, 'выполнена', 'выполнены', 'выполнено')}`,
  withError: (n) => `${n} с ошибкой`,
  someCancelled: (n) => `${n} ${ru(n, 'отменена', 'отменены', 'отменено')}`,
  someNotRun: (n) => `${n} не ${ru(n, 'выполнена', 'выполнены', 'выполнено')}`,

  txUnknown: 'Транзакция: состояние неизвестно (сервер не ответил)',
  txFailed: (lasted) =>
    `Транзакция завершилась с ошибкой – возможен только откат (открыта ${lasted})`,
  txOpen: (lasted, statements, holdsLocks) =>
    `Транзакция открыта ${lasted} · ${statements} ${ru(statements, 'инструкция', 'инструкции', 'инструкций')}${holdsLocks ? ' – удерживает блокировки' : ''}`,
  closeQuestion: (what, tabs) =>
    `${what} содержит ${tabs === 1 ? 'незавершённую транзакцию' : `${tabs} ${ru(tabs, 'вкладку', 'вкладки', 'вкладок')} с незавершённой транзакцией`}. Всё, что не зафиксировано, будет потеряно.`,
  theTab: (title) => `Вкладка «${title}»`,
  openTransaction: 'Открытая транзакция',
  commit: 'Зафиксировать',
  rollback: 'Откатить',
  txNotEnded: (problem) => `Не удалось завершить транзакцию: ${problem}`,
  txBlocksSwitch:
    'В этой вкладке есть открытая транзакция: сначала зафиксируйте или откатите её, затем смените подключение.',
  connectionLostInTx:
    'Соединение было потеряно посреди транзакции. Незафиксированные изменения откачены или их состояние неизвестно – проверьте данные.',
  txCommitted: 'Транзакция зафиксирована',
  txRolledBack: 'Транзакция откачена',

  untitled: 'Запрос',
  utf8WithBom: 'UTF-8 с BOM',
  allFiles: 'Все файлы',
  openSqlFile: 'Открыть файл SQL',
  saveSqlFile: 'Сохранить файл SQL',
  savedAsUtf8: (file) =>
    `Файл ${file} сохранён в UTF-8: прежняя кодировка не может представить все символы текста.`,
};
