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
let currentFilter = "all";
let isEditMode = false;
const STORAGE_KEY = "taskflow-tasks";
const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let tasks = Array.isArray(savedTasks) ? savedTasks : [];
const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const weekdays = ["L", "M", "X", "J", "V", "S", "D"];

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

        dayButton.type = "button";
        dayButton.className = `${daySize} m-0 grid place-items-center rounded-full border-0 bg-transparent p-0 text-[12px] leading-none text-[#1f3937] hover:bg-[#f3e4e7] focus-visible:bg-[#f3e4e7]`;
        dayButton.textContent = day;
        const weekColumn = (emptyDays + day - 1) % 7;
        const tasksForDay = tasks.filter((task) => task.date === dateKey);

        if (weekColumn >= 5 && tasksForDay.length === 0) {
            dayButton.classList.add("text-[#d0002a]");
        }

        if (tasksForDay.length > 0) {
            dayButton.classList.add(
                "bg-[#d0002a]",
                "font-bold",
                "text-white",
                "hover:bg-[#a80022]",
                "focus-visible:bg-[#a80022]"
            );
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
function renderTasks (){
    renderCalendars();
    list.replaceChildren();
const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "completed") {
        return task.completed;
    }

    if (currentFilter === "pending") {
        return !task.completed;
    }

    return true;
})
    for (const task of visibleTasks) {
        const item = document.createElement("li");
        const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = task.completed;

checkbox.addEventListener("change", function () {
    task.completed = checkbox.checked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
});

const label = document.createElement("label");
label.className = "inline-flex items-center gap-2";
label.append(checkbox, ` ${task.description}`);
const priorityBadge = document.createElement("span");
const priority = ["baja", "media", "alta"].includes(task.priority)
    ? task.priority
    : "media";
const priorityClasses = {
    baja: "bg-[#dcfce7] text-[#166534]",
    media: "bg-[#fef3c7] text-[#92400e]",
    alta: "bg-[#fee2e2] text-[#b91c1c]"
};
priorityBadge.className = `ml-2 inline-block rounded-full px-2 py-1 text-xs font-bold capitalize ${priorityClasses[priority]}`;
priorityBadge.textContent = `Prioridad ${priority}`;
item.append(label, priorityBadge);
if (isEditMode) {
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Editar";
    editButton.className = "mx-2 cursor-pointer border-0 bg-transparent px-2 py-1 text-[#111827] hover:underline focus-visible:underline";

        editButton.addEventListener("click", function () {
        const newDescription = prompt(
            "Escribe la nueva descripción:",
            task.description
        );

        if (newDescription === null || newDescription.trim() === "") {
            return;
        }

        task.description = newDescription.trim();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        renderTasks();
    });

    item.append(editButton);
}
const deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.textContent = "Eliminar";
deleteButton.className = "mx-2 cursor-pointer border-0 bg-transparent px-2 py-1 text-[#b91c1c] hover:bg-transparent focus-visible:outline-2";

deleteButton.addEventListener("click", function () {
    tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
});

item.append(deleteButton);
        item.dataset.taskId = task.id;
        list.append(item)
    }
    updateStats();
    renderReminders();
}
renderTasks();
filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});
editModeButton.addEventListener("click", function () {
    isEditMode = !isEditMode;
    editModeButton.textContent = isEditMode
    ? "Salir de la edición"
    : "Modificar Tareas";

    renderTasks();
})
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

    const description =input.value.trim();

    if (description === "") {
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    taskStatus.textContent = `Tarea añadida: ${description}`;
    renderTasks();
    form.reset();
})
