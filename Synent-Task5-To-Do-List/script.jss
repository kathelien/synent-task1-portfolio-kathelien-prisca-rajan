
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const taskSummary = document.getElementById("taskSummary");

const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// Load saved tasks from localStorage
try {
    const savedTasks = JSON.parse(localStorage.getItem("taskFlowTasks"));

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks.filter(task =>
            task &&
            typeof task.id === "number" &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean"
        );
    }
} catch (error) {
    tasks = [];
}

// Save tasks to localStorage
function saveTasks() {
    try {
        localStorage.setItem("taskFlowTasks", JSON.stringify(tasks));
    } catch (error) {
        message.textContent = "Unable to save tasks in this browser.";
    }
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        message.textContent = "Please enter a task.";
        return;
    }

    const newTask = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";
    message.textContent = "";

    currentFilter = "all";
    updateFilterButtons();
    renderTasks();

    taskInput.focus();
});

// Mark task as completed or pending
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Filter button selection
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;

        updateFilterButtons();
        renderTasks();
    });
});

function updateFilterButtons() {
    filterButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );
    });
}

// Clear all completed tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// Update dashboard numbers
function updateStats() {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

    taskSummary.textContent =
        `${tasks.length} task${tasks.length !== 1 ? "s" : ""} in total`;
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    updateStats();

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("div");
        icon.className = "empty-icon";
        icon.textContent = "✦";

        const heading = document.createElement("h3");
        const description = document.createElement("p");

        if (currentFilter === "completed") {
            heading.textContent = "No completed tasks yet";
            description.textContent = "Your completed tasks will appear here.";
        } else if (currentFilter === "active") {
            heading.textContent = "All caught up!";
            description.textContent = "You have no pending tasks.";
        } else {
            heading.textContent = "Your workspace is clear";
            description.textContent = "Add your first task to get started.";
        }

        emptyState.append(icon, heading, description);
        taskList.appendChild(emptyState);

        return;
    }

    filteredTasks.forEach(task => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute(
            "aria-label",
            `Mark ${task.text} as ${task.completed ? "pending" : "completed"}`
        );

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskItem.append(checkbox, taskText, deleteButton);
        taskList.appendChild(taskItem);
    });
}

// Initial display
renderTasks();
