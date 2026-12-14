import { readTasks, saveTasks, watchTasks } from "../../services/TaskStorage";

/** @typedef {import("../../types/Task").Task} Task */

/** @param {(hasStorageError: boolean) => void} onStorageStatus */
export function createTasks(onStorageStatus) {
  /** @type {Task[]} */
  let tasks = [];

  function reload() {
    try {
      tasks = readTasks();
    } catch {
      tasks = [];
      onStorageStatus(true);
    }
  }

  function persist() {
    try {
      saveTasks(tasks);
      onStorageStatus(false);
    } catch {
      onStorageStatus(true);
    }
  }

  reload();

  return {
    get items() { return tasks; },
    /** @param {() => void} onChange */
    subscribe(onChange) {
      watchTasks(() => {
        reload();
        onChange();
      });
    },
    /** @param {string} title */
    add(title) {
      tasks.unshift({ title, completed: false });
      persist();
    },
    /**
     * @param {Task} task
     * @param {boolean} completed
     */
    setCompleted(task, completed) {
      task.completed = completed;
      persist();
    },
    /** @param {Task} task */
    remove(task) {
      tasks = tasks.filter((item) => item !== task);
      persist();
    },
  };
}
