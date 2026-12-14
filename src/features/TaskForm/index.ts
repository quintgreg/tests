import { requireElement } from "../../utils/requireElement";
import styles from "./TaskForm.module.css";

export const taskFormMarkup = `
  <form class="${styles.form}" id="task-form" novalidate>
    <label for="task-title">Новая задача</label>
    <div class="${styles.row}">
      <input class="${styles.input}" id="task-title" name="title" type="text" maxlength="240" required
        autocomplete="off" placeholder="Например, полить цветы" aria-describedby="form-error">
      <button class="${styles.addButton}" type="submit">
        <span class="${styles.plus}" aria-hidden="true"></span>Добавить
      </button>
    </div>
    <p class="${styles.error}" id="form-error" role="alert" hidden>Введите название задачи.</p>
  </form>`;

export function mountTaskForm(root: ParentNode, onAdd: (title: string) => void) {
  const form = requireElement<HTMLFormElement>(root, "#task-form");
  const titleInput = requireElement<HTMLInputElement>(form, "#task-title");
  const formError = requireElement(form, "#form-error");

  function clearError() {
    formError.hidden = true;
    titleInput.removeAttribute("aria-invalid");
  }

  titleInput.addEventListener("input", clearError);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title) {
      formError.hidden = false;
      titleInput.setAttribute("aria-invalid", "true");
      titleInput.focus();
      return;
    }

    clearError();
    form.reset();
    onAdd(title);
    titleInput.focus();
  });

  return titleInput;
}
