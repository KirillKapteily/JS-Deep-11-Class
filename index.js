
//0.1
let timeDisplay = document.querySelector(".timeDisplay");
let startBtn = document.querySelector(".startBtn");
let stopBtn = document.querySelector(".stopBtn");

let time = 0;
let minutes = 0;
let hours = 0;
startBtn.disabled = false;
let stoped = false;

let startStopwatch = () => {
    startBtn.disabled = true;
    stoped = false;
    let inter = setInterval(() => {
        time++;
        if (time == 60) {
            minutes++;
            time = 0;
        }

        if (minutes == 60) {
            hours++;
            minutes = 0;
            time = 0;
        }
        timeDisplay.textContent = `${hours}:${minutes}:${time}`;

        if (stoped == true) {
            clearInterval(inter);
        }
    }, 1000);
}

let stopStopwatch = () => {
    startBtn.disabled = false;
    stoped = true;
    console.log(stoped);

}
stopBtn.addEventListener("click", stopStopwatch);
startBtn.addEventListener("click", startStopwatch);

//0.2
let timerDisplay = document.querySelector(".stopwatchDisplay");
let startTimerBtn = document.querySelector(".startStopwatchBtn");
let timerTimeSeconds = document.querySelector(".timerTimeSeconds");
let timerTimeMinutes = document.querySelector(".timerTimeMinutes");
let timerTimeHours = document.querySelector(".timerTimeHours");
let timesUp = new Audio('song.mp3')

let startTimer = () => {

    let timeTimer = Number(timerTimeSeconds.value);
    let minutesTimer = Number(timerTimeMinutes.value);
    let hoursTimer = Number(timerTimeHours.value);

    let totalTime = timeTimer + (minutesTimer * 60) + (hoursTimer * 3600);
    let turnToMlsecs = totalTime * 1000;

    let totalHours = Math.floor(totalTime / 3600);
    let totalMinutes = Math.floor((totalTime / 3600) / 60);
    let totlatSeconds = totalTime % 60;

    // let displayTotalTime = 

    console.log(totalTime);

    let interval = setInterval(() => {
        totalTime--;

        totalHours = Math.floor(totalTime / 3600);
        totalMinutes = Math.floor((totalTime % 3600) / 60);
        totlatSeconds = totalTime % 60;

        timerDisplay.textContent = `${totalHours}:${totalMinutes}:${totlatSeconds}`;
        if (totalTime == 0) {
            clearInterval(interval);
        }
    }, 1000);

    setTimeout(() => {
        timesUp.play();
        alert("Time's up!!!!!")
    }, turnToMlsecs);
}
startTimerBtn.addEventListener("click", startTimer); 