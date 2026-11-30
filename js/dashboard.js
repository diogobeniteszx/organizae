document.addEventListener("DOMContentLoaded", () => {
  const user = Store.currentUser();
  if (!user) return;
  const title = document.querySelector("#welcome-title");
  title.textContent = `Olá, ${user.name.split(" ")[0]}! Vamos organizar seu dia?`;
  document.querySelector("#today-label").textContent = new Date()
    .toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    })
    .toUpperCase();
  const activities = Store.activities().filter((a) => a.userId === user.id);
  const pending = activities.filter((a) => a.status !== "done");
  const done = activities.filter((a) => a.status === "done");
  const soon = pending.filter(
    (a) => daysUntil(a.date) >= 0 && daysUntil(a.date) <= 7,
  );
  document.querySelector("#stat-total").textContent = activities.length;
  document.querySelector("#stat-pending").textContent = pending.length;
  document.querySelector("#stat-done").textContent = done.length;
  document.querySelector("#stat-soon").textContent = soon.length;
  const percent = activities.length
    ? Math.round((done.length / activities.length) * 100)
    : 0;
  document
    .querySelector("#progress-ring")
    .style.setProperty("--progress", `${percent}%`);
  document.querySelector("#progress-value").textContent = `${percent}%`;
  document.querySelector("#progress-done").textContent = done.length;
  document.querySelector("#progress-pending").textContent = pending.length;
  const list = document.querySelector("#upcoming-list");
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const next = [...pending]
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        (priorityOrder[a.priority] ?? 1) - (priorityOrder[b.priority] ?? 1),
    )
    .slice(0, 5);
  list.innerHTML = next.length
    ? next
        .map(
          (a) =>
            `<div class="activity-item"><span class="activity-marker"></span><div class="activity-main"><strong>${escapeHTML(a.title)}</strong><small>${escapeHTML(getSubjectName(a.subjectId))}</small></div><span class="priority ${a.priority}">${priorityLabel(a.priority)}</span><span class="activity-date">${formatDate(a.date)}</span></div>`,
        )
        .join("")
    : `<div class="empty-state"><strong>Nenhuma atividade pendente</strong>Adicione uma atividade para começar seu planejamento.</div>`;
  const week = document.querySelector("#week-strip"),
    today = new Date(),
    start = new Date(today);
  const localISO = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const todayISO = localISO(today);
  start.setHours(0, 0, 0, 0);
  start.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  week.innerHTML = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const count = pending.filter((a) => a.date === iso).length;
    return `<div class="week-day ${iso === todayISO ? "today" : ""}"><small>${d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</small><strong>${d.getDate()}</strong>${count ? `<i title="${count} atividade(s)"></i>` : ""}</div>`;
  }).join("");
});
function escapeHTML(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
