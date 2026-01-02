/*
Stop watch
1. Timer format hh:mm:ss
2. start button, should change to pause when stop-watch is active
3. reset button, that should reset timer 
*/

const MILI_SECOND = 1;
const SECOND = 1 * 1000;
const MINUTE = SECOND * 60;
const HOURS = MINUTE * 60;

const timerContainer = document.getElementById("timer-value");
const lapsContainer = document.getElementById("laps-container");
const lapButton = document.getElementById("lap");
const startButton = document.getElementById("start");
const resetButton = document.getElementById("reset");

let timer = 0;
let timeInterval;
let isStopWatchOn = false;

let laps = [];

const getPadValue = (value) => value.toFixed().toString().padStart(2, "0");

const getFormattedTime = (currentTimer) => {
  const mili = Math.floor((currentTimer % SECOND) / 10);
  const sec = Math.floor((currentTimer % MINUTE) / SECOND);
  const min = Math.floor((currentTimer % HOURS) / MINUTE);
  const hrs = Math.floor(currentTimer / HOURS);

  const timeString = `${getPadValue(hrs)}:${getPadValue(min)}:${getPadValue(
    sec
  )}:${getPadValue(mili)}`;

  return timeString;
};

const updateTimerOnUI = (currentTimer) => {
  const timerString = getFormattedTime(currentTimer);
  timerContainer.textContent = timerString;
};

const onStartClick = () => {
  if (isStopWatchOn) {
    clearInterval(timeInterval);
    isStopWatchOn = false;
  } else {
    timeInterval = setInterval(() => {
      timer += 10;
      updateTimerOnUI(timer);
    }, 10);
    isStopWatchOn = true;
  }

  startButton.textContent = isStopWatchOn ? "Pause" : "Resume";
};

const onResetClick = () => {
  if (timeInterval) clearInterval(timeInterval);
  if (isStopWatchOn) isStopWatchOn = false;
  if (timer) {
    timer = 0;
    updateTimerOnUI(timer);
  }

  startButton.textContent = "Start";

  if (laps.length > 0) {
    lapsContainer.replaceChildren();
    laps = [];
  }
};

const onLapClick = () => {
  laps.push(timer);

  const li = document.createElement("li");
  li.textContent = getFormattedTime(timer);

  lapsContainer.appendChild(li);
};

lapButton.addEventListener("click", onLapClick);
startButton.addEventListener("click", onStartClick);
resetButton.addEventListener("click", onResetClick);
updateTimerOnUI(timer);
