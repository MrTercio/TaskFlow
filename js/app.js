const form = document.querySelector("#task-form");
const taskStatus = document.querySelector("#task-status");
const input = document.querySelector("#task-input");
const dateInput = document.querySelector("#task-date");
const priorityInput = document.querySelector("#task-priority");
const list = document.querySelector("#task-list");
const editModeButton = document.querySelector("#edit-mode-button");
const homePage = document.querySelector("#inicio");
const calendarPage = document.querySelector("#calendario");
const pageLinks = document.querySelectorAll("[data-view]");
const miniCalendar = document.querySelector("#mini-calendar");
const yearCalendar = document.querySelector("#year-calendar");
const miniCalendarTasks = document.querySelector("#mini-calendar-tasks");
const selectedDayDate = document.querySelector("#selected-day-date");
const selectedDayTasks = document.querySelector("#selected-day-tasks");
const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");
const progressCount = document.querySelector("#progress-count");
const remindersList = document.querySelector("#reminders-list");
const filterButtons = document.querySelectorAll("[data-filter]");
const taskSearchInput = document.querySelector("#task-search");
const priorityFilterInput = document.querySelector("#priority-filter");
const dateFilterInput = document.querySelector("#date-filter");
const clearFiltersButton = document.querySelector("#clear-filters");
const taskResults = document.querySelector("#task-results");
const validPriorities = ["baja", "media", "alta"];
const maxDescriptionLength = 120;
let currentFilter = "all";
let isEditMode = false;
const STORAGE_KEY = "taskflow-tasks";

/**
 * Carga tareas guardadas y descarta entradas que no tengan la estructura mínima.
 * @returns {Array<{id: string, description: string, date: string, priority: string, completed: boolean}>}
 */
function loadTasks() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!Array.isArray(savedTasks)) return [];

        return savedTasks
            .filter((task) => task && typeof task.id === "string" && typeof task.description === "string")
            .map((task) => ({
                id: task.id,
                description: task.description.trim(),
                date: typeof task.date === "string" && isValidDateKey(task.date) ? task.date : "",
                priority: validPriorities.includes(task.priority) ? task.priority : "media",
                completed: task.completed === true
            }))
            .filter((task) => task.description.length > 0);
    } catch (error) {
        console.error("No se pudieron cargar las tareas guardadas.", error);
        return [];
    }
}

/** Guarda el estado actual y anuncia si el navegador no permite almacenarlo. */
function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        return true;
    } catch (error) {
        console.error("No se pudieron guardar las tareas.", error);
        taskStatus.textContent = "No se pudieron guardar los cambios en este navegador.";
        return false;
    }
}

/** Devuelve la fecha local de hoy como YYYY-MM-DD. */
function getTodayKey() {
    const today = new Date();
    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}

/** Comprueba que una fecha del input represente un día real del calendario. */
function isValidDateKey(value) {
    if (!value) return true;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return false;

    const [, year, month, day] = match.map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day;
}

/**
 * Valida los campos de una tarea antes de crearla o guardar una edición.
 * @param {string} description Descripción que se mostrará en la lista.
 * @param {string} date Fecha opcional en formato YYYY-MM-DD.
 * @param {string} priority Prioridad seleccionada.
 * @returns {string|null} Mensaje de error o null si los campos son válidos.
 */
function validateTaskInput(description, date, priority) {
    if (!description) return "Escribe una descripción para la tarea.";
    if (description.length > maxDescriptionLength) {
        return `La descripción no puede superar ${maxDescriptionLength} caracteres.`;
    }
    if (!validPriorities.includes(priority)) return "Selecciona una prioridad válida.";
    if (!isValidDateKey(date)) return "Selecciona una fecha válida.";
    return null;
}

let tasks = loadTasks();
const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const weekdays = ["L", "M", "X", "J", "V", "S", "D"];

/**
 * Dibuja la cuadrícula de un mes dentro del calendario indicado.
 * @param {HTMLElement} container Elemento que recibirá el mes.
 * @param {number} year Año que se representa.
 * @param {number} monthIndex Mes entre 0 (enero) y 11 (diciembre).
 * @returns {void}
 */
function renderMonth(container, year, monthIndex) {
    const isMini = container === miniCalendar;
    const daySize = isMini ? "size-[26px]" : "size-[30px]";
    const monthSection = document.createElement("section");
    monthSection.className = "min-w-0";

    const title = document.createElement("h3");
    title.className = `mb-1.5 bg-[#d0002a] px-1.5 py-1 text-center font-normal uppercase text-white ${isMini ? "text-xs" : "text-sm"}`;
    title.textContent = monthNames[monthIndex];

    const grid = document.createElement("div");
    grid.className = "grid grid-cols-7 items-center justify-items-center gap-y-0.5";

    weekdays.forEach((weekdayName, index) => {
        const weekday = document.createElement("span");
        weekday.className = `${daySize} grid place-items-center text-xs leading-none`;
        if (index >= 5) {
            weekday.classList.add("text-[#d0002a]");
        }
        weekday.textContent = weekdayName;
        grid.append(weekday);
    });

    const firstDay = new Date(year, monthIndex, 1).getDay();
    const emptyDays = (firstDay + 6) % 7;

    for (let i = 0; i < emptyDays; i++) {
        const emptyCell = document.createElement("span");
        emptyCell.className = `${daySize} grid place-items-center`;
        grid.append(emptyCell);
    }

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const dayButton = document.createElement("button");
        const weekColumn = (emptyDays + day - 1) % 7;
        const tasksForDay = tasks.filter((task) => task.date === dateKey);
        const hasTasks = tasksForDay.length > 0;
        dayButton.type = "button";
        dayButton.className = `${daySize} m-0 grid place-items-center rounded-full border-0 p-0 text-[12px] leading-none ${hasTasks
            ? "bg-[#d0002a] font-bold text-white hover:bg-[#a80022] focus-visible:bg-[#a80022]"
            : "bg-transparent text-[#1f3937] hover:bg-[#f3e4e7] focus-visible:bg-[#f3e4e7]"
        }`;
        dayButton.textContent = day;

        if (weekColumn >= 5 && !hasTasks) {
            dayButton.classList.add("text-[#d0002a]");
        }

        const taskCount = tasksForDay.length === 1
            ? "1 tarea"
            : tasksForDay.length + " tareas";
        dayButton.setAttribute(
            "aria-label",
            day + " de " + monthNames[monthIndex] + ", " + taskCount
        );

        dayButton.addEventListener("click", function () {
            const selectedDate = new Date(year, monthIndex, day, 12);
            const dateLabel = selectedDate.toLocaleDateString("es-ES", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            if (container === miniCalendar) {
                const descriptions = tasksForDay
                    .map((task) => task.description)
                    .join(", ");
                miniCalendarTasks.textContent = tasksForDay.length > 0
                    ? dateLabel + ": " + descriptions
                    : dateLabel + ": No hay tareas.";
                return;
            }

            selectedDayDate.textContent = dateLabel;
            selectedDayTasks.replaceChildren();

            if (tasksForDay.length === 0) {
                const emptyMessage = document.createElement("li");
                emptyMessage.textContent = "No hay tareas para este día.";
                selectedDayTasks.append(emptyMessage);
                return;
            }

            for (const task of tasksForDay) {
                const taskItem = document.createElement("li");
                taskItem.textContent = task.description;
                selectedDayTasks.append(taskItem);
            }
        });

        grid.append(dayButton);
    }

    monthSection.append(title, grid);
    container.append(monthSection);
}

/** Actualiza el calendario del mes actual y la vista de los doce meses. */
function renderCalendars() {
    const today = new Date();
    const year = today.getFullYear();

    miniCalendar.replaceChildren();
    renderMonth(miniCalendar, year, today.getMonth());

    yearCalendar.replaceChildren();

    for (let monthIndex = 0; monthIndex < 12; monthIndex++) {
        renderMonth(yearCalendar, year, monthIndex);
    }
}

function renderReminders() {
    remindersList.replaceChildren();

    const pendingWithDate = tasks
        .filter((task) => !task.completed && task.date)
        .sort((a, b) => a.date.localeCompare(b.date));

    if (pendingWithDate.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No tienes recordatorios pendientes.";
        remindersList.append(message);
        return;
    }

    const today = new Date();
    const todayKey = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    for (const task of pendingWithDate) {
        const item = document.createElement("li");
        const date = new Date(`${task.date}T12:00:00`);
        const formattedDate = date.toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        item.textContent = `${formattedDate}: ${task.description}`;

        if (task.date < todayKey) {
            item.classList.add("font-bold", "text-[#b91c1c]");
        }

        remindersList.append(item);
    }
}

/** Actualiza los contadores de tareas y el porcentaje completado. */
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalCount.textContent = total;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
    progressCount.textContent = `${progress}%`;
}

/**
 * Devuelve las tareas que cumplen todos los filtros activos.
 * Las fechas se comparan como claves YYYY-MM-DD para conservar el orden cronológico.
 *
 * @param {Array<{completed: boolean, priority: string, date: string, description: string}>} taskList Tareas que se van a filtrar.
 * @param {{status: string, priority: string, date: string, search: string}} filters Filtros de estado, prioridad, fecha y texto.
 * @param {string} todayKey Fecha local actual en formato YYYY-MM-DD.
 * @returns {Array<{completed: boolean, priority: string, date: string, description: string}>} Tareas que coinciden con todos los filtros.
 */
function filterTasks(taskList, filters, todayKey) {
    const searchTerm = filters.search.trim().toLocaleLowerCase("es");

    return taskList.filter((task) => {
        if (filters.status === "completed" && !task.completed) return false;
        if (filters.status === "pending" && task.completed) return false;
        if (filters.priority !== "all" && task.priority !== filters.priority) return false;
        if (searchTerm && !task.description.toLocaleLowerCase("es").includes(searchTerm)) return false;

        if (filters.date === "today" && task.date !== todayKey) return false;
        if (filters.date === "upcoming" && (!task.date || task.date <= todayKey)) return false;
        if (filters.date === "overdue" && (task.completed || !task.date || task.date >= todayKey)) return false;
        if (filters.date === "unscheduled" && task.date) return false;

        return true;
    });
}

/** Renderiza las tareas aplicando filtros de estado, prioridad, fecha y texto. */
function renderTasks() {
    renderCalendars();
    list.replaceChildren();
    const todayKey = getTodayKey();
    const visibleTasks = filterTasks(tasks, {
        status: currentFilter,
        priority: priorityFilterInput.value,
        date: dateFilterInput.value,
        search: taskSearchInput.value
    });

    const resultLabel = visibleTasks.length === 1 ? "tarea" : "tareas";
    taskResults.textContent = `${visibleTasks.length} ${resultLabel} mostradas.`;

    if (visibleTasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.textContent = tasks.length === 0
            ? "Aún no tienes tareas. Añade una para empezar."
            : "No hay tareas que coincidan con estos filtros.";
        list.append(emptyItem);
    }

    for (const task of visibleTasks) {
        const item = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            if (!saveTasks()) {
                task.completed = !checkbox.checked;
                checkbox.checked = task.completed;
                return;
            }
            renderTasks();
        });

        const label = document.createElement("label");
        label.className = "inline-flex items-center gap-2";
        label.append(checkbox, ` ${task.description}`);

        const priorityBadge = document.createElement("span");
        const priorityClasses = {
            baja: "bg-[#dcfce7] text-[#166534]",
            media: "bg-[#fef3c7] text-[#92400e]",
            alta: "bg-[#fee2e2] text-[#b91c1c]"
        };
        priorityBadge.className = `ml-2 inline-block rounded-full px-2 py-1 text-xs font-bold capitalize ${priorityClasses[task.priority]}`;
        priorityBadge.textContent = `Prioridad ${task.priority}`;
        item.append(label, priorityBadge);

        if (isEditMode) {
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Editar";
            editButton.className = "mx-2 cursor-pointer border-0 bg-transparent px-2 py-1 text-[#111827] hover:underline focus-visible:underline";
            editButton.addEventListener("click", function () {
                const newDescription = prompt("Escribe la nueva descripción:", task.description);
                if (newDescription === null) return;

                const cleanedDescription = newDescription.trim();
                const validationError = validateTaskInput(cleanedDescription, task.date, task.priority);
                if (validationError) {
                    taskStatus.textContent = validationError;
                    return;
                }

                const previousDescription = task.description;
                task.description = cleanedDescription;
                if (!saveTasks()) {
                    task.description = previousDescription;
                    return;
                }
                taskStatus.textContent = "Tarea actualizada.";
                renderTasks();
            });
            item.append(editButton);

            const aiHelpButton = document.createElement("button");
            aiHelpButton.type = "button";
            aiHelpButton.textContent = "Ayuda IA";
            aiHelpButton.title = "Copia una instrucción para pedir ayuda a ChatGPT o Claude";
            aiHelpButton.className = "mx-2 cursor-pointer border-0 bg-transparent px-2 py-1 text-[#111827] hover:underline focus-visible:underline";
            aiHelpButton.addEventListener("click", function () {
                prepareAiEditPrompt(task);
            });
            item.append(aiHelpButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Eliminar";
        deleteButton.className = "mx-2 cursor-pointer border-0 bg-transparent px-2 py-1 text-[#b91c1c] hover:bg-transparent focus-visible:outline-2";
        deleteButton.addEventListener("click", function () {
            const previousTasks = tasks;
            tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
            if (!saveTasks()) {
                tasks = previousTasks;
                return;
            }
            renderTasks();
        });

        item.append(deleteButton);
        item.dataset.taskId = task.id;
        list.append(item);
    }
    updateStats();
    renderReminders();
}

/** Copia al portapapeles una petición que el usuario puede pegar en su asistente de IA. */
async function prepareAiEditPrompt(task) {
    const instruction = prompt("¿Qué te gustaría cambiar o mejorar de esta tarea?", "Hazla más clara y breve");
    if (instruction === null || !instruction.trim()) return;

    const aiPrompt = [
        "Rol: eres un asistente de productividad que mejora la redacción de tareas sin cambiar su intención.",
        "Ejemplos:",
        'Petición: "Hazla más clara" | Tarea: "ordenar todo" | Resultado: "Ordenar la habitación y guardar los objetos."',
        'Petición: "Hazla más breve" | Tarea: "acabar de hacer las lecturas que mandó el profesor de inglés" | Resultado: "Terminar las lecturas de inglés."',
        `Tarea actual: ${task.description}`,
        `Cambio solicitado: ${instruction.trim()}`,
        `Devuelve solo una descripción en español de máximo ${maxDescriptionLength} caracteres. No añadas una fecha ni una prioridad.`
    ].join("\n");

    try {
        if (!navigator.clipboard?.writeText) throw new Error("El portapapeles no está disponible.");
        await navigator.clipboard.writeText(aiPrompt);
        taskStatus.textContent = "Prompt copiado. Pégalo en ChatGPT o Claude y luego usa Editar para aplicar la sugerencia.";
    } catch (error) {
        window.prompt("Copia este prompt y pégalo en tu asistente de IA:", aiPrompt);
        taskStatus.textContent = "Después de obtener una sugerencia, usa Editar para aplicarla.";
    }
}
renderTasks();
filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});
taskSearchInput.addEventListener("input", renderTasks);
priorityFilterInput.addEventListener("change", renderTasks);
dateFilterInput.addEventListener("change", renderTasks);
clearFiltersButton.addEventListener("click", function () {
    taskSearchInput.value = "";
    priorityFilterInput.value = "all";
    dateFilterInput.value = "all";
    currentFilter = "all";
    renderTasks();
});
editModeButton.addEventListener("click", function () {
    isEditMode = !isEditMode;
    editModeButton.textContent = isEditMode
    ? "Salir de la edición"
    : "Modificar Tareas";

    renderTasks();
});
pageLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const showCalendar = link.dataset.view === "calendar";
        homePage.hidden = showCalendar;
        calendarPage.hidden = !showCalendar;
    });
});
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = input.value.trim();

    const validationError = validateTaskInput(description, dateInput.value, priorityInput.value);
    if (validationError) {
        taskStatus.textContent = validationError;
        return;
    }

    const task = {
        id: crypto.randomUUID(),
        description: description,
        date: dateInput.value,
        priority: priorityInput.value,
        completed: false
    };
    tasks.push(task);
    if (!saveTasks()) {
        tasks.pop();
        return;
    }
    taskStatus.textContent = `Tarea añadida: ${description}`;
    renderTasks();
    form.reset();
});
