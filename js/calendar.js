document.addEventListener("DOMContentLoaded", () => {
  const user = Store.currentUser();
  if (!user) return;
  const $ = (id) => document.getElementById(id);
  let cursor = new Date();
  cursor.setDate(1);
  let selected = new Date();
  const today = new Date();
  const iso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function render() {
    const year = cursor.getFullYear(),
      month = cursor.getMonth();
    $("calendar-title").textContent = cursor.toLocaleDateString("pt-BR", {
      month: "long",
      year: "numeric",
    });
    const first = new Date(year, month, 1),
      start = new Date(year, month, 1);
    start.setDate(1 - ((first.getDay() + 6) % 7));
    const activities = Store.activities().filter((a) => a.userId === user.id);
    let html = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
      .map((d) => `<div class="calendar-weekday">${d}</div>`)
      .join("");
    for (let i = 0; i < 42; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = iso(d),
        items = activities.filter((a) => a.date === key),
        classes = [
          "calendar-day",
          d.getMonth() !== month ? "outside" : "",
          key === iso(today) ? "today" : "",
          key === iso(selected) ? "selected" : "",
        ]
          .filter(Boolean)
          .join(" ");
      html += `<button class="${classes}" data-day="${key}"><span class="day-number">${d.getDate()}</span>${
        items.length
          ? `<div class="calendar-dots">${items
              .slice(0, 4)
              .map(() => "<i></i>")
              .join(
                "",
              )}</div><div class="calendar-day-count">${items.length} ${items.length === 1 ? "atividade" : "atividades"}</div>`
          : ""
      }</button>`;
    }
    $("calendar-grid").innerHTML = html;
    renderSelected();
  }
  function renderSelected() {
    const key = iso(selected),
      items = Store.activities().filter(
        (a) => a.userId === user.id && a.date === key,
      );
    $("selected-day-title").textContent =
      `Atividades de ${selected.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })}`;
    $("selected-day-list").innerHTML = items.length
      ? items
          .map(
            (a) =>
              `<div class="activity-item"><span class="activity-marker"></span><div class="activity-main"><strong>${esc(a.title)}</strong><small>${esc(getSubjectName(a.subjectId))}</small></div><span class="priority ${a.priority}">${priorityLabel(a.priority)}</span><span class="status-pill ${statusFor(a)}">${a.status === "done" ? "Concluída" : statusFor(a) === "overdue" ? "Atrasada" : "Pendente"}</span></div>`,
          )
          .join("")
      : `<div class="empty-state"><strong>Nenhuma atividade nesta data</strong>Você pode aproveitar este espaço para planejar uma nova entrega.</div>`;
  }
  $("prev-month").addEventListener("click", () => {
    cursor.setMonth(cursor.getMonth() - 1);
    render();
  });
  $("next-month").addEventListener("click", () => {
    cursor.setMonth(cursor.getMonth() + 1);
    render();
  });
  $("today-month").addEventListener("click", () => {
    cursor = new Date(today.getFullYear(), today.getMonth(), 1);
    selected = new Date(today);
    render();
  });
  $("calendar-grid").addEventListener("click", (e) => {
    const day = e.target.closest("[data-day]");
    if (day) {
      selected = new Date(`${day.dataset.day}T12:00:00`);
      render();
    }
  });
  render();
});
function esc(v = "") {
  return String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
