import type { MonitorTexts } from './monitor-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const MONITOR_RU: MonitorTexts = {
  title: (connection) => `Монитор сервера: ${connection}`,
  reading: 'Чтение…',
  refresh: 'Обновить',
  interval: 'Обновлять каждые',
  byHand: 'вручную',
  seconds: (n) => `${n} с`,
  readAt: (time) => `обновлено в ${time}`,
  filter: 'Фильтровать сессии',
  activeOnly: 'Только активные сессии',
  sessions: 'Сессии',
  sessionCount: (count) => `Сессии: ${count}`,
  shown: (shown, of) => (shown === of ? `${of}` : `${shown} из ${of}`),
  cut: 'Сессий больше, чем показано.',
  columns: {
    id: 'ID',
    user: 'Пользователь',
    database: 'База данных',
    application: 'Приложение',
    client: 'Клиент',
    state: 'Состояние',
    queryMs: 'Инструкция',
    txMs: 'Транзакция',
    wait: 'Ожидает',
    statement: 'Текст инструкции',
  },
  sortBy: (column) => `Сортировать по: ${column}`,
  own: 'это приложение',
  ownHint: 'Сессия этого приложения',
  blocked: 'ожидает другую сессию',
  long: 'выполняется долгое время',
  blocking: 'Кто кого блокирует',
  noBlocking: 'Ни одна сессия не ожидает другую.',
  blockedBy: (ids) => `ожидает ${ids}`,
  holds: (n) => `блокирует ${n} ${ru(n, 'сессию', 'сессии', 'сессий')}`,
  selected: (id) => `Сессия ${id}`,
  noSelection: 'Выберите сессию, чтобы увидеть её инструкцию.',
  noStatement: '(сервер не показывает инструкцию)',
  cancelQuery: 'Отменить её инструкцию',
  terminate: 'Завершить сессию',
  readOnly: 'Это подключение только для чтения: оно ничего не завершает.',
  cannotEndThis: 'Это сессия, которую использует сам монитор.',
  figures: {
    connections: 'Подключения',
    transactions: 'Транзакций/с',
    size: 'База данных',
    uptime: 'Время работы',
  },
  ofMax: (now, max) => `${now} из ${max}`,
  missing: (part, reason) => `Не удалось прочитать (${part}): ${reason}`,
  parts: {
    sessions: 'сессии',
    locks: 'блокировки',
    transactions: 'транзакции',
    figures: 'показатели',
  },
  confirmCancel: 'Отменить инструкцию этой сессии?',
  confirmTerminate: 'Завершить эту сессию? Незафиксированные изменения будут отменены.',
  confirmDetails: (user, duration, statement) =>
    `Пользователь: ${user}\nВыполняется: ${duration}\n\n${statement}`,
  yesCancel: 'Отменить инструкцию',
  yesTerminate: 'Завершить сессию',
  done: (id) => `Сессия ${id}: выполнено.`,
  gone: (id) => `Сессия ${id} уже завершилась.`,
  unsupported: 'У этой базы данных нет сервера для мониторинга.',
  close: 'Закрыть',
};
