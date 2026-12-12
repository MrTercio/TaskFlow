# Prompts y experimentos

## Registro de prompts

La comparación de las respuestas completas de ChatGPT y Claude está en [comparativa-asistentes.md](comparativa-asistentes.md). Aquí dejo los prompts ligados al trabajo sobre TaskFlow.

### Explicar código con contexto

**Prompt usado en Cursor:**

> Explícame esta función paso a paso. Indica qué datos recibe, qué modifica y cómo se relaciona con el resto de TaskFlow. No cambies ningún archivo.

**Contexto:** la selección `renderMonth(container, year, monthIndex)` de `js/app.js`.

### Detectar un error conocido en código

**Prompt enviado igual a ChatGPT, Claude y GitHub Copilot:**

> Actúa como revisor de JavaScript. Analiza este código. Indica qué resultado da cuando `completed` y `total` valen 0, cuál es el problema y propón una corrección que conserve el comportamiento en los demás casos. Explica brevemente el cambio.

```javascript
function calculateProgress(completed, total) {
  return Math.round((completed / total) * 100);
}

console.log(calculateProgress(0, 0));
```

**Resultado resumido:** los tres detectaron `NaN` y propusieron devolver `0` cuando el total es cero. ChatGPT y Copilot usaron una comprobación estricta; Claude también explicó otros valores falsy. Las respuestas y diferencias están registradas en [comparativa-asistentes.md](comparativa-asistentes.md), Prueba 4.

### Edición multiarchivo

**Prompt usado en Cursor Agent:**

> Añade una mejora pequeña de accesibilidad para la creación de tareas, modificando solo `index.html` y `js/app.js`. En `index.html`, coloca junto al formulario un elemento visualmente oculto con `class="sr-only"`, `id="task-status"`, `role="status"` y `aria-live="polite"`. En `js/app.js`, selecciona ese elemento y, solo cuando una tarea se haya validado y añadido, anuncia con `textContent`: `Tarea añadida: [descripción]`. Conserva el comportamiento actual del formulario, filtros y almacenamiento. No cambies otros archivos. Revisa y presenta la propuesta para que pueda revisar los dos archivos.

**Resultado registrado:** la propuesta añadió la región accesible en HTML y el anuncio después de guardar la tarea. Revisé y acepté ambos cambios.

### Cambiar búsqueda y filtros con Composer 2.5

**Modelo:** Composer 2.5, seleccionado en el selector de modelo de un Agent nuevo.

**Prompt usado:**

> Añade un botón «Limpiar filtros» junto a los controles de búsqueda y filtros. Al pulsarlo, borra el texto de búsqueda, restablece los filtros de prioridad, fecha y estado a «todos» y actualiza la lista. Modifica solo `index.html` y `js/app.js`. Muéstrame los cambios para revisarlos antes de aceptarlos.

**Resultado registrado:** la propuesta modificó ambos archivos; la apliqué y comprobé que la versión local funciona. El detalle del flujo está en [flujos-trabajo.md](flujos-trabajo.md).

## Refactorización, validaciones y JSDoc

En `js/app.js` la carga, guardado y validación de tareas están separados en `loadTasks()`, `saveTasks()`, `isValidDateKey()` y `validateTaskInput()`. Las funciones tienen comentarios JSDoc o documentación breve. La validación comprueba descripción, límite de 120 caracteres, prioridad permitida y fecha real; también se manejan errores de lectura y escritura de `localStorage`.

Para completar la refactorización de filtros, extraje las condiciones de `renderTasks()` y las agrupé en `filterTasks(taskList, filters, todayKey)`. `renderTasks()` reúne los valores de los controles, llama a esa función y se ocupa de mostrar la lista y el mensaje de resultados. La implementación y sus límites están descritos en [experimento-filtros.md](experimento-filtros.md).

## Rol y few-shot prompting en la ayuda de edición

TaskFlow ahora prepara un prompt para copiar cuando se pulsa **Ayuda IA** en el modo de edición. El prompt define un rol y dos ejemplos de entrada y salida; sirve para pedir a ChatGPT o Claude una redacción alternativa. La aplicación no envía automáticamente la tarea: la persona copia y pega el prompt, revisa la respuesta y la aplica con **Editar**.

**Rol:** asistente de productividad que mejora la redacción sin cambiar la intención.

**Ejemplos incluidos en el prompt:**

| Petición | Tarea | Resultado esperado |
|---|---|---|
| Hazla más clara | ordenar todo | Ordenar la habitación y guardar los objetos. |
| Hazla más breve | acabar de hacer las lecturas que mandó el profesor de inglés | Terminar las lecturas de inglés. |

**Instrucción final del prompt:** mejorar la tarea actual según el cambio solicitado, devolver solo una descripción en español de hasta 120 caracteres y no inventar fecha ni prioridad.

**Estado del experimento:** la aplicación genera el prompt con rol y ejemplos. No se guarda ni se envía la respuesta de un modelo; hay que pegarlo en ChatGPT o Claude y revisar su sugerencia antes de aplicarla. Por tanto, esto demuestra la preparación del few-shot prompt, pero no es una comparación cronometrada de las respuestas de ambos modelos.

## Problema complejo: combinar búsqueda y filtros

**Objetivo:** encontrar tareas por texto y combinar la búsqueda con estado, prioridad y fecha sin que un filtro anule los demás.

**Prompt de implementación utilizado en esta sesión:**

> En TaskFlow, añade búsqueda por descripción y filtros combinables por prioridad y fecha (hoy, próximas, vencidas y sin fecha). Conserva los filtros existentes de estado. Valida las entradas antes de guardar y muestra cuántas tareas coinciden. Añade etiquetas accesibles y no envíes los datos de las tareas a un servicio externo.

**Solución de referencia sin IA (diseño manual):** empezar con la lista de tareas y descartar una tarea si no coincide con el estado seleccionado; repetir la comprobación con la prioridad, la fecha y el texto. Una tarea solo aparece si pasa todos los criterios activos. Después, actualizar el mensaje de resultados.

**Solución asistida por IA aplicada al código:** `renderTasks()` combina esas condiciones en un único `filter()`. `getTodayKey()` compara las fechas locales en formato `YYYY-MM-DD`; la búsqueda compara la descripción sin distinguir mayúsculas. Se añadieron `task-search`, `priority-filter`, `date-filter` y `task-results`.

**Comparación:** ambas estrategias siguen la regla AND (todos los filtros activos deben coincidir). La solución sin IA queda como diseño de referencia; la implementación del proyecto se escribió con ayuda de IA. No medí tiempos ni ejecuté una prueba humana separada sin IA, así que no presento una diferencia de velocidad como resultado medido.

La práctica paso a paso de `filterTasks()` y su integración posterior como función reutilizable en `js/app.js` están descritas en [experimento-filtros.md](experimento-filtros.md). Escribí el código manualmente, pero recibí explicaciones y fragmentos sugeridos por IA; por eso la registro como **implementación manual con apoyo de IA**, no como una ejecución sin IA.

## MCP: consulta contextual del proyecto

Se configuró el servidor MCP de filesystem para leer únicamente la carpeta TaskFlow. A través de `read_text_file` se consultaron `index.html` y `js/app.js` para relacionar formulario, filtros, validaciones y guardado. El handshake MCP, el listado de herramientas y la lectura de archivos respondieron correctamente.

La configuración local se describe en [mcp-configuracion.md](mcp-configuracion.md). El archivo de configuración real se ignora en Git porque incluye la ruta local del equipo.
