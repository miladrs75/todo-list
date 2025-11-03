import { handleAddTask } from "./addTasks.js";
import { handleActions } from "./actions.js";
import { handleEditActions } from "./editActions.js";

const form = document.querySelector(".todo-form");
const input = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const errorView = document.querySelector(".error-view");
const editSection = document.querySelector(".edit-section");
const editInput = document.querySelector(".edit-input");
const editForm = document.querySelector(".edit-form");
const backdrop = document.querySelector(".backdrop");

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

taskList.addEventListener("click", (e) =>
  handleActions(e, editSection, backdrop, editInput)
);

editSection.addEventListener("click", (e) =>
  handleEditActions(e, editInput, editSection, backdrop)
);

editForm.addEventListener("submit", (e) => e.preventDefault());

backdrop.addEventListener("click", () => {
  editSection.classList.remove("edit-section-active");
  backdrop.classList.remove("backdrop-active");
  editInput.style.borderColor = "transparent";
});
