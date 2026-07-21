const todoInput =
  document.getElementById("todo-input");

const addTodoBtn =
  document.getElementById("add-todo");

const todoList =
  document.getElementById("todo-list");

let todos =
  JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {

  todoList.innerHTML = "";

  todos.forEach((todo, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="todo-actions">

        <button
          class="complete-btn"
          onclick="toggleTodo(${index})">
          ${
            todo.completed
              ? "✅"
              : "☑️"
          }
        </button>

        <button
          class="delete-btn"
          onclick="deleteTodo(${index})">
          ❌
        </button>

      </div>
    `;

    if (todo.completed) {
      li.style.opacity = ".6";
      li.style.textDecoration =
        "line-through";
    }

    todoList.appendChild(li);
  });

  updateTaskCount();
}

addTodoBtn.addEventListener("click", () => {

  const value =
    todoInput.value.trim();

  if (!value) return;

  todos.push({
    text: value,
    completed: false
  });

  saveTodos();

  todoInput.value = "";

  renderTodos();
});

todoInput.addEventListener("keypress", e => {

  if (e.key === "Enter") {
    addTodoBtn.click();
  }

});

function toggleTodo(index) {

  todos[index].completed =
    !todos[index].completed;

  saveTodos();

  renderTodos();
}

window.toggleTodo = toggleTodo;

function deleteTodo(index) {

  todos.splice(index, 1);

  saveTodos();

  renderTodos();
}

window.deleteTodo = deleteTodo;

function saveTodos() {

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

}

function updateTaskCount() {

  const counter =
    document.getElementById(
      "task-count"
    );

  if (counter) {
    counter.textContent =
      todos.length;
  }
}

renderTodos();