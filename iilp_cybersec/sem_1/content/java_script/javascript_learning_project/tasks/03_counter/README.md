# Task 3 — Variables, Functions and Events

## Goal
Build a counter.

## VS Code steps
1. Open `03_counter`.
2. Locate `let counter = 0`.
3. `counter` is a variable because its value changes.
4. `updateCounter()` is a function.
5. The three buttons have click event listeners.
6. Clicking Increase changes the variable and updates the DOM.

## Before → After
**Before:** The number is always `0`.

**After:** Increase, decrease and reset buttons change the number immediately.

## Why a function?
Instead of repeating `counterValue.textContent = counter` in many places, we put that job into one function.

## Important difference
`const` means the variable reference should not be reassigned.
`let` is used when the value itself needs to change.

## Try this
Add a button called **+5** that increases the counter by 5.
