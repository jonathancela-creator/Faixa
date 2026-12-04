# Test de usabilidad · Asistencia (profesor)

Prototipo: app en modo test, artefacto `Faixa · Attendance (test)`. Es la app real con datos ficticios, sin panel de demo.
Recargar la página la reinicia: hazlo entre participantes.

## Qué queremos aprender
1. **¿Se descubre la asistencia dentro de la hoja?** Es el riesgo de la decisión "la fila entera abre al alumno". Si el profesor busca un círculo en la fila y no lo encuentra, el patrón falla.
2. **¿Marcar en clase se siente como pasar lista o como evaluar?** Es la apuesta de la decisión #3.
3. **¿Se entiende y se usa deshacer?** Esto informa la decisión abierta #12.
4. **¿Sin conexión da confianza o da miedo?**
5. **¿Qué espera ver el profesor que no está?** (asistencia completa, notas, otro orden).

## Participantes
5 profesores o asistentes que dan clase al menos una vez por semana. Con 5 aparecen la mayoría de los problemas grandes. Si es posible, incluye uno que nunca haya usado una app para su academia.

## Preparación
- El teléfono del participante o uno de prueba, con el link abierto en el navegador y la página recargada.
- Que el participante lo sostenga con una mano, de pie. En el tatami no hay mesa.
- Graba la pantalla y las manos si lo permite. Toma el tiempo de cada tarea.
- La app está en inglés (la decisión #6, idioma, sigue abierta). Si el participante no lee inglés con soltura, anótalo: confunde los resultados.

## Guion (25–30 min)

**Inicio (2 min).** "Estamos probando la app, no a ti. Si algo no se entiende, es culpa del diseño. Piensa en voz alta: lo que buscas, lo que esperas que pase. No te voy a ayudar durante las tareas, pero al final te cuento todo."

**Contexto.** "Imagina que estás dando Fundamentals a las 7 de la noche. Ya pasaste lista a casi todos."

Lee cada tarea tal cual. No uses las palabras de la interfaz ("check in", "mark", "shown").

| # | Tarea | Éxito | Qué observar |
|---|---|---|---|
| 1 | "Sofía Herrera acaba de llegar tarde. Regístrala." | Sofía aparece con "Here" | ¿Busca un control en la fila? ¿Abre la hoja? ¿Encuentra "Here today"? ¿Cuánto tarda? |
| 2 | "Viste a Luis Cano hacer un scissor sweep limpio. Anótalo." | Scissor sweep marcado a Luis | ¿Entiende que las categorías son chips? ¿Encuentra Sweeps? |
| 3 | "Te equivocaste: no fue Luis, fue Valeria Núñez. Corrígelo." | Luis sin la marca, Valeria con ella | ¿Usa Undo, o vuelve a Luis y toca la técnica? ¿Cuál le parece más natural? |
| 4 | "Marco Ruiz hizo un knee cut pass. Anótalo." | Descubre que ya estaba demostrado | ¿Lo encuentra en "Already shown"? ¿Se frustra al no verlo en la lista? |
| 5 | (Pon el teléfono en modo avión.) "Se cayó el wifi del gimnasio. Tomás Vidal hizo un double leg. Anótalo." Luego quita el modo avión. | Marca guardada; ve "Synced" | ¿Duda? ¿Lee el aviso? ¿Confía en que se guardó? |
| 6 | "Sin contar: ¿quién no ha llegado?" | Nombra a quien falta | ¿Escanea los "Here"? ¿Es rápido? |

**Después de cada tarea:** "Del 1 al 5, ¿qué tan fácil fue?"

**Cierre (5 min).**
- "¿Usarías esto en medio de una clase? ¿En qué momento?"
- "¿Qué te hizo dudar?"
- "Cuando anotaste a Luis, ¿sentiste que lo estabas evaluando o que estabas tomando nota?"
- "¿Pasar lista completa te importa? ¿Para qué la usas hoy?" (Esto informa la pregunta abierta sobre "Everyone's here".)
- "Si tu alumno pudiera ver esto, ¿qué debería ver y qué no?" (Esto informa la regla 3 y la decisión #14.)

## Registro por participante
| Tarea | Éxito (sí / con ayuda / no) | Tiempo | Facilidad 1–5 | Citas y observaciones |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

## Cómo leer los resultados
- **Tarea 1 es la decisiva.** Si 2 o más de 5 no encuentran "Here today" sin ayuda, revisamos el patrón. Opciones: un gesto en la fila, "Everyone's here" o volver al círculo.
- **Tarea 3:** si nadie usa Undo, el aviso puede ser más corto o desaparecer antes. Si todos lo usan, es la vía principal de corrección.
- **Tarea 4:** si frustra, "Already shown" necesita estar más visible o ser tocable.
- Los números de 5 personas son señales, no métricas. Lo que más vale son las citas.

## Limitaciones del prototipo
- Datos ficticios: los mismos 18 requisitos para todas las cintas. Un profesor puede notarlo (por ejemplo, Tomás va de azul a morada con técnicas de blanca). Si pasa, explica que es una limitación del prototipo.
- La flecha de atrás y el menú (···) no hacen nada.
- Nada se guarda entre visitas.
