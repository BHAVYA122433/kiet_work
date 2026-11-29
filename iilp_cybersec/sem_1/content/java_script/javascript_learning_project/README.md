# JavaScript Guided Learning Project

This project teaches **JavaScript**.

You do not need to memorize everything. The main goal is to understand this pattern:

**HTML = Structure → CSS = Appearance → JavaScript = Behavior**

---

# 1. What is JavaScript?

JavaScript is a programming language commonly used to make web pages interactive.

For example:

- HTML can create a button.
- CSS can make the button look attractive.
- JavaScript can make something happen when the button is clicked.

Think of a website as a person:

| Web Technology | Simple analogy |
|---|---|
| HTML | Skeleton |
| CSS | Clothes / appearance |
| JavaScript | Brain / behavior |

A web page without JavaScript can still be useful. JavaScript becomes important when the page needs to **respond to users or change dynamically**.

---

# 2. What is VS Code?

Visual Studio Code (VS Code) is a code editor.

You will normally work with three files:

```text
index.html
style.css
script.js
```

Their responsibilities are different.

### index.html

Contains the page structure.

Example:

```html
<button id="myButton">Click Me</button>
```

### style.css

Controls appearance.

```css
button {
    padding: 10px;
}
```

### script.js

Controls behavior.

```javascript
const button = document.getElementById("myButton");

button.addEventListener("click", function () {
    alert("Button clicked!");
});
```

---

# 3. Recommended VS Code Workflow

## Step 1 — Create/open a project folder

In VS Code:

**File → Open Folder → Select your project folder**

Do not randomly create files in different locations.

---

## Step 2 — Create the three files

Create:

```text
index.html
style.css
script.js
```

---

## Step 3 — Connect CSS

Inside `<head>`:

```html
<link rel="stylesheet" href="style.css">
```

---

## Step 4 — Connect JavaScript

Normally place this near the end of `<body>`:

```html
<script src="script.js"></script>
```

This allows the browser to load the page elements before JavaScript tries to find them.

---

# 4. How to Run Your Project

The simplest method:

1. Open the project folder in VS Code.
2. Open `index.html`.
3. Open it in a browser.

If you have the **Live Server** extension installed:

1. Right-click `index.html`.
2. Choose **Open with Live Server**.
3. The browser opens your page.
4. Save the file in VS Code.
5. The browser refreshes automatically.

Live Server is convenient, but JavaScript itself does not require Live Server for basic exercises.

---

# 5. Your First JavaScript

```javascript
alert("Hello JavaScript!");
```

`alert()` displays a browser message.

Try it in `script.js`.

Then open the HTML file.

---

# 6. Variables

A variable is a named place where we keep data.

```javascript
let age = 20;
const name = "Rahul";
```

Use `let` when the value may change:

```javascript
let score = 10;
score = 20;
```

Use `const` when you do not intend to reassign the variable:

```javascript
const college = "ABC College";
```

---

# 7. Common Data Types

## String

Text:

```javascript
const name = "Rahul";
```

## Number

```javascript
const age = 20;
```

## Boolean

Only true or false:

```javascript
const isStudent = true;
```

## Array

Multiple values:

```javascript
const subjects = ["HTML", "CSS", "JavaScript"];
```

## Object

Related information:

```javascript
const student = {
    name: "Rahul",
    age: 20,
    course: "BCA"
};
```

---

# 8. Operators

Arithmetic:

```javascript
+   addition
-   subtraction
*   multiplication
/   division
%   remainder
```

Example:

```javascript
let total = 10 + 5;
```

Comparison:

```javascript
===   exactly equal
!==   not equal
>     greater than
<     less than
>=    greater than or equal
<=    less than or equal
```

Prefer `===` when comparing values in beginner JavaScript.

---

# 9. Conditions

Conditions allow JavaScript to make decisions.

```javascript
const age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Under 18");
}
```

Think:

**IF this condition is true → do this.
ELSE → do something different.**

---

# 10. Functions

A function is a reusable block of code.

```javascript
function greet() {
    console.log("Hello!");
}
```

Call it:

```javascript
greet();
```

A function can accept information:

```javascript
function greet(name) {
    console.log("Hello " + name);
}

greet("Rahul");
```

---

# 11. The DOM

DOM means **Document Object Model**.

The browser converts your HTML page into a structure JavaScript can access.

For example:

```html
<h1 id="title">Hello</h1>
```

JavaScript:

```javascript
const title = document.getElementById("title");
```

Now JavaScript has a reference to that HTML element.

You can change it:

```javascript
title.textContent = "Welcome!";
```

This is one of the most important ideas in beginner JavaScript:

**JavaScript can read and change HTML.**

---

# 12. Events

An event is something that happens in the browser.

Examples:

- click
- submit
- key press
- mouse movement
- page loading

Example:

```javascript
button.addEventListener("click", function () {
    alert("You clicked the button!");
});
```

Meaning:

> Find the button and wait for a click. When the click happens, execute this function.

---

# 13. Input Values

Suppose HTML contains:

```html
<input id="nameInput">
```

JavaScript:

```javascript
const input = document.getElementById("nameInput");

const name = input.value;
```

`.value` gives the value entered by the user.

---

# 14. Template Literals

Instead of:

```javascript
"Hello " + name + ", welcome!"
```

You can write:

```javascript
`Hello ${name}, welcome!`
```

Template literals use backticks:

```text
`
```

They are extremely useful when creating messages from variables.

---

# 15. Arrays

An array stores multiple values.

```javascript
const fruits = ["Apple", "Mango", "Banana"];
```

Access values by index:

```javascript
fruits[0]
```

The first index is `0`.

So:

```text
Apple  → index 0
Mango  → index 1
Banana → index 2
```

Add a value:

```javascript
fruits.push("Orange");
```

Remove an item:

```javascript
fruits.splice(1, 1);
```

---

# 16. Objects

Objects store related information.

```javascript
const student = {
    name: "Rahul",
    age: 20,
    course: "BCA"
};
```

Access:

```javascript
student.name
student.age
student.course
```

In the project, a task is an object:

```javascript
{
    text: "Learn JavaScript",
    completed: false
}
```

An array can contain many task objects.

---

# 17. Loops

A loop repeats code.

One beginner-friendly method is:

```javascript
tasks.forEach(function (task) {
    console.log(task.text);
});
```

If there are 5 tasks, the function runs 5 times.

This is useful when displaying lists.

---

# 18. Creating HTML with JavaScript

JavaScript can create an HTML element:

```javascript
const item = document.createElement("li");
```

Put text inside it:

```javascript
item.textContent = "Learn JavaScript";
```

Put it into the page:

```javascript
list.appendChild(item);
```

This is called DOM manipulation.

---

# 19. localStorage

Normally, a JavaScript variable disappears when the page is refreshed.

```javascript
let name = "Rahul";
```

After a refresh, the variable is recreated.

`localStorage` can keep small pieces of browser data.

```javascript
localStorage.setItem("name", "Rahul");
```

Read it:

```javascript
const name = localStorage.getItem("name");
```

---

# 20. JSON

localStorage stores strings.

Arrays and objects need to be converted into text.

Convert JavaScript data to JSON text:

```javascript
JSON.stringify(tasks)
```

Convert JSON text back:

```javascript
JSON.parse(savedData)
```

So the common pattern is:

```javascript
localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);
```

and later:

```javascript
const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
```

---

# 21. classList

JavaScript can add/remove CSS classes.

```javascript
document.body.classList.add("dark-mode");
```

Remove:

```javascript
document.body.classList.remove("dark-mode");
```

Toggle:

```javascript
document.body.classList.toggle("dark-mode");
```

This is useful for themes, menus, active states and many other UI features.

---

# 22. Date and Time

JavaScript can access the current date and time:

```javascript
const now = new Date();
```

For example:

```javascript
now.getHours()
now.getMinutes()
now.getSeconds()
```

---

# 23. setInterval()

`setInterval()` repeats a function.

```javascript
setInterval(updateClock, 1000);
```

`1000` milliseconds equals 1 second.

Therefore, the clock function runs approximately every second.

---

# 24. Browser DevTools

When JavaScript does not work, do not panic.

Press:

**F12**

Useful tabs include:

### Console
Shows JavaScript errors and messages.

Example:

```javascript
console.log("Testing");
```

### Elements
Shows the HTML currently displayed in the browser.

### Sources
Useful for debugging JavaScript.

### Application
Useful for checking localStorage.

---

# 25. Common Beginner Errors

## Error 1 — Wrong ID

HTML:

```html
<button id="saveButton">
```

JavaScript:

```javascript
document.getElementById("saveBtn");
```

These IDs do not match.

Result: JavaScript may receive `null`.

---

## Error 2 — JavaScript file path is wrong

HTML:

```html
<script src="script.js"></script>
```

Make sure `script.js` is actually in the expected folder.

---

## Error 3 — Forgetting `.value`

Wrong:

```javascript
const name = input;
```

Usually you want:

```javascript
const name = input.value;
```

---

## Error 4 — Forgetting to call a function

Defining:

```javascript
function update() {
    console.log("Updated");
}
```

does not run it.

You need:

```javascript
update();
```

---

## Error 5 — Syntax errors

For example:

```javascript
if (age > 18 {
```

The closing `)` is missing.

The browser Console will normally show an error.

---

# 26. How to Learn This Project

Do not just copy the final `solution` folder.

Use this order:

```text
Task 1 → HTML structure
        ↓
Task 2 → First JavaScript interaction
        ↓
Task 3 → Variables + functions + events
        ↓
Task 4 → Arrays + objects + DOM
        ↓
Task 5 → localStorage
        ↓
Task 6 → classList + Date + setInterval
        ↓
Task 7 → Complete solution
```

After each task:

1. Open the folder in VS Code.
2. Read the HTML.
3. Read the CSS.
4. Read JavaScript line by line.
5. Run it.
6. Test the feature.
7. Change one small thing yourself.
8. Break something intentionally and use DevTools to find the error.
9. Move to the next task only after understanding the current task.

---

# 27. What You Should Be Able to Explain After Finishing

You should be able to answer:

1. What is JavaScript?
2. What is a variable?
3. Difference between `let` and `const`?
4. What is a function?
5. What is an event?
6. What is the DOM?
7. How do you select an HTML element?
8. How do you read an input value?
9. How do you change HTML using JavaScript?
10. What is an array?
11. What is an object?
12. What does `forEach()` do?
13. What does `push()` do?
14. What does `splice()` do?
15. What is localStorage?
16. Why do we use `JSON.stringify()`?
17. Why do we use `JSON.parse()`?
18. What does `classList.toggle()` do?
19. What does `setInterval()` do?
20. How do you debug JavaScript in the browser?

---

# 28. Mini Challenge

After completing Task 7, try to build these features yourself:

### Challenge 1
Add a button to clear all tasks.

### Challenge 2
Show the total number of tasks.

Example:

```text
Total Tasks: 5
```

### Challenge 3
Show completed count.

```text
Completed: 3
```

### Challenge 4
Prevent duplicate task names.

### Challenge 5
Add an Edit button.

### Challenge 6
Save the selected theme in localStorage.

### Challenge 7
Add a date beside each task.

---

# 29. Most Important Learning Rule

Do not try to memorize the entire JavaScript language.

Instead, understand the flow:

```text
User does something
        ↓
JavaScript detects the event
        ↓
JavaScript reads data
        ↓
JavaScript makes a decision/calculation
        ↓
JavaScript changes the page
        ↓
User sees the result
```

For example:

```text
Click Add Task
      ↓
Read input.value
      ↓
Create task object
      ↓
Add object to array
      ↓
Render task
      ↓
Save task in localStorage
      ↓
Task appears on screen
```

Once this flow becomes clear, larger JavaScript applications become much easier to understand.
