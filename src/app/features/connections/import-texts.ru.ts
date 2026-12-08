import type { Translation } from '../../core/i18n/i18n';
import type { IMPORT_EN } from './import-texts';

const ru = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const IMPORT_RU: Translation<typeof IMPORT_EN> = {
  title: 'Импорт подключений',
  source: 'Источник',
  chooseFile: 'Выбрать файл…',
  read: 'Прочитать',
  found: 'Найденные подключения',
  nameTaken: 'Имя занято',
  nameTakenHint: 'Это имя уже занято; новому подключению будет добавлен номер',
  takePassword: 'Взять пароль',
  imported: (n) => `Импортировано ${n} ${ru(n, 'подключение', 'подключения', 'подключений')}.`,
  exportOwn: 'Экспортировать свои подключения…',
  run: 'Импортировать',
  chooseFileTitle: 'Выбрать файл с подключениями',
  allFiles: 'Все файлы',
  exportTitle: 'Экспорт подключений',
  exportFileName: 'подключения.json',
  sources: {
    pgpass: {
      label: '~/.pgpass (PostgreSQL)',
      hint: 'Пароли хранятся там в открытом виде и могут быть перенесены.',
    },
    'pg-service': { label: '~/.pg_service.conf (PostgreSQL)', hint: '' },
    'my-cnf': { label: '~/.my.cnf (MySQL, MariaDB)', hint: '' },
    dbeaver: {
      label: 'DBeaver (data-sources.json)',
      hint: 'DBeaver шифрует имена пользователей и пароли отдельно; они не считываются.',
    },
    datagrip: {
      label: 'DataGrip / JetBrains (dataSources.xml)',
      hint: 'Находится в папке .idea проекта; IDE хранит пароли в связке ключей.',
    },
    environment: {
      label: 'Переменные окружения (PG*, MYSQL_*)',
      hint: 'Те значения, которые были при запуске приложения.',
    },
    own: { label: 'Экспорт Schema Commander', hint: 'Никогда не содержит паролей.' },
  },
  nothingThere: 'Там нет подключений, которые можно импортировать.',
  selected: (n, total) => `Выбрано ${n} из ${total}`,
  withPassword: (n) => `${n} с паролем (в связку ключей)`,
  incomplete: (n) => `${n} ${ru(n, 'неполное', 'неполных', 'неполных')}`,
  userMissing: 'Не указан пользователь — добавьте его в диалоге после импорта.',
  hostMissing: 'Не указан хост.',
  pathMissing: 'Не указан путь к файлу.',
};
