// DATOS FICTICIOS para el prototipo. No son datos reales ni métricas.
// Sustituir por PowerSync + Supabase en el primer corte.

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
export const classSession = { title: 'Fundamentals · Gi', when: 'Today · 7:00 PM' };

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

const r = (id: string, technique: string, category: string, required = true): Requirement => ({
  id, technique, category, required,
});

/** Requisitos White → Blue (los demás tracks reusan esta lista en el prototipo). */
export const requirements: Requirement[] = [
  r('t1', 'Double leg', 'Takedowns'),
  r('t2', 'Osoto gari', 'Takedowns'),
  r('t3', 'Single leg to trip', 'Takedowns'),
  r('g1', 'Knee cut pass', 'Guard passes'),
  r('g2', 'Toreando', 'Guard passes'),
  r('g3', 'Over-under pass', 'Guard passes'),
  r('g4', 'Leg drag', 'Guard passes'),
  r('g5', 'Body lock pass', 'Guard passes', false),
  r('w1', 'Scissor sweep', 'Sweeps'),
  r('w2', 'Hip bump', 'Sweeps'),
  r('w3', 'Flower sweep', 'Sweeps'),
  r('w4', 'Butterfly sweep', 'Sweeps'),
  r('w5', 'Tripod sweep', 'Sweeps', false),
  r('u1', 'Cross collar choke', 'Submissions'),
  r('u2', 'Armbar from guard', 'Submissions'),
  r('u3', 'Kimura', 'Submissions'),
  r('e1', 'Mount escape (upa)', 'Escapes'),
  r('e2', 'Side control escape', 'Escapes'),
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

export const beltLabel: Record<Belt, string> = {
  white: 'White Belt', blue: 'Blue Belt', purple: 'Purple Belt', brown: 'Brown Belt', black: 'Black Belt',
};
