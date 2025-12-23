/*
Stop watch
1. Timer format hh:mm:ss
2. start button, should change to pause when stop-watch is active
3. reset button, that should reset timer 
*/

const SECONDS = 60;
const MINUTES = SECONDS * 60;
const HOURS = MINUTES * 60;

const timerContainer = document.getElementById("timer-value");
const startButton = document.getElementById("start");
const resetButton = document.getElementById("reset");

let timer = 0;
let isStopWatchOn = false;
let timeInterval;

const getStopWatchFormattedTime = (currentTimer) => {
  const sec = currentTimer % SECONDS;
  const min = Math.floor((currentTimer % MINUTES) / SECONDS).toFixed(0);
  const hrs = Math.floor((currentTimer % HOURS) / MINUTES).toFixed(0);

  return { hrs, min, sec };
};

const updateTimerOnUI = (currentTimer) => {
  const { hrs, min, sec } = getStopWatchFormattedTime(currentTimer);

  const timerString = `${hrs.toString().padStart(2, "0")}:${min
    .toString()
    .padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;

  timerContainer.textContent = timerString;
};

const onStartClick = () => {
  if (isStopWatchOn) {
    clearInterval(timeInterval);
    isStopWatchOn = false;
  } else {
    timeInterval = setInterval(() => {
      timer += 1;
      updateTimerOnUI(timer);
    }, 1000);

    isStopWatchOn = true;
  }

  startButton.textContent = isStopWatchOn ? "Pause" : "Resume";
};
const onResetClick = () => {
  if (isStopWatchOn) {
    clearInterval(timeInterval);
    isStopWatchOn = false;
  }
  timer = 0;
  updateTimerOnUI(timer);
  startButton.textContent = "Start";
};

startButton.addEventListener("click", onStartClick);
resetButton.addEventListener("click", onResetClick);
updateTimerOnUI(timer);
