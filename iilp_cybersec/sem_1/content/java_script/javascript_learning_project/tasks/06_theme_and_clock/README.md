# Task 6 — Theme Toggle and Live Clock

## Goal
Learn two useful browser interactions.

## Part A: Theme
`classList.toggle("dark-mode")` adds/removes a CSS class.

### Before → After
**Before:** Only one theme is visible.

**After:** Clicking the button switches between light and dark styling.

## Part B: Clock
`new Date()` gives the current date/time.

`setInterval(updateClock, 1000)` calls the function every second.

### Before → After
**Before:** The clock shows a fixed placeholder.

**After:** It continuously shows the current time.

## VS Code practice
1. Open `script.js`.
2. Add a comment before each major operation.
3. Put a breakpoint inside `updateClock()`.
4. Open browser DevTools → Sources.
5. Reload the page and observe the debugger.

## Try this
Add the current date below the clock.
