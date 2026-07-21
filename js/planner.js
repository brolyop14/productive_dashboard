const planner = document.getElementById("planner");

const savePlanBtn = document.getElementById("save-plan");

function loadPlanner() {
  const savedPlan = localStorage.getItem("planner");

  if (savedPlan) {
    planner.value = savedPlan;
  }
}

loadPlanner();

function savePlanner() {
  localStorage.setItem("planner", planner.value);

  showToast("✅ Planner Saved Successfully");

  updateLastSaved();
}

savePlanBtn.addEventListener("click", savePlanner);

let saveTimeout;

planner.addEventListener("input", () => {
  clearTimeout(saveTimeout);

  saveTimeout = setTimeout(() => {
    localStorage.setItem("planner", planner.value);

    updateCharacterCount();
  }, 1000);
});

const plannerCard = document.querySelector(".planner-card");

const counter = document.createElement("p");

counter.id = "char-count";

counter.style.marginTop = "10px";
counter.style.color = "#94a3b8";

plannerCard.appendChild(counter);

function updateCharacterCount() {
  counter.textContent = `${planner.value.length} characters`;
}

updateCharacterCount();

const lastSaved = document.createElement("p");

lastSaved.id = "last-saved";

lastSaved.style.marginTop = "8px";
lastSaved.style.color = "#94a3b8";

plannerCard.appendChild(lastSaved);

function updateLastSaved() {
  const now = new Date();

  lastSaved.textContent = `Last Saved: ${now.toLocaleTimeString()}`;
}

function showToast(message) {
  let toast = document.createElement("div");

  toast.classList.add("planner-toast");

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
