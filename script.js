let counterContainer = document.getElementById("counterContainer");
let counter = document.getElementById("counter");

let speedPlusBtn = document.getElementById("speedPlus");
let speedMinusBtn = document.getElementById("speedMinus");
let resetBtn = document.getElementById("reset");

let minutes = 0;
let seconds = 0;
let timer;

function updateCounter() {
    let min = minutes.toString().padStart(2, "0");
    let sec = seconds.toString().padStart(2, "0");
    counter.textContent = `${min}:${sec}`;
}

function startTimer(speed) {
    clearInterval(timer);
    timer = setInterval(() => {
        seconds++;
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
        updateCounter();
    }, speed);
}

speedPlusBtn.addEventListener("click", () => {
    counterContainer.style.backgroundColor = "lightgreen";
    counter.style.color = "lightcoral";
    startTimer(500);
});

speedMinusBtn.addEventListener("click", () => {
    counterContainer.style.backgroundColor = "lightcoral";
    counter.style.color = "lightgreen";
    startTimer(1500);
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    minutes = 0;
    seconds = 0;
    updateCounter();
    counterContainer.style.backgroundColor = "gray";
    counter.style.color = "black";
});
