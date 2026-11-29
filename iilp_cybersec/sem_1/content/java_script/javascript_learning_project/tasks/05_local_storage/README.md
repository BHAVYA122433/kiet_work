# Task 5 — Saving Data in the Browser

## Goal
Make tasks survive a page refresh.

## VS Code steps
1. Open `05_local_storage`.
2. Open DevTools in your browser with **F12**.
3. Open the Console and inspect `localStorage`.
4. `localStorage.setItem(key, value)` stores text.
5. `localStorage.getItem(key)` reads text.
6. JavaScript objects/arrays must be converted to JSON text before storage.
7. `JSON.stringify(tasks)` converts an array to text.
8. `JSON.parse(savedText)` converts JSON text back to JavaScript data.

## Before → After
**Before:** Refreshing the page removes the tasks because they existed only in memory.

**After:** Tasks are loaded from localStorage when the page opens.

## Important
localStorage belongs to the browser. It is useful for small client-side data, but it is not a replacement for a database.

## Try this
Add a **Clear All Tasks** button that removes the saved task data.
