# Experimento: búsqueda y filtros de tareas

## Objetivo

Practicar cómo filtrar una lista de tareas por varios criterios y comparar la estrategia escrita paso a paso con la que ya usa TaskFlow.

## Implementación manual con apoyo de IA

Escribí la función `filterTasks()` en `experimento-filtros-manual-guiado.js`, añadiendo un criterio cada vez. La IA me explicó la lógica y me sugirió fragmentos y dónde colocarlos; yo los escribí en el archivo, revisé los errores y comprobé el resultado. Según mi estimación, dediqué **1 h y 30 min** al ejercicio. Por tanto, fue una implementación manual con apoyo de IA, no una prueba completamente sin IA.

La función devuelve una lista nueva y deja pasar una tarea solo si cumple todos los criterios activos:

- **Estado:** todas, pendientes o completadas.
- **Prioridad:** todas o una prioridad concreta.
- **Fecha:** todas, hoy, próximas, vencidas o sin fecha.
- **Búsqueda:** texto incluido en la descripción, sin distinguir mayúsculas de minúsculas.

Las fechas usan el formato `YYYY-MM-DD`. Con ese formato, comparar las claves como texto permite distinguir fechas anteriores, iguales o posteriores a hoy. Las tareas vencidas se excluyen si ya están completadas; las próximas requieren una fecha posterior a hoy.

## Integración en TaskFlow

Refactoricé `renderTasks()` en `js/app.js`: ahora obtiene los valores de los controles y delega la selección a `filterTasks(taskList, filters, todayKey)`. Así, el renderizado de la lista queda separado de la lógica que decide qué tareas coinciden. La aplicación conserva el filtro de estado, prioridad, fecha y descripción.

La misma función experimental está documentada con JSDoc. En `js/app.js`, JSDoc también describe los parámetros y el resultado de la función integrada.

## Comparación de enfoques

| Enfoque | Cómo se resolvió | Observación |
|---|---|---|
| Manual con apoyo de IA | Escribí `filterTasks()` agregando primero estado y luego prioridad, fechas y búsqueda. La IA explicó la lógica y sugirió fragmentos durante el proceso. | Me ayudó a entender por qué cada condición devuelve `false` cuando una tarea no coincide. No fue una prueba sin IA. |
| Asistido en el proyecto | La lógica equivalente quedó integrada en `js/app.js` y `renderTasks()` llama a la función reutilizable. | Separar filtrado y renderizado hace más fácil localizar y mantener los criterios. |

Confirmé que la función manual se comportaba correctamente al probarla. El tiempo de 1 h y 30 min es mi estimación del ejercicio; no hice una medición comparativa de velocidad ni una prueba independiente sin IA. Tampoco añadí pruebas automatizadas para este ejercicio.

## Qué aprendí

1. Cada criterio debe aplicarse a la tarea actual dentro del callback de `filter()`.
2. Devolver `false` descarta esa tarea; devolver `true` permite que pase los criterios restantes.
3. Las condiciones combinadas forman una regla AND: si falla un solo filtro activo, la tarea no aparece.
4. La función debe devolver la lista filtrada, mientras que el renderizado se encarga de mostrarla.

## Validación existente en la aplicación

En `js/app.js`, `validateTaskInput()` comprueba que la descripción no esté vacía, que no supere 120 caracteres, que la prioridad pertenezca a las opciones permitidas y que la fecha represente un día válido. `loadTasks()` también normaliza o descarta datos guardados que no cumplen la estructura mínima. Estas funciones tienen documentación JSDoc.
