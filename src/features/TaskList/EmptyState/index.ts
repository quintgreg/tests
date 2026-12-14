import { requireElement } from "../../../utils/requireElement";
import styles from "./EmptyState.module.css";

export const emptyStateMarkup = `
  <div class="${styles.state}" id="empty-state">
    <span class="${styles.icon}" aria-hidden="true"><span class="${styles.checklist}"></span></span>
    <p class="${styles.title}" id="empty-title"></p>
    <p class="${styles.description}" id="empty-description"></p>
  </div>`;

export function mountEmptyState(root: ParentNode) {
  const state = requireElement(root, "#empty-state");
  const title = requireElement(state, "#empty-title");
  const description = requireElement(state, "#empty-description");

  return (message: { title: string; description: string } | null) => {
    state.hidden = message === null;
    if (message) {
      title.textContent = message.title;
      description.textContent = message.description;
    }
  };
}
