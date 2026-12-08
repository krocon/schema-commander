import type { Translation } from '../../core/i18n/i18n';
import type { IMPORT_EN } from './import-texts';

export const IMPORT_ES: Translation<typeof IMPORT_EN> = {
  title: 'Importar conexiones',
  source: 'Origen',
  chooseFile: 'Elegir archivo…',
  read: 'Leer',
  found: 'Conexiones encontradas',
  nameTaken: 'Nombre en uso',
  nameTakenHint: 'El nombre ya está en uso; la nueva conexión recibirá un número',
  takePassword: 'Importar la contraseña',
  imported: (n) => (n === 1 ? '1 conexión importada.' : `${n} conexiones importadas.`),
  exportOwn: 'Exportar conexiones propias…',
  run: 'Importar',
  chooseFileTitle: 'Elegir un archivo con conexiones',
  allFiles: 'Todos los archivos',
  exportTitle: 'Exportar conexiones',
  exportFileName: 'conexiones.json',
  sources: {
    pgpass: {
      label: '~/.pgpass (PostgreSQL)',
      hint: 'Las contraseñas figuran en texto claro y pueden importarse.',
    },
    'pg-service': { label: '~/.pg_service.conf (PostgreSQL)', hint: '' },
    'my-cnf': { label: '~/.my.cnf (MySQL, MariaDB)', hint: '' },
    dbeaver: {
      label: 'DBeaver (data-sources.json)',
      hint: 'DBeaver cifra usuarios y contraseñas por separado; no se leen.',
    },
    datagrip: {
      label: 'DataGrip / JetBrains (dataSources.xml)',
      hint: 'Está en la carpeta .idea de un proyecto; el IDE guarda las contraseñas en el llavero.',
    },
    environment: {
      label: 'Variables de entorno (PG*, MYSQL_*)',
      hint: 'Tal como estaban al iniciar la aplicación.',
    },
    own: { label: 'Exportación de Schema Commander', hint: 'Nunca contiene contraseñas.' },
  },
  nothingThere: 'No hay ninguna conexión que se pueda importar.',
  selected: (n, total) => `${n} de ${total} ${n === 1 ? 'seleccionada' : 'seleccionadas'}`,
  withPassword: (n) => `${n} con contraseña (al llavero)`,
  incomplete: (n) => `${n} ${n === 1 ? 'incompleta' : 'incompletas'}`,
  userMissing: 'Falta el usuario – añádelo en el diálogo después de importar.',
  hostMissing: 'Falta el host.',
  pathMissing: 'Falta la ruta del archivo.',
};
