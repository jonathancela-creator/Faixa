// Textos de la interfaz. El idioma del producto sigue abierto (decisión #6):
// inglés por defecto; español con EXPO_PUBLIC_LANG=es (versión para el test con profesores).
export const lang: 'en' | 'es' = process.env.EXPO_PUBLIC_LANG === 'es' ? 'es' : 'en';
const es = lang === 'es';

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const first = (name: string) => name.split(' ')[0];

export const t = {
  back: es ? 'Atrás' : 'Back',
  more: es ? 'Más' : 'More',
  close: es ? 'Cerrar' : 'Close',

  // Lista de la clase
  hereCount: (n: number) => (es ? `${n} ${n === 1 ? 'presente' : 'presentes'}` : `${n} here`),
  here: es ? 'Presente' : 'Here',
  rowLabel: (name: string, present: boolean, meta: string) =>
    `${name}, ${present ? (es ? 'presente' : 'here') : es ? 'sin registrar' : 'not checked in'}, ${meta}`,
  rowHint: es ? 'Abre asistencia y técnicas' : 'Opens check-in and techniques',
  shownToday: (n: number) => (es ? `${plural(n, 'demostrada', 'demostradas')} hoy` : `${n} shown today`),
  stripes: (n: number) =>
    n === 0 ? (es ? 'Sin grados aún' : 'No stripes yet') : es ? plural(n, 'grado', 'grados') : plural(n, 'stripe', 'stripes'),

  // Estados
  loading: es ? 'Cargando la clase…' : 'Loading the class…',
  errorTitle: es ? 'No se pudo cargar esta clase' : 'Couldn’t load this class',
  errorBody: es
    ? 'No se perdió nada de lo que marcaste. Revisa la conexión e inténtalo de nuevo.'
    : 'Nothing you marked was lost. Check the connection and try again.',
  retry: es ? 'Reintentar' : 'Try again',
  emptyTitle: es ? 'Esta clase todavía no tiene alumnos' : 'No students on this class yet',
  emptyBody: es
    ? 'Agrega alumnos desde la academia en la computadora. La asistencia y las marcas aparecen aquí cuando estén inscritos.'
    : 'Add students from the academy on desktop. Attendance and marks show up here once they’re enrolled.',

  // Sin conexión
  offlineTitle: es ? 'Sin conexión — guardando en este teléfono' : 'No connection — saving on this phone',
  offlinePending: (n: number) =>
    es
      ? `${n === 1 ? '1 cambio se guarda' : `${n} cambios se guardan`} aquí. Se sincronizan cuando vuelva la conexión.`
      : `${n} change${n === 1 ? ' is' : 's are'} kept here. They sync when you’re back online.`,
  offlineIdle: es
    ? 'Todo lo que marques se guarda aquí y se sincroniza cuando vuelva la conexión.'
    : 'Everything you mark is kept here and syncs when you’re back online.',
  synced: (n: number) =>
    es ? (n === 1 ? 'Se sincronizó 1 cambio.' : `Se sincronizaron ${n} cambios.`) : `Synced ${n} change${n === 1 ? '' : 's'}.`,

  // Avisos al marcar
  markedShown: (technique: string, name: string) =>
    es ? `${technique}: demostrada por ${first(name)}` : `${technique} marked shown for ${first(name)}`,
  unmarked: (technique: string) => (es ? `${technique}: marca quitada.` : `${technique} unmarked.`),
  undo: es ? 'Deshacer' : 'Undo',

  // Hoja del alumno
  hereToday: es ? 'Presente hoy' : 'Here today',
  hereLocked: (name: string) =>
    es ? `Tiene marcas de hoy, así que ${first(name)} vino.` : `Marked today, so ${first(name)} was here.`,
  checkedIn: es ? 'Asistencia registrada.' : 'Checked in.',
  tapToCheckIn: es ? 'Toca para registrar su asistencia.' : 'Tap to check in.',
  tapTechnique: (name: string) =>
    es ? `Toca una técnica cuando veas a ${first(name)} hacerla.` : `Tap a technique when you see ${first(name)} do it.`,
  stillOpen: es ? 'Por demostrar' : 'Still open',
  allShown: (cat: string) => (es ? `Todo en ${cat} ya está demostrado.` : `Everything in ${cat} is already shown.`),
  alreadyShown: (cat: string, list: string) => (es ? `Ya demostrado en ${cat}: ${list}` : `Already shown in ${cat}: ${list}`),
  done: es ? 'Listo' : 'Done',

  // Fila de requisito
  required: es ? 'obligatoria' : 'required',
  optional: es ? 'opcional' : 'optional',
  shownTodayLabel: es ? 'Demostrada · hoy' : 'Shown · today',
  notYetShown: es ? 'Aún no demostrada' : 'Not yet shown',
  reqLabel: (technique: string, shown: boolean) =>
    `${technique}, ${shown ? (es ? 'demostrada hoy' : 'shown today') : es ? 'aún no demostrada' : 'not yet shown'}`,
  reqHintUndo: es ? 'Toca para deshacer' : 'Tap to undo',
  reqHintMark: es ? 'Toca cuando la veas' : 'Tap when you see it',
};
