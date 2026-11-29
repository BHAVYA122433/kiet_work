// TASK 3: Variables + functions + click events.

let counter = 0;

const value = document.getElementById("counterValue");
const increase = document.getElementById("increaseBtn");
const decrease = document.getElementById("decreaseBtn");
const reset = document.getElementById("resetBtn");

// Keep display logic in one function.
function updateCounter() {
    value.textContent = counter;
}

increase.addEventListener("click", function () {
    counter = counter + 1;
    updateCounter();
});

decrease.addEventListener("click", function () {
    counter = counter - 1;
    updateCounter();
});

reset.addEventListener("click", function () {
    counter = 0;
    updateCounter();
});
