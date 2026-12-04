# Faixa

App para academias de Brazilian Jiu-Jitsu: hace legible el camino a una promoción de cinta sin quitarle autoridad al profesor. Segundo núcleo: Open Mats.

Responsable: Jonathan Cervantes (diseño y producto). Habla con él en español.

## Antes de escribir código
- Lee `docs/PRODUCT.md` y `docs/DESIGN.md`.
- El diseño en Figma es la fuente visual: archivo "Faixa — BJJ Academy Platform", key `LlQqLN3hEP1JJj2o7XtZRk`.
- Si algo está en "Decisiones abiertas", pregunta. No lo resuelvas por tu cuenta.
- Stack decidido: Expo (React Native) + PowerSync + Supabase. Ver "Decisiones tomadas" en `docs/PRODUCT.md`. Cualquier dependencia o servicio nuevo fuera de ese stack se propone con costos y espera aprobación.

## Reglas de producto (no negociables sin aprobación)
1. Solo el profesor marca un requisito como demostrado. El alumno nunca tiene checkbox.
2. El alumno ve Shown / Not yet shown por categoría. Nunca un porcentaje total.
3. "Not yet" es privado. Ninguna superficie de comunidad puede mostrarlo (garantízalo en permisos del backend, no solo en la UI).
4. Los números son registro, no veredicto. Ningún conteo promueve a nadie.
5. La cinta es la única notación de progreso: sin anillos ni barras.
6. Open Mat debe servir primero a una sola academia.
7. Logros = cosas que pasaron en el tatami. Sin insignias inventadas ni rankings.

## Reglas de diseño
- Tokens en `design/tokens.css`. No escribas colores, espacios ni radios sueltos.
- Modo Light para operar; modo Mat solo en ceremonia (invitación, resultado, promoción).
- Los colores de cinta solo se usan cuando significan una cinta.
- Evaluación en el tatami: una mano, objetivos grandes (56 px), sin conexión.
- "Not demonstrated" es neutro, no rojo.
- Fotos solo en ceremonia y comunidad, nunca detrás de datos o en herramientas.

## Forma de trabajar
- Un flujo completo a la vez, con estados de carga, vacío, error y sin conexión.
- Los datos de las pantallas son ficticios. No los trates como datos reales ni como métricas.
