import styles from "./PageHeader.module.css";

export const pageHeaderMarkup = `
  <header class="${styles.header}">
    <span class="${styles.icon}" aria-hidden="true"><span class="${styles.checkmark}"></span></span>
    <h1 class="${styles.title}">Список задач</h1>
  </header>`;
