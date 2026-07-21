const datetime = document.getElementById("datetime");

function updateDateTime() {
  const now = new Date();

  const options = {
    weekday: "long",
    day: "numeric",
    month: "short",
  };

  const date = now.toLocaleDateString("en-US", options);
  const time = now.toLocaleTimeString();

  datetime.innerHTML = `
        <div>${date}</div>
        <div>${time}</div>
    `;
}

setInterval(updateDateTime, 1000);
updateDateTime();

const greeting = document.getElementById("greeting");

function updateGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.innerHTML = "Good Morning 🌅";
  } else if (hour < 18) {
    greeting.innerHTML = "Good Afternoon ☀️";
  } else {
    greeting.innerHTML = "Good Evening 🌙";
  }
}

updateGreeting();

const taskCount = document.getElementById("task-count");
const goalCount = document.getElementById("goal-count");

function updateStats() {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  const goals = JSON.parse(localStorage.getItem("goals")) || [];

  if (taskCount) {
    taskCount.textContent = todos.length;
  }

  if (goalCount) {
    goalCount.textContent = goals.length;
  }
}

updateStats();

window.addEventListener("load", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";

    setTimeout(() => {
      card.style.transition = "all 0.6s ease";

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 120);
  });
});

const blur1 = document.querySelector(".blur1");
const blur2 = document.querySelector(".blur2");

if (blur1 && blur2) {
  setInterval(() => {
    blur1.style.transform = `translate(${Math.random() * 50}px,
      ${Math.random() * 50}px)`;

    blur2.style.transform = `translate(-${Math.random() * 50}px,
      -${Math.random() * 50}px)`;
  }, 5000);
}

setInterval(() => {
  updateStats();
}, 1000);

console.log("🚀 FocusFlow Dashboard Loaded");
