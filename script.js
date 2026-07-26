// SELECT ELEMENTS 

const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const remainingCount = document.querySelector("#remainingCount");
const filterButtons = document.querySelectorAll(".filter-btn");


// DATA

let tasks = [];

let currentFilter = "all";

// ADD TASK

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    const task = {

        id: Date.now(),

        text: text,

        completed: false

    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();

}

// RENDER TASKS

function renderTasks() {

    // Clear old DOM

    while (taskList.firstChild) {

        taskList.removeChild(taskList.firstChild);

    }

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    if (filteredTasks.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty";

        empty.textContent = "No tasks found.";

        taskList.appendChild(empty);

    }

    filteredTasks.forEach(task => {

        createTaskElement(task);

    });

    updateCounter();

}

// CREATE TASK

function createTaskElement(task) {

    const li = document.createElement("li");

    li.className = "task";

    if (task.completed) {

        li.classList.add("completed");

    }

    // Left Side

    const left = document.createElement("div");

    left.className = "task-left";

    // Checkbox

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {

        task.completed = checkbox.checked;

        renderTasks();

    });

    // Task Text

    const span = document.createElement("span");

    span.className = "task-text";

    span.textContent = task.text;

    // Delete Button

    const deleteBtn = document.createElement("button");

    deleteBtn.className = "delete-btn";

    const icon = document.createElement("i");

    icon.className = "fa-solid fa-trash";

    deleteBtn.appendChild(icon);

    deleteBtn.addEventListener("click", function () {

        deleteTask(task.id);

    });

    left.appendChild(checkbox);

    left.appendChild(span);

    li.appendChild(left);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}

// DELETE TASK

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

}

// UPDATE COUNTER

function updateCounter() {

    const remaining = tasks.filter(task => !task.completed).length;

    if (remaining === 1) {

        remainingCount.textContent = "1 Task Remaining";

    } else {

        remainingCount.textContent = `${remaining} Tasks Remaining`;

    }

}

// FILTER

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// LOAD

renderTasks();