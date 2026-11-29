# Task 2 — First JavaScript Interaction

## Goal
Read values from HTML inputs and display a message without refreshing the page.

## VS Code steps
1. Open the `02_profile_javascript` folder.
2. Open `index.html`, `style.css`, and `script.js` side by side.
3. Find the IDs in HTML:
   - `studentForm`
   - `studentName`
   - `studentCourse`
   - `studentAge`
   - `profileMessage`
4. In JavaScript, `document.getElementById()` finds those elements.
5. `addEventListener("submit", ...)` waits for the form submission.
6. `event.preventDefault()` stops the normal page refresh.
7. `.value` reads what the user typed or selected.
8. The result is written using `.textContent`.

## Before → After
**Before:** Clicking the button does not create a useful result.

**After:** Enter a name, course and age. JavaScript creates a personalized greeting.

## Concepts
- `const`
- variables
- DOM
- event
- function
- `if`
- `.value`
- `.textContent`
- template literals

## Try this
Change the message to include: `Welcome to JavaScript!`
