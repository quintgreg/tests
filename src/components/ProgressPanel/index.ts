import { requireElement } from "../../utils/requireElement";
import styles from "./ProgressPanel.module.css";

export const progressPanelMarkup = `
  <aside class="${styles.panel}" aria-labelledby="progress-title">
    <h2 id="progress-title">Прогресс</h2>
    <p class="${styles.percentage}" id="percentage" aria-hidden="true">0%</p>
    <progress id="progress-bar" max="100" value="0" aria-label="Доля выполненных задач"></progress>
    <dl class="${styles.stats}">
      <div><dt>В работе</dt><dd id="active-count">0</dd></div>
      <div><dt>Готово</dt><dd id="completed-count">0</dd></div>
    </dl>
  </aside>`;

export function mountProgressPanel(root: ParentNode) {
  const progress = requireElement<HTMLProgressElement>(root, "#progress-bar");
  const percentageLabel = requireElement(root, "#percentage");
  const activeCount = requireElement(root, "#active-count");
  const completedCount = requireElement(root, "#completed-count");

  return (total: number, completed: number) => {
    const percentage = total ? Math.round(completed / total * 100) : 0;
    progress.value = percentage;
    percentageLabel.textContent = `${percentage}%`;
    activeCount.textContent = String(total - completed);
    completedCount.textContent = String(completed);
  };
}
