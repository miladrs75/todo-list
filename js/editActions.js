import { selectedItemForEdit } from "./actions.js";

export function handleEditActions(e, editInput, editSection, backdrop) {
  if (e.target.closest(".confirm-edit-btn")) {
    if (editInput.value.trim() === "") {
      editInput.style.borderColor = "red";
    } else {
      selectedItemForEdit.querySelector(".task-item__details").innerText =
        editInput.value;

      const id = Number(selectedItemForEdit.dataset.id);
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks = tasks.map((t) =>
        t.id === id ? { ...t, text: editInput.value } : t
      );
      localStorage.setItem("tasks", JSON.stringify(tasks));

      editSection.classList.remove("edit-section-active");
      backdrop.classList.remove("backdrop-active");
      editInput.style.borderColor = "transparent";
    }
  }

  if (e.target.closest(".cancel-edit-btn")) {
    editSection.classList.remove("edit-section-active");
    backdrop.classList.remove("backdrop-active");
    editInput.style.borderColor = "transparent";
  }
}
