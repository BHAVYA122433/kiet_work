// TASK 4: Arrays + objects + loops + DOM creation.

const input = document.getElementById("taskInput");
const addButton = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

// An array can store multiple values.
// Here each value is an object describing one task.
let tasks = [];

function renderTasks() {
    list.innerHTML = "";

    // forEach() runs once for every task.
    tasks.forEach(function (task, index) {
        const item = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.text;

        if (task.completed) {
            item.classList.add("completed");
        }

        const doneButton = document.createElement("button");
        doneButton.textContent = task.completed ? "Undo" : "Done";

        doneButton.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", function () {
            // splice() removes an item from an array.
            tasks.splice(index, 1);
            renderTasks();
        });

        item.appendChild(text);
        item.appendChild(doneButton);
        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

function addTask() {
    const text = input.value.trim();

    if (text === "") {
        alert("Enter a task first.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";
    renderTasks();
}

addButton.addEventListener("click", addTask);
renderTasks();
