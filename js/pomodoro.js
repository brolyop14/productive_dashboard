const timer = document.getElementById("timer");

const startBtn = document.getElementById("start");

const pauseBtn = document.getElementById("pause");

const resetBtn = document.getElementById("reset");

let timeLeft = 25 * 60;
let timerInterval = null;
let sessionsCompleted = Number(localStorage.getItem("pomodoroSessions")) || 0;

const pomodoroCard = document.querySelector(".pomodoro-card");

const sessionBox = document.createElement("div");

sessionBox.id = "session-box";

sessionBox.innerHTML = `
  <h3>🔥 Focus Sessions</h3>
  <p id="session-count">
    ${sessionsCompleted}
  </p>
`;

pomodoroCard.appendChild(sessionBox);

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

updateTimer();

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;

      updateTimer();
    } else {
      completeSession();
    }
  }, 1000);
}

startBtn.addEventListener("click", startTimer);

function pauseTimer() {
  clearInterval(timerInterval);

  timerInterval = null;
}

pauseBtn.addEventListener("click", pauseTimer);

function resetTimer() {
  clearInterval(timerInterval);

  timerInterval = null;

  timeLeft = 25 * 60;

  updateTimer();
}

resetBtn.addEventListener("click", resetTimer);

function completeSession() {
  clearInterval(timerInterval);

  timerInterval = null;

  sessionsCompleted++;

  localStorage.setItem("pomodoroSessions", sessionsCompleted);

  document.getElementById("session-count").textContent = sessionsCompleted;

  updateTimer();

  showPomodoroToast("🎉 Focus Session Completed!");

  playAlarm();

  sendNotification();

  timeLeft = 25 * 60;

  updateTimer();
}

function playAlarm() {
  const audio = new Audio(
    "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg",
  );

  audio.play();
}

function sendNotification() {
  if (Notification.permission === "granted") {
    new Notification("Pomodoro Complete 🎉", {
      body: "Time for a short break.",
    });
  }
}

if ("Notification" in window) {
  Notification.requestPermission();
}

function showPomodoroToast(message) {
  const toast = document.createElement("div");

  toast.classList.add("pomodoro-toast");

  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}
