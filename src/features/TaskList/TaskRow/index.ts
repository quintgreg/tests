import type { Task } from "../../../types/Task";
import { requireElement } from "../../../utils/requireElement";
import styles from "./TaskRow.module.css";

const rowTemplate = document.createElement("template");
rowTemplate.innerHTML = `
  <li class="${styles.row}">
    <label class="${styles.label}">
      <input class="${styles.checkbox}" type="checkbox" data-task-control="complete">
      <span class="${styles.title}" data-task-title></span>
    </label>
    <button class="${styles.deleteButton}" type="button" data-task-control="delete" title="Удалить задачу">
      <span class="${styles.trash}" aria-hidden="true"></span>
    </button>
  </li>`;

export function createTaskRow(task: Task, onToggle: (completed: boolean) => void, onDelete: () => void) {
  const row = rowTemplate.content.cloneNode(true) as DocumentFragment;
  const checkbox = requireElement<HTMLInputElement>(row, '[data-task-control="complete"]');
  const deleteButton = requireElement<HTMLButtonElement>(row, '[data-task-control="delete"]');

  checkbox.checked = task.completed;
  requireElement(row, "[data-task-title]").textContent = task.title;
  deleteButton.setAttribute("aria-label", `Удалить задачу «${task.title}»`);
  checkbox.addEventListener("change", () => onToggle(checkbox.checked));
  deleteButton.addEventListener("click", onDelete);

  return row;
}
