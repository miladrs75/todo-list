let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

export function handleAddTask(e, input, errorView, taskList) {
  e.preventDefault();
  const taskValue = input.value;
  input.focus();
  input.value = "";

  if (taskValue === "") {
    errorView.innerText = "Please enter somthing to do!";
  } else {
    errorView.innerText = null;
    const newTask = document.createElement("li");
    newTask.className = "task-item";
    newTask.innerHTML = `
      <span class="checkbox"></span>
      <span class="task-item__details">
        ${taskValue}
      </span>
      <button class="delete-btn">
        <span class="material-symbols-outlined"> delete </span>
      </button>
      <button class="edit-btn">
        <span class="material-symbols-outlined"> edit </span>
      </button>`;

    const storageTask = {
      id: Date.now(),
      text: taskValue,
      completed: false,
    };

    newTask.dataset.id = storageTask.id;

    tasks.push(storageTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskList.appendChild(newTask);
  }
}
