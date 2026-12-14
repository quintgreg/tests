import type { Task } from "../../types/Task";
import { requireElement } from "../../utils/requireElement";
import type { TaskFilter } from "../TaskFilters";
import { emptyStateMarkup, mountEmptyState } from "./EmptyState";
import { createTaskRow } from "./TaskRow";
import styles from "./TaskList.module.css";

const emptyMessages = {
  all: {
    title: "Пока нет задач",
    description: "Добавьте первую задачу, чтобы начать.",
  },
  active: {
    title: "Все задачи выполнены",
    description: "Выполненные задачи доступны во вкладке «Готово».",
  },
  completed: {
    title: "Пока нет выполненных задач",
    description: "Отметьте задачу галочкой, и она появится здесь.",
  },
};

export const taskListMarkup = `<ul class="${styles.list}" id="task-list" hidden></ul>${emptyStateMarkup}`;

export function mountTaskList(root: ParentNode, actions: {
  toggle: (task: Task, index: number, completed: boolean) => void;
  remove: (task: Task, index: number) => void;
}) {
  const list = requireElement(root, "#task-list");
  const renderEmptyState = mountEmptyState(root);

  return {
    render(visibleTasks: readonly Task[], total: number, filter: TaskFilter) {
      const rows = visibleTasks.map((task, index) => createTaskRow(
        task,
        (completed) => actions.toggle(task, index, completed),
        () => actions.remove(task, index),
      ));

      list.replaceChildren(...rows);
      list.hidden = rows.length === 0;
      renderEmptyState(rows.length > 0 ? null : emptyMessages[total ? filter : "all"]);
    },
    getControl(index: number, name: "complete" | "delete") {
      const row = list.children[index] ?? list.lastElementChild;
      return row?.querySelector<HTMLElement>(`[data-task-control="${name}"]`);
    },
  };
}
