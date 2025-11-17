const params = new URLSearchParams(location.search);
const id = params.get("id");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentTask = tasks.find((t) => t.id == id);

const input = document.querySelector(".edit-input");
input.value = currentTask.text;

const form = document.querySelector(".edit-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value.trim() === "") return alert("Task cannot be empty");
  currentTask.text = input.value;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  location.replace("index.html");
});
