import { handleAddTask } from "./addTasks.js";
import { handleActions } from "./actions.js";

const form = document.querySelector(".todo-form");
const input = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const errorView = document.querySelector(".error-view");

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (e) {
  tasks = [];
  localStorage.setItem("tasks", JSON.stringify([]));
}

tasks.forEach((t) => {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = t.id;
  li.innerHTML = `
    <span class="checkbox ${t.completed ? "active-checkbox" : ""}"></span>
    <span class="task-item__details ${
      t.completed ? "active-task-item__details" : ""
    }">
      ${t.text}
    </span>
    <button class="delete-btn">
      <span class="material-symbols-outlined"> delete </span>
    </button>
    <button class="edit-btn">
      <span class="material-symbols-outlined"> edit </span>
    </button>`;

  if (t.completed) li.classList.add("active-task-item");

  taskList.appendChild(li);
});

form.addEventListener("submit", (e) =>
  handleAddTask(e, input, errorView, taskList)
);

taskList.addEventListener("click", handleActions);
