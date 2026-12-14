import type { Task } from "../../types/Task";
import { requireElement } from "../../utils/requireElement";
import styles from "./TaskFilters.module.css";

const options = [
  { value: "all", label: "Все" },
  { value: "active", label: "В работе" },
  { value: "completed", label: "Готово" },
] as const;

export type TaskFilter = (typeof options)[number]["value"];

export const taskFiltersMarkup = `
  <div class="${styles.filters}" role="group" aria-label="Показать задачи">
    ${options.map(({ value, label }) => `
      <button type="button" data-filter="${value}" aria-pressed="${value === "all"}">${label}</button>
    `).join("")}
  </div>`;

export function mountTaskFilters(root: ParentNode, onChange: (filter: TaskFilter) => void) {
  const controls = options.map(({ value }) => {
    const button = requireElement<HTMLButtonElement>(root, `[data-filter="${value}"]`);
    button.addEventListener("click", () => onChange(value));
    return { button, value };
  });

  return (activeFilter: TaskFilter) => {
    for (const { button, value } of controls) {
      button.setAttribute("aria-pressed", String(value === activeFilter));
    }
  };
}

export function filterTasks(tasks: readonly Task[], filter: TaskFilter) {
  return tasks.filter((task) => filter === "all" || task.completed === (filter === "completed"));
}
