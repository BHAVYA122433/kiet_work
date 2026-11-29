// TASK 5: localStorage
// localStorage lets a browser store small amounts of data as text.

const input = document.getElementById("taskInput");
const addButton = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

// Read saved JSON text and convert it back to an array.
// If nothing is saved, use [].
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

function saveTasks() {
    // JSON.stringify converts JavaScript data into text.
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach(function (task) {
        const item = document.createElement("li");
        item.textContent = task.text;
        list.appendChild(item);
    });
}

function addTask() {
    const text = input.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();
    input.value = "";
}

addButton.addEventListener("click", addTask);
renderTasks();
