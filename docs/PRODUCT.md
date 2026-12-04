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
3. **Marcar en clase.** El caso de estudio menciona un flujo móvil de 2 toques; no encontré esa pantalla. Tampoco una de asistencia móvil.
4. **Porcentajes para el profesor.** El dashboard (A02) muestra 91% y 84%. La regla del alumno los prohíbe; falta decidir si aplica al profesor.
5. **Asistencia en el feed.** El post de promoción (S09) publica 312 clases; el perfil dice que la asistencia nunca es pública. Definir si el feed de academia cuenta como excepción.
6. **Idioma.** La UI está en inglés. Definir si el primer piloto es en español.
7. **Alta y acceso.** No encontré pantallas de registro, inicio de sesión ni de unirse a una academia.
8. **Menores.** Antes de admitirlos: consentimiento, visibilidad y fotos.
9. **Plataforma y stack.** PWA, nativa o híbrida; backend; sincronización sin conexión.

## Métricas
El caso de estudio define las que el MVP debe mover; están en la sección 11 de la página "Presentation · Case study" (nodo 54:6). Ninguna tiene línea base.

## Datos ficticios a corregir si se usan como semilla
- "Saturday, Sep 13" y "Wednesday, September 10" no coinciden con 2026 (son domingo y jueves).
- Las clases de Alex no cuadran: 148 en su ficha (S01) y 312 en el post (S09).
