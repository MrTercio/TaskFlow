# Reflexión final

## Lo que me aportó usar IA

Durante TaskFlow, los asistentes me ayudaron a entender una función que ya tenía, a proponer cambios pequeños y a escribir documentación más organizada. La explicación de `renderMonth()` me permitió relacionar el calendario con las tareas guardadas. También pude pedir cambios concretos en más de un archivo y revisar la propuesta antes de aceptarla.

En la comparativa, ChatGPT y Claude coincidieron en la idea general de la refactorización. En el ejemplo de `chmod 7777`, Claude se equivocó al decir que el cuarto dígito sobraba; eso me recordó que una respuesta clara también puede contener un detalle técnico incorrecto. Por eso comparé las respuestas y conservé esa diferencia en las conclusiones.

En la prueba de JavaScript, ambos detectaron que dividir `0 / 0` produce `NaN`. Claude además explicó el caso `Infinity` y más entradas inválidas; ChatGPT mantuvo la corrección más concreta. Revisar las dos respuestas me ayudó a distinguir una guarda para el cero de una validación general de los datos.

## Beneficios y riesgos

**Beneficios que observé:**

- Puedo preguntar por una parte concreta del proyecto y obtener una explicación relacionada con el código.
- La IA puede proponer un primer borrador de una función, un cambio o una documentación.
- Pedir que limite los archivos y el alcance facilita revisar lo que cambió.
- Un prompt con ejemplos puede orientar el estilo de una sugerencia de redacción.

**Riesgos que tengo en cuenta:**

- La respuesta puede ser incorrecta o simplificar demasiado un concepto.
- Un cambio que parece pequeño puede afectar al formulario, los filtros o LocalStorage.
- Si pego información privada en una IA externa, esa información sale del dispositivo.
- Las funciones y atajos de Cursor pueden cambiar entre versiones. En mi versión no encontré la antigua edición inline con `Ctrl+K`; sí encontré Composer 2.5 en el selector de modelo y lo usé para proponer cambios en varios archivos.
- Un prompt de edición no aplica por sí solo un cambio con criterio: tengo que leer la respuesta y comprobar que conserva lo que quería decir.

## Cómo trabajé y qué haría distinto

Me resultó útil pedir cambios acotados, revisar los archivos afectados y conservar las explicaciones en Markdown. A veces una instrucción aplicada sin comprobar el contexto dejó de funcionar, así que para los próximos cambios describiría también el resultado esperado y revisaría la lógica que ya existe antes de aceptar una propuesta.

En el ejercicio de filtros fui añadiendo condiciones y comprobando la función en pasos. Escribí el código manualmente durante aproximadamente 1 h y 30 min, pero recibí explicaciones y fragmentos sugeridos por IA; por eso lo describo como implementación manual con apoyo de IA, no como una comparación completamente sin IA. Después separé esa lógica en `filterTasks()` dentro de la aplicación para que `renderTasks()` se centre en mostrar los resultados.

La ayuda **Ayuda IA** de TaskFlow copia un prompt al portapapeles, pero no envía tareas a ChatGPT ni a Claude automáticamente. Yo decido si pego el contenido en un servicio externo y reviso la sugerencia antes de usar **Editar**.

## Comparación con GitHub Copilot

Intenté instalar `GitHub.copilot` desde la CLI de VS Code 1.150.0. El intento no terminó: pidió `github.copilot-chat@0.48.1`, pero VS Code ya tiene Copilot Chat integrado en la versión `0.78.0` y rechazó la degradación. Después activé la experiencia integrada, inicié sesión y comparé Copilot con ChatGPT y Claude usando el mismo error de JavaScript. Los tres encontraron `NaN`; Copilot propuso la misma guarda estricta que ChatGPT (`total === 0`), mientras Claude explicó también los casos `Infinity`, `undefined` y otros valores falsy. [Guía oficial de Copilot en VS Code](https://code.visualstudio.com/docs/setup/copilot/).

En la comparación de herramientas, usé Cursor para consultar `renderMonth()`, enviar una selección al Agent y proponer cambios en varios archivos con Composer 2.5. En VS Code, usé Copilot para analizar el mismo caso de `calculateProgress(0, 0)`. En ese ejercicio, Copilot coincidió con ChatGPT en la corrección estricta; Cursor destacó en el flujo que probé para trabajar con contexto del proyecto y cambios multiarchivo. Esta comparación describe solo esas tareas: no hice una medición de velocidad ni ejecuté exactamente el mismo cambio multiarchivo con ambos.

## Conclusión personal

La IA me sirve como apoyo para aprender y avanzar, sobre todo cuando le explico bien qué parte quiero cambiar. No quiero copiar todo sin entenderlo: tengo que leer el código, probarlo en la aplicación y revisar los resultados. Para mí, la mejor forma de usarla en este proyecto es ir paso a paso, conservar mis decisiones y comprobar cualquier detalle importante con el código o con otra fuente.
