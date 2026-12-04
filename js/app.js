const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const editModeButton = document.querySelector("#edit-mode-button");
const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");
const progressCount = document.querySelector("#progress-count");
const filterButtons = document.querySelectorAll("[data-filter]");
let currentFilter = "all";
let isEditMode = false;
const STORAGE_KEY = "taskflow-tasks";
const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let tasks = Array.isArray(savedTasks) ? savedTasks : [];
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const progress =  total === 0
    ? 0
    : Math.round ((completed / total) * 100);

    totalCount.textContent = total;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
    progressCount.textContent = `${progress}%`;
}
function renderTasks (){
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
label.append(checkbox, ` ${task.description}`);
item.append(label);
if (isEditMode) {
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Editar";
    editButton.classList.add("edit-button");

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
deleteButton.classList.add("delete-button");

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
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const description =input.value.trim();

    if (description === "") {
        return;
    }

    const task = {
        id: crypto.randomUUID(),
        description: description,
        completed: false
    };
    tasks.push(task);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
    form.reset();
})