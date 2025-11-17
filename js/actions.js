export function handleActions(e) {
  if (e.target.closest(".checkbox")) {
    const taskItem = e.target.closest(".task-item");
    e.target.closest(".checkbox").classList.toggle("active-checkbox");
    taskItem.classList.toggle("active-task-item");
    taskItem
      .querySelector(".task-item__details")
      .classList.toggle("active-task-item__details");

    const id = Number(taskItem.dataset.id);
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.map((t) =>
      t.id === id
        ? { ...t, completed: taskItem.classList.contains("active-task-item") }
        : t
    );

    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  if (e.target.closest(".delete-btn")) {
    const li = e.target.closest(".delete-btn").parentElement;
    const id = Number(li.dataset.id);

    li.remove();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter((t) => t.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  if (e.target.closest(".edit-btn")) {
    const li = e.target.closest(".task-item");
    const id = li.dataset.id;
    location.href = `edit.html?id=${id}`;
  }
}
