import styles from "./DashboardLayout.module.css";

export function mountDashboardLayout(root: HTMLElement, header: string, content: string, sidebar: string) {
  root.classList.add(styles.workspace);
  root.innerHTML = `${header}<div class="${styles.dashboard}">${content}${sidebar}</div>`;
}
