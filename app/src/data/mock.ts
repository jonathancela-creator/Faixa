// DATOS FICTICIOS para el prototipo. No son datos reales ni métricas.
// Sustituir por PowerSync + Supabase en el primer corte.
import { lang } from '../i18n';

const es = lang === 'es';
// Nombre en español solo para la versión del test; en el producto los escribe la academia.
const L = (en: string, esp: string) => (es ? esp : en);

export type Belt = 'white' | 'blue' | 'purple' | 'brown' | 'black';

export type Student = {
  id: string;
  name: string;
  initials: string;
  belt: Belt;
  stripes: number;
  nextBelt: Belt;
};

export type Requirement = {
  id: string;
  technique: string;
  category: string;
  /** Categoría en singular, para la línea de la fila ("Guard pass · required"). */
  kind: string;
  required: boolean;
};

/** Evento de marca: solo se agrega, nunca se edita. Deshacer = otro evento. */
export type MarkEvent = {
  id: string;
  studentId: string;
  requirementId: string;
  kind: 'shown' | 'unshown';
  at: string; // ISO
  today: boolean;
};

export const academy = { name: 'Gracie Puebla' };
export const classSession = es
  ? { title: 'Fundamentos · Gi', when: 'Hoy · 7:00 p. m.' }
  : { title: 'Fundamentals · Gi', when: 'Today · 7:00 PM' };

export const students: Student[] = [
  { id: 's1', name: 'Alex Ramirez', initials: 'AR', belt: 'white', stripes: 4, nextBelt: 'blue' },
  { id: 's2', name: 'Daniela Ortiz', initials: 'DO', belt: 'blue', stripes: 1, nextBelt: 'purple' },
  { id: 's3', name: 'Marco Ruiz', initials: 'MR', belt: 'white', stripes: 2, nextBelt: 'blue' },
  { id: 's4', name: 'Sofía Herrera', initials: 'SH', belt: 'white', stripes: 0, nextBelt: 'blue' },
  { id: 's5', name: 'Luis Cano', initials: 'LC', belt: 'purple', stripes: 3, nextBelt: 'brown' },
  { id: 's6', name: 'Valeria Núñez', initials: 'VN', belt: 'white', stripes: 1, nextBelt: 'blue' },
  { id: 's7', name: 'Tomás Vidal', initials: 'TV', belt: 'blue', stripes: 2, nextBelt: 'purple' },
];

export const initiallyPresent = ['s1', 's2', 's3', 's5', 's6'];

const CAT = {
  t: { name: L('Takedowns', 'Derribos'), kind: L('Takedown', 'Derribo') },
  g: { name: L('Guard passes', 'Pases de guardia'), kind: L('Guard pass', 'Pase de guardia') },
  w: { name: L('Sweeps', 'Raspados'), kind: L('Sweep', 'Raspado') },
  u: { name: L('Submissions', 'Finalizaciones'), kind: L('Submission', 'Finalización') },
  e: { name: L('Escapes', 'Escapes'), kind: L('Escape', 'Escape') },
};
const r = (id: string, technique: string, required = true): Requirement => {
  const c = CAT[id[0] as keyof typeof CAT];
  return { id, technique, category: c.name, kind: c.kind, required };
};

/** Requisitos White → Blue (los demás tracks reusan esta lista en el prototipo). */
export const requirements: Requirement[] = [
  r('t1', 'Double leg'),
  r('t2', 'Osoto gari'),
  r('t3', L('Single leg to trip', 'Single leg con barrida')),
  r('g1', L('Knee cut pass', 'Pase knee cut')),
  r('g2', 'Toreando'),
  r('g3', L('Over-under pass', 'Pase over-under')),
  r('g4', 'Leg drag'),
  r('g5', L('Body lock pass', 'Pase body lock'), false),
  r('w1', L('Scissor sweep', 'Raspado de tijera')),
  r('w2', L('Hip bump', 'Hip bump')),
  r('w3', L('Flower sweep', 'Raspado de flor')),
  r('w4', L('Butterfly sweep', 'Raspado de mariposa')),
  r('w5', L('Tripod sweep', 'Raspado trípode'), false),
  r('u1', L('Cross collar choke', 'Estrangulación cruzada')),
  r('u2', L('Armbar from guard', 'Llave de brazo desde guardia')),
  r('u3', 'Kimura'),
  r('e1', L('Mount escape (upa)', 'Escape de montada (upa)')),
  r('e2', L('Side control escape', 'Escape de cien kilos')),
];

const past = (studentId: string, requirementId: string, at: string): MarkEvent => ({
  id: `${studentId}-${requirementId}`, studentId, requirementId, kind: 'shown', at, today: false,
});

/** Historial previo a esta clase. */
export const initialEvents: MarkEvent[] = [
  ...['t1', 't2', 't3', 'g1', 'g2', 'g4', 'w1', 'w2', 'u1', 'u3', 'e1', 'e2'].map((t) => past('s1', t, '2026-08-01')),
  ...['t1', 'g1', 'w1', 'e1'].map((t) => past('s3', t, '2026-07-10')),
  ...['t1', 't2', 'g2'].map((t) => past('s6', t, '2026-09-02')),
];

export const beltLabel: Record<Belt, string> = es
  ? { white: 'Cinta blanca', blue: 'Cinta azul', purple: 'Cinta morada', brown: 'Cinta café', black: 'Cinta negra' }
  : { white: 'White Belt', blue: 'Blue Belt', purple: 'Purple Belt', brown: 'Brown Belt', black: 'Black Belt' };
