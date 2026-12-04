# Producto

## Problema
La promoción de cinta es el momento más importante para un practicante y el menos legible: nadie puede decir qué significa "estar listo".

## Idea central
Una academia entregaba una invitación en papel (fecha, cinta, técnicas a demostrar). La cinta dejó de ser un misterio y se volvió preparación.
Pregunta de producto: ¿puede el software dar esa estructura a cualquier academia sin quitarle autoridad al profesor?

## Estado de la evidencia
Es un concepto diseñado. Según el propio caso de estudio, nada está medido todavía. Pendiente: probar el flujo de invitación con tres profesores y sus alumnos.

## Roles y navegación
- Alumno (móvil): Today · Progress · Academy · Open Mats · Profile.
- Profesor (escritorio): Dashboard · Students · Belts & Requirements · Evaluations · Open Mats · Community.
- Profesor (móvil): solo Attendance y Evaluate.

## MVP: PROPUESTA, sin aprobar
Objetivo: comprobar que un profesor marca técnicas en clase y que el alumno entiende qué le falta.
Dentro: academia y alumnos (mínimo), requisitos White → Blue editables, marcar "shown" en clase, invitación, preparación, evaluación sin conexión, decisión y registro de promoción.
Después: Open Mats, feed, perfil público, descubrimiento, cintas infantiles.
Orden que marca hoy Figma: flujos 04–09, luego Open Mat (10–12), luego administración (01–03, 13).

## Modelo de datos: BORRADOR derivado de las pantallas
- Academy; Membership (persona, academia, rol)
- BeltTrack (academia, de → a); Requirement (categoría, requerido/opcional, nivel)
- ShownMark (alumno, requisito, profesor, fecha)
- Evaluation (alumno, fecha, mensaje, estado); EvaluationResult (requisito: passed / needs-work / not-demonstrated, nota)
- Promotion (cinta, stripes, profesor, visibilidad: academy / profile / public)
- Attendance; OpenMat; OpenMatRequest
Estados de Requirement Row en Figma: not-yet, shown, passed, needs-work, not-demonstrated.

## Decisiones abiertas
1. **Dirección del Open Mat.** El caso de estudio y el escritorio del anfitrión (O07) dicen que se comparte al aprobar. El detalle (O03) la muestra completa a alguien que no es miembro y aún no pide entrar.
2. **Entrada automática.** O01 permite apagar la confirmación manual y entrar al instante. Choca con "Request, don't join".
4. **Porcentajes para el profesor.** El dashboard (A02) muestra 91% y 84%. La regla del alumno los prohíbe; falta decidir si aplica al profesor.
5. **Asistencia en el feed.** El post de promoción (S09) publica 312 clases; el perfil dice que la asistencia nunca es pública. Definir si el feed de academia cuenta como excepción.
6. **Idioma.** La UI está en inglés. Definir si el primer piloto es en español.
7. **Alta y acceso.** No encontré pantallas de registro, inicio de sesión ni de unirse a una academia.
8. **Menores.** Antes de admitirlos: consentimiento, visibilidad y fotos.
10. **"17 of 24" en S03.** La invitación muestra al alumno un total de requisitos. Contradice la regla 2 (nunca un total).
11. **Shown y Passed.** `ShownMark` y `EvaluationResult` están separados. Falta decidir si un "shown" de clase llega marcado a la evaluación y qué ve el alumno cuando algo queda en "needs-work".
12. **Deshacer una marca.** `ShownMark` no tiene revocación ni historial. Bloquea el primer corte.
13. **Editar requisitos con marcas existentes.** Si cambia un requisito, ¿la marca sigue valiendo? Define si `Requirement` lleva versiones.
14. **Privacidad por omisión.** Una invitación visible seguida de ninguna promoción revela un "Not yet". Tampoco está definido quién ve la nota de S05.
15. **Quién puede marcar.** ¿Solo el profesor principal, o también asistentes? Y "Not yet" es privado entre el alumno y ¿quién más? Bloquea el primer corte.

## Decisiones tomadas
- **Marcar en clase (antes #3), 2026-12-04.** Se marca dentro de Attendance: pasar lista, tocar al alumno, tocar la técnica. Marcar en clase se siente como pasar lista, no como evaluar; Evaluate queda para la ceremonia. Falta el diseño: no existe pantalla de Attendance móvil en Figma.
- **Fila de Asistencia, 2026-12-04.** Tocar la fila entera abre al alumno; la fila tiene un solo objetivo. La asistencia se muestra en la fila ("Here") pero se marca en la hoja del alumno ("Here today") o al marcar una técnica, que implica que estuvo. Si hoy ya tiene marcas, la asistencia no se puede quitar sin deshacerlas. Costo aceptado: quien solo vino a rodar cuesta dos toques (abrir y marcar).
- **Stack (antes #9), 2026-12-04.** App nativa con Expo (React Native), PowerSync para sincronización sin conexión (SQLite en el teléfono), Supabase (Postgres) como backend.
  - Privacidad de "Not yet" en dos capas: Row Level Security en Postgres y *sync rules* de PowerSync, para que los datos privados nunca se descarguen al dispositivo de quien no debe verlos.
  - Las marcas son eventos que solo se agregan (con ID generado en el teléfono), para que la sincronización pueda reintentar sin duplicar y quede historial.
  - Costos: Supabase y PowerSync tienen nivel gratuito para el piloto; Apple Developer 99 USD/año; Google Play 25 USD una vez. Verificar precios vigentes antes de contratar planes de pago.

## Métricas
El caso de estudio define las que el MVP debe mover; están en la sección 11 de la página "Presentation · Case study" (nodo 54:6). Ninguna tiene línea base.

## Datos ficticios a corregir si se usan como semilla
- "Saturday, Sep 13" y "Wednesday, September 10" no coinciden con 2026 (son domingo y jueves).
- Las clases de Alex no cuadran: 148 en su ficha (S01) y 312 en el post (S09).
