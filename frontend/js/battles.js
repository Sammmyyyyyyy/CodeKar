// Battle Preview

const timer = document.getElementById("battle-timer");

const player1Score = document.getElementById("player1-score");
const player2Score = document.getElementById("player2-score");

const submitBtn = document.getElementById("submit-btn");
const helpBtn = document.getElementById("help-btn");
const resetBtn = document.getElementById("reset-btn");

const battleMessage = document.getElementById("battle-message");
// Battle State

let timeLeft = 900;

let player1Passed = 8;
let player2Passed = 5;

let battleActive = true;
let countdown;
function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}
function startTimer() {
    clearInterval(countdown);

    countdown = setInterval(function () {
        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            endBattle("Time's up! Battle finished.");
        }

    }, 1000);
}
submitBtn.addEventListener("click", function () {

    if (!battleActive) return;

    player1Passed++;

    player1Score.textContent =
        `${player1Passed}/10 Passed`;

    battleMessage.textContent =
        "Submission evaluated successfully!";

    if (player1Passed >= 10) {
        endBattle("🏆 Shaurya wins the battle!");
    }
});
const hints = [
    "Try using a HashMap to store visited numbers.",

    "Subtract the current number from the target.",

    "Check whether the complement already exists in the map.",

    "Store each number with its index to avoid nested loops."
];

let hintIndex = 0;

helpBtn.addEventListener("click", function () {

    if (!battleActive) return;

    battleMessage.textContent =
        `💡 Shaurya: ${hints[hintIndex]}`;

    hintIndex++;

    if (hintIndex >= hints.length) {
        hintIndex = 0;
    }
});
function endBattle(message) {

    battleActive = false;

    clearInterval(countdown);

    battleMessage.textContent = message;

    submitBtn.disabled = true;
    helpBtn.disabled = true;
}
function resetBattle() {

    timeLeft = 900;

    player1Passed = 8;
    player2Passed = 5;

    hintIndex = 0;
    battleActive = true;

    player1Score.textContent = "8/10 Passed";
    player2Score.textContent = "5/10 Passed";

    battleMessage.textContent = "Battle in progress...";

    submitBtn.disabled = false;
    helpBtn.disabled = false;

    updateTimer();
    startTimer();
}

resetBtn.addEventListener("click", resetBattle);

// Start the first round when the page loads.
resetBattle();
