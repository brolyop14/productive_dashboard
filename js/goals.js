const goalInput = document.getElementById("goal-input");

const addGoalBtn = document.getElementById("add-goal");

const goalList = document.getElementById("goal-list");

let goals = JSON.parse(localStorage.getItem("goals")) || [];

function renderGoals() {
  goalList.innerHTML = "";

  goals.forEach((goal, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${goal.text}</span>

      <div class="goal-actions">

        <button
          class="goal-complete"
          onclick="toggleGoal(${index})">
          ${goal.completed ? "🏆" : "✔️"}
        </button>

        <button
          class="goal-delete"
          onclick="deleteGoal(${index})">
          ❌
        </button>

      </div>
    `;

    if (goal.completed) {
      li.style.opacity = ".6";
      li.style.textDecoration = "line-through";
    }

    goalList.appendChild(li);
  });

  updateGoalCount();
}

addGoalBtn.addEventListener("click", () => {
  const value = goalInput.value.trim();

  if (!value) return;

  goals.push({
    text: value,
    completed: false,
  });

  saveGoals();

  goalInput.value = "";

  renderGoals();
});

goalInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addGoalBtn.click();
  }
});

function toggleGoal(index) {
  goals[index].completed = !goals[index].completed;

  saveGoals();

  renderGoals();
}

window.toggleGoal = toggleGoal;

function deleteGoal(index) {
  goals.splice(index, 1);

  saveGoals();

  renderGoals();
}

window.deleteGoal = deleteGoal;

function saveGoals() {
  localStorage.setItem("goals", JSON.stringify(goals));
}

function updateGoalCount() {
  const counter = document.getElementById("goal-count");

  if (counter) {
    counter.textContent = goals.length;
  }
}

renderGoals();
