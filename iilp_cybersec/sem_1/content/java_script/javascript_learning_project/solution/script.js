/* =========================================================
   JAVASCRIPT LEARNING PROJECT
   =========================================================
   This file demonstrates:
   1. Variables and constants
   2. Data types
   3. Functions
   4. Conditions
   5. Events
   6. DOM manipulation
   7. Arrays and objects
   8. Loops
   9. localStorage
   10. Date and setInterval()
   ========================================================= */


/* =========================================================
   1. STUDENT PROFILE
   ========================================================= */

// Get references to HTML elements.
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentCourse = document.getElementById("studentCourse");
const studentAge = document.getElementById("studentAge");
const profileMessage = document.getElementById("profileMessage");

// Listen for the form submit event.
studentForm.addEventListener("submit", function (event) {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Read the values entered by the user.
    const name = studentName.value.trim();
    const course = studentCourse.value;
    const age = Number(studentAge.value);

    // Basic validation using if/else.
    if (name === "" || course === "" || age === 0) {
        profileMessage.textContent = "Please enter all student details.";
        return;
    }

    // Create a message using a template literal.
    profileMessage.textContent =
        `Hello ${name}! You are ${age} years old and studying ${course}.`;

    // Clear the form after successful submission.
    studentForm.reset();
});


/* =========================================================
   2. COUNTER
   ========================================================= */

let counter = 0;

// Get the required buttons and display element.
const counterValue = document.getElementById("counterValue");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

// A reusable function keeps the display update logic in one place.
function updateCounter() {
    counterValue.textContent = counter;
}

// Increase counter.
increaseBtn.addEventListener("click", function () {
    counter = counter + 1;
    updateCounter();
});

// Decrease counter.
decreaseBtn.addEventListener("click", function () {
    counter = counter - 1;
    updateCounter();
});

// Reset counter.
resetBtn.addEventListener("click", function () {
    counter = 0;
    updateCounter();
});


/* =========================================================
   3. TASK LIST
   =========================================================
   Each task is an object:
   {
       text: "Learn variables",
       completed: false
   }
   All task objects are stored inside the tasks array.
   ========================================================= */

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks from localStorage.
// If there is no saved data, use an empty array.
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

// Save the current tasks array to localStorage.
function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// Display all tasks on the page.
function renderTasks() {
    // Clear the current list before rebuilding it.
    taskList.innerHTML = "";

    // Loop through every task in the array.
    tasks.forEach(function (task, index) {

        // Create the <li> element.
        const listItem = document.createElement("li");
        listItem.className = "task-item";

        // Add completed class when the task is complete.
        if (task.completed) {
            listItem.classList.add("completed");
        }

        // Create the text element.
        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        // Create the action area.
        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Complete button.
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";

        completeBtn.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Delete button.
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        // Build the HTML element hierarchy.
        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        listItem.appendChild(taskText);
        listItem.appendChild(actions);

        taskList.appendChild(listItem);
    });
}

// Add a new task.
function addTask() {
    const text = taskInput.value.trim();

    // Do not add an empty task.
    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    // Add a new object to the array.
    tasks.push({
        text: text,
        completed: false
    });

    // Save and redraw.
    saveTasks();
    renderTasks();

    // Clear input and put the cursor back in it.
    taskInput.value = "";
    taskInput.focus();
}

// Add task when button is clicked.
addTaskBtn.addEventListener("click", addTask);

// Also allow Enter key to add the task.
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Display saved tasks when the page first opens.
renderTasks();


/* =========================================================
   4. THEME TOGGLE
   ========================================================= */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    // Add/remove the dark-mode class.
    document.body.classList.toggle("dark-mode");

    // Change button text based on the current state.
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Switch to Light Theme";
    } else {
        themeBtn.textContent = "Switch to Dark Theme";
    }
});


/* =========================================================
   5. LIVE CLOCK
   ========================================================= */

const clock = document.getElementById("clock");

// Function to calculate and display current time.
function updateClock() {
    const now = new Date();

    // Convert values to two-digit strings.
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}

// Run once immediately.
updateClock();

// Run the function every 1000 milliseconds = 1 second.
setInterval(updateClock, 1000);
