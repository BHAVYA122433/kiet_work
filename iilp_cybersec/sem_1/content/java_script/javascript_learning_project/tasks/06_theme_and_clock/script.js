// TASK 6: classList + Date + setInterval()

const themeButton = document.getElementById("themeBtn");
const clock = document.getElementById("clock");

// classList.toggle() adds the class if missing
// and removes it if already present.
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Switch to Light Theme";
    } else {
        themeButton.textContent = "Switch to Dark Theme";
    }
});

function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();

// 1000 milliseconds = 1 second.
setInterval(updateClock, 1000);
