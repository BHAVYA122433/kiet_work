# Task 4 — Arrays, Objects and Dynamic HTML

## Goal
Build a real task list.

## VS Code steps
1. Open `04_task_list`.
2. Study `let tasks = []`.
3. A JavaScript array can hold many values.
4. Each task is an object:
   `{ text: "...", completed: false }`
5. `tasks.push()` adds an object.
6. `forEach()` loops through the array.
7. `document.createElement()` creates HTML elements using JavaScript.
8. `appendChild()` places those elements into the page.
9. `splice()` removes an array item.
10. The Done button changes `completed` from false to true, or true to false.

## Before → After
**Before:** The page has an input, but there is no dynamic list.

**After:** You can add tasks, mark them Done/Undo, and delete them.

## Key idea
JavaScript can create, change and remove HTML elements. This is called **DOM manipulation**.

## Try this
Add an Edit button. For the first version, you can simply use `prompt()` to ask for the new task text.
