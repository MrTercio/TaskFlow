/**
 * Filtra una lista de tareas combinando estado, prioridad, fecha y búsqueda.
 * Cada criterio activo se aplica a la vez: una tarea debe cumplirlos todos.
 *
 * La comparación de fechas funciona con claves en formato YYYY-MM-DD.
 * La búsqueda no distingue entre mayúsculas y minúsculas.
 *
 * Nota del experimento: esta función se escribió manualmente siguiendo
 * indicaciones y aclaraciones de IA; por tanto, no es un ejercicio sin ayuda.
 *
 * @param {Array<{completed: boolean, priority: string, date?: string, description: string}>} tasks Tareas que se quieren filtrar.
 * @param {{status?: "all" | "pending" | "completed", priority?: string, date?: "all" | "today" | "upcoming" | "overdue" | "unscheduled", search?: string}} filters Criterios seleccionados. Usa "all" para no filtrar por prioridad o fecha.
 * @param {string} todayKey Fecha actual en formato YYYY-MM-DD.
 * @returns {Array<{completed: boolean, priority: string, date?: string, description: string}>} Tareas que cumplen todos los criterios activos.
 */
function filterTasks(tasks, filters, todayKey) {
    return tasks.filter((task) => {
        // Filtra por estado; "all" deja pasar tareas completadas y pendientes.
        if (filters.status === "pending" && task.completed) {
            return false;
        }
        if (filters.status === "completed" && !task.completed) {
            return false;
        }

        // "all" deja pasar cualquier prioridad.
        if (filters.priority && filters.priority !== "all" && task.priority !== filters.priority) {
            return false;
        }

        // Aplica el criterio de fecha seleccionado.
        if (filters.date === "today" && task.date !== todayKey) {
            return false;
        }
        if (filters.date === "upcoming" && (!task.date || task.date <= todayKey)) {
            return false;
        }
        if (
            filters.date === "overdue" &&
            (task.completed || !task.date || task.date >= todayKey)
        ) {
            return false;
        }
        if (filters.date === "unscheduled" && task.date) {
            return false;
        }

        // Si hay texto de búsqueda, exige que aparezca en la descripción.
        if (
            filters.search &&
            !task.description.toLowerCase().includes(filters.search.toLowerCase())
        ) {
            return false;
        }

        return true;
    });
}
