# Flujos de trabajo

## Cursor

### Chat contextual

- **Objetivo:** Entender cómo se dibuja un mes del calendario y qué ocurre al seleccionar uno de sus días.
- **Archivos que proporcioné como contexto:** `js/app.js`, seleccionando la función `renderMonth(container, year, monthIndex)`.
- **Prompt utilizado:** “Explícame esta función paso a paso. Indica qué datos recibe, qué modifica y cómo se relaciona con el resto de TaskFlow. No cambies ningún archivo.”
- **Resultado:** Cursor explicó cómo calcula los espacios antes del día 1, construye una celda por fecha, marca días con tareas, y muestra las tareas del día al pulsar una fecha. Distinguió el comportamiento del calendario pequeño y del anual.
- **Qué tuve que corregir:** No hice cambios al código durante este ejercicio. La respuesta explicó también el formato de fecha y los atributos de accesibilidad; los contrasté con el código seleccionado.

### Edición inline / edición de una selección

- **Objetivo:** Mejorar la legibilidad de `updateStats()` conservando su lógica.
- **Instrucción utilizada:** “Refactoriza únicamente la función `updateStats` seleccionada para mejorar su formato y legibilidad. Conserva exactamente la lógica, los nombres de variables y los valores que se muestran en el DOM. No cambies otros archivos.”
- **Qué ocurrió en Cursor:** En esta versión, `Ctrl+K` ya no abre el editor inline; añade la selección al Agent. La aplicación indicó que Inline Edit y el `Ctrl+K` de terminal están retirados.
- **Cambio propuesto:** Se ordenó el formato de la función `updateStats()` sin cambiar variables, cálculos, elementos del DOM ni los valores mostrados.
- **¿Lo acepté? ¿Por qué?:** Sí. Revisé la propuesta y acepté el cambio porque solo afectaba al formato y mantenía la misma lógica. Este ejercicio se hizo con una selección enviada al Agent, no con la antigua función Inline Edit.

### Composer: cambios en varios archivos

- **Objetivo:** Añadir un anuncio accesible cuando se crea una tarea correctamente.
- **Instrucción utilizada:** “Añade una mejora pequeña de accesibilidad para la creación de tareas, modificando solo `index.html` y `js/app.js`. En `index.html`, coloca junto al formulario un elemento visualmente oculto con `class="sr-only"`, `id="task-status"`, `role="status"` y `aria-live="polite"`. En `js/app.js`, selecciona ese elemento y, solo cuando una tarea se haya validado y añadido, anuncia con `textContent`: `Tarea añadida: [descripción]`. Conserva el comportamiento actual del formulario, filtros y almacenamiento. No cambies otros archivos. Revisa y presenta la propuesta para que pueda revisar los dos archivos.”
- **Herramienta disponible:** Busqué “Composer” en la paleta de comandos (`Ctrl+Shift+P`) y no apareció ningún comando con ese nombre. Para practicar una edición que afecta a varios archivos utilicé un Agent nuevo en el proyecto.
- **Archivos modificados:** `index.html` y `js/app.js`. Se agregó una región `role="status"` con `aria-live="polite"`, visualmente oculta con la clase `sr-only`; al terminar correctamente el alta, JavaScript anuncia `Tarea añadida: [descripción]`.
- **¿Qué revisé?:** Revisé la propuesta de ambos archivos y la acepté. El Agent informó que comprobó el anuncio en el navegador; el cambio mantiene la validación y el alta existentes.
- **Nota:** Este ejercicio muestra una edición multiarchivo asistida por Agent. En la versión instalada no pude usar Composer porque no aparece como función/comando.

### Atajos y ejemplos de productividad

| Atajo | Qué hace en esta versión | Ejemplo de uso en TaskFlow |
|---|---|---|
| `Ctrl+Shift+P` | Abre la paleta de comandos. | Busqué “Composer” para comprobar si estaba disponible. |
| `Ctrl+K` con código seleccionado | Envía o adjunta la selección al Agent; ya no abre Inline Edit en esta versión. | Seleccioné `updateStats()` y pedí una mejora de formato limitada a esa función. |

- **Cómo me ayudó:** La paleta me permitió localizar comandos; seleccionar una función concreta hizo que la petición al Agent tuviera un contexto acotado. Para cambios que abarcan varios archivos, el Agent pudo proponerlos juntos para revisarlos antes de aceptarlos.
- **Observación:** Los atajos y las funciones pueden variar entre versiones de Cursor. Documenté lo que observé en la versión que utilicé.
