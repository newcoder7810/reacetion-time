
const signal = document.getElementById("message");
const startButton = document.getElementById("startButton");

let startTime = 0;
let canClick = false;
let isWaiting = false;
let randomTimer;

startButton.addEventListener("click", function () {

    if (isWaiting || canClick) {
        return;
    }

    isWaiting = true;
    signal.textContent = "WAIT...";
    startButton.disabled = true;

    const randomDelay = Math.floor(Math.random() * 4000) + 1000;

    randomTimer = setTimeout(function () {

        signal.textContent = "NOW!";
        startTime = performance.now();
        canClick = true;
        isWaiting = false;

    }, randomDelay);

});

signal.addEventListener("click", function () {

    if (canClick) {

        const endTime = performance.now();
        const reactionTime = endTime - startTime;

        signal.textContent = "Reaction time: " + Math.round(reactionTime) + " ms";

        canClick = false;
        startButton.disabled = false;

    } else if (isWaiting) {

        clearTimeout(randomTimer);

        isWaiting = false;
        canClick = false;

        signal.textContent = "Too early! Try again.";

        startButton.disabled = false;
    }

});
