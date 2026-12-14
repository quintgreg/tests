/** @typedef {import("../../types/Task").Task} Task */

const storageKey = "spisok-zadach.tasks.v1";

/** @returns {Task[]} */
export function readTasks() {
  const savedTasks = JSON.parse(localStorage.getItem(storageKey) ?? "null");
  if (!Array.isArray(savedTasks)) return [];

  return savedTasks.filter((task) =>
    task && typeof task.title === "string" && task.title.trim() &&
    typeof task.completed === "boolean"
  );
}

/** @param {Task[]} tasks */
export function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

/** @param {() => void} onChange */
export function watchTasks(onChange) {
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) onChange();
  });
}
