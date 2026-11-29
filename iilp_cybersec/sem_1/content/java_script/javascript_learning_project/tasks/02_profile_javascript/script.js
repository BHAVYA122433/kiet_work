// TASK 2: Connect JavaScript to the HTML form.

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const courseInput = document.getElementById("studentCourse");
const ageInput = document.getElementById("studentAge");
const message = document.getElementById("profileMessage");

form.addEventListener("submit", function (event) {
    // Stop the normal form submission/page refresh.
    event.preventDefault();

    // Read user input.
    const name = nameInput.value.trim();
    const course = courseInput.value;
    const age = Number(ageInput.value);

    // Check whether the user entered all required information.
    if (name === "" || course === "" || age === 0) {
        message.textContent = "Please enter all student details.";
        return;
    }

    // Change the page using JavaScript.
    message.textContent =
        `Hello ${name}! You are ${age} years old and studying ${course}.`;
});
