# Configuración y consulta con MCP

## Qué configuré

Usé el servidor oficial de filesystem de Model Context Protocol para que el agente pueda consultar archivos del proyecto. La configuración del equipo está en `.cursor/mcp.json`; se limita a la carpeta local `C:\Users\Matias\TaskFlow` y arranca con `--read-only`. No tiene acceso a otros directorios ni permiso para modificar archivos.

El archivo local se excluye de Git porque contiene la ruta de este ordenador. Para usarlo en otro equipo, cambia ese argumento por la ruta de la copia local de TaskFlow.

El servidor es `@modelcontextprotocol/server-filesystem` versión `2.4.2`. En este equipo se dispone de Node.js `v26.15.0`. Se puede ejecutar así desde PowerShell:

```powershell
npx.cmd -y @modelcontextprotocol/server-filesystem@2.4.2 --read-only C:\Users\Matias\TaskFlow
```

## Comprobación y consulta contextual

Inicié el servidor y confirmé la negociación MCP (`initialize`), el listado de herramientas (`tools/list`) y la lectura de archivos (`read_text_file`). La consulta contextual consistió en leer el formulario de `index.html` y la lógica de `js/app.js` para relacionar los controles de búsqueda/filtro con la validación y el almacenamiento.

La respuesta incluyó las herramientas de lectura y la lectura de los archivos se completó dentro del directorio permitido. El servidor quedó detenido después de la consulta.

## Uso y límites

MCP permite que un cliente compatible consulte datos con herramientas de un servidor. Aquí se usó solo para lectura y como contexto del proyecto. No se conectó GitHub, no se configuró ninguna clave y no se subieron archivos.

Referencias: [MCP en Agents Window y compatibilidad con `.cursor/mcp.json`](https://docs.grok.com/build/agents-window/mcp) · [servidor filesystem oficial](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem).
