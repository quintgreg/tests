import { pageHeaderMarkup } from "../../components/PageHeader";
import { mountProgressPanel, progressPanelMarkup } from "../../components/ProgressPanel";
import { mountStorageNote, storageNoteMarkup } from "../../components/StorageNote";
import { filterTasks, mountTaskFilters, taskFiltersMarkup, type TaskFilter } from "../../features/TaskFilters";
import { mountTaskForm, taskFormMarkup } from "../../features/TaskForm";
import { mountTaskList, taskListMarkup } from "../../features/TaskList";
import { createTasks } from "../../features/Tasks";
import { mountDashboardLayout } from "../../layouts/DashboardLayout";
import { requireElement } from "../../utils/requireElement";
import styles from "./TasksPage.module.css";

export function mountTasksPage(root: HTMLElement) {
  mountDashboardLayout(root, pageHeaderMarkup, `
    <section class="${styles.panel}" aria-label="Задачи">
      ${taskFormMarkup}${taskFiltersMarkup}${taskListMarkup}${storageNoteMarkup}
    </section>`, progressPanelMarkup);
  root.insertAdjacentHTML("beforeend", `<p class="${styles.visuallyHidden}" id="announcement" role="status"></p>`);

  const announcement = requireElement(root, "#announcement");
  const tasks = createTasks(mountStorageNote(root));
  let filter: TaskFilter = "all";

  const titleInput = mountTaskForm(root, (title) => {
    tasks.add(title);
    if (filter === "completed") filter = "all";
    render();
    announcement.textContent = `Задача «${title}» добавлена.`;
  });

  const renderFilters = mountTaskFilters(root, (newFilter) => {
    filter = newFilter;
    render();
  });

  const list = mountTaskList(root, {
    toggle(task, index, completed) {
      tasks.setCompleted(task, completed);
      render();
      (list.getControl(index, "complete") ?? titleInput).focus();
      announcement.textContent = completed ? "Задача выполнена." : "Задача снова в работе.";
    },
    remove(task, index) {
      tasks.remove(task);
      render();
      (list.getControl(index, "delete") ?? titleInput).focus();
      announcement.textContent = `Задача «${task.title}» удалена.`;
    },
  });

  const renderProgress = mountProgressPanel(root);

  function render() {
    const items = tasks.items;
    list.render(filterTasks(items, filter), items.length, filter);
    renderProgress(items.length, items.filter((task) => task.completed).length);
    renderFilters(filter);
  }

  tasks.subscribe(render);
  render();
}
