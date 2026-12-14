import { requireElement } from "../../utils/requireElement";
import styles from "./StorageNote.module.css";

const savedMessage = "Задачи сохраняются в этом браузере.";
const errorMessage = "Хранилище браузера недоступно. Изменения могут потеряться после обновления страницы.";

export const storageNoteMarkup = `
  <footer class="${styles.note}" id="storage-note" role="status">
    <span class="${styles.icon}" aria-hidden="true"></span>
    <span id="storage-message">${savedMessage}</span>
  </footer>`;

export function mountStorageNote(root: ParentNode) {
  const note = requireElement(root, "#storage-note");
  const message = requireElement(note, "#storage-message");

  return (hasError: boolean) => {
    note.classList.toggle(styles.error, hasError);
    message.textContent = hasError ? errorMessage : savedMessage;
  };
}
