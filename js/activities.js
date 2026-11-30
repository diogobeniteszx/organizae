document.addEventListener("DOMContentLoaded", () => {
  const user = Store.currentUser();
  if (!user) return;
  const $ = (id) => document.getElementById(id),
    modal = $("activity-modal"),
    form = $("activity-form");
  const userActivities = () =>
    Store.activities().filter((a) => a.userId === user.id);
  function fillSubjects(selected = "") {
    const subjects = Store.subjects().filter((s) => s.userId === user.id);
    $("activity-subject").innerHTML =
      '<option value="">Selecione uma disciplina</option>' +
      subjects
        .map((s) => `<option value="${s.id}">${esc(s.name)}</option>`)
        .join("");
    $("filter-subject").innerHTML =
      '<option value="all">Todas as disciplinas</option>' +
      subjects
        .map((s) => `<option value="${s.id}">${esc(s.name)}</option>`)
        .join("");
    if (selected) $("activity-subject").value = selected;
  }
  function openModal(activity = null) {
    form.reset();
    $("activity-message").textContent = "";
    $("activity-message").className = "form-message";
    $("activity-id").value = activity?.id || "";
    fillSubjects(activity?.subjectId || "");
    $("activity-modal-title").textContent = activity
      ? "Editar atividade"
      : "Nova atividade";
    $("activity-title").value = activity?.title || "";
    $("activity-description").value = activity?.description || "";
    $("activity-date").value = activity?.date || "";
    $("activity-priority").value = activity?.priority || "medium";
    $("activity-status").value = activity?.status || "pending";
    $("activity-modal").classList.add("open");
    $("activity-title").focus();
  }
  function closeModal() {
    $("activity-modal").classList.remove("open");
  }
  function render() {
    const q = $("activity-search").value.toLowerCase(),
      status = $("filter-status").value,
      subject = $("filter-subject").value,
      sort = $("sort-activities").value;
    let rows = userActivities().filter(
      (a) =>
        (a.title + " " + a.description).toLowerCase().includes(q) &&
        (subject === "all" || a.subjectId === subject),
    );
    rows = rows.filter(
      (a) =>
        status === "all" ||
        (status === "pending" && statusFor(a) === "pending") ||
        (status === "done" && a.status === "done") ||
        (status === "overdue" && statusFor(a) === "overdue"),
    );
    rows.sort((a, b) =>
      sort === "priority"
        ? { high: 0, medium: 1, low: 2 }[a.priority] -
          { high: 0, medium: 1, low: 2 }[b.priority]
        : sort === "created"
          ? (b.createdAt || "").localeCompare(a.createdAt || "")
          : a.date.localeCompare(b.date),
    );
    $("activity-count").textContent =
      `${rows.length} ${rows.length === 1 ? "atividade encontrada" : "atividades encontradas"}`;
    $("activities-container").innerHTML = rows.length
      ? `<table class="activity-table"><thead><tr><th>Atividade</th><th>Disciplina</th><th>Prazo</th><th>Prioridade</th><th>Situação</th><th>Ações</th></tr></thead><tbody>${rows
          .map((a) => {
            const st = statusFor(a);
            return `<tr><td><span class="table-title">${esc(a.title)}</span><span class="table-sub">${esc(a.description || "Sem descrição")}</span></td><td>${esc(getSubjectName(a.subjectId))}</td><td>${formatDate(a.date, { day: "2-digit", month: "short", year: "numeric" })}</td><td><span class="priority ${a.priority}">${priorityLabel(a.priority)}</span></td><td><span class="status-pill ${st}">${st === "done" ? "Concluída" : st === "overdue" ? "Atrasada" : "Pendente"}</span></td><td><div class="row-actions"><button class="action-button" data-edit="${a.id}" title="Editar">✎</button>${a.status !== "done" ? `<button class="action-button" data-done="${a.id}" title="Concluir">✓</button>` : `<button class="action-button" data-undo="${a.id}" title="Reabrir">↶</button>`}<button class="action-button" data-delete="${a.id}" title="Excluir">×</button></div></td></tr>`;
          })
          .join("")}</tbody></table>`
      : `<div class="empty-state"><strong>Nenhuma atividade encontrada</strong>Experimente alterar os filtros ou cadastrar uma nova atividade.</div>`;
  }
  $("open-activity-modal").addEventListener("click", () => {
    fillSubjects();
    if (!Store.subjects().some((s) => s.userId === user.id)) {
      showToast("Cadastre uma disciplina antes de criar uma atividade.");
      location.href = "disciplinas.html";
      return;
    }
    openModal();
  });
  ["close-activity-modal", "cancel-activity"].forEach((id) =>
    $(id).addEventListener("click", closeModal),
  );
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const all = Store.activities(),
      id = $("activity-id").value;
    const item = {
      id: id || Store.uid(),
      userId: user.id,
      title: $("activity-title").value.trim(),
      description: $("activity-description").value.trim(),
      subjectId: $("activity-subject").value,
      date: $("activity-date").value,
      priority: $("activity-priority").value,
      status: $("activity-status").value,
      createdAt: id
        ? all.find((a) => a.id === id)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    };
    if (!item.subjectId) {
      $("activity-message").textContent = "Selecione uma disciplina.";
      return;
    }
    if (
      !item.date ||
      Number.isNaN(new Date(`${item.date}T12:00:00`).getTime())
    ) {
      $("activity-message").textContent = "Informe uma data válida.";
      return;
    }
    const updated = id
      ? all.map((a) => (a.id === id ? item : a))
      : [...all, item];
    Store.saveActivities(updated);
    closeModal();
    render();
    showToast(id ? "Atividade atualizada!" : "Atividade cadastrada!");
  });
  $("activities-container").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit]"),
      done = e.target.closest("[data-done]"),
      undo = e.target.closest("[data-undo]"),
      del = e.target.closest("[data-delete]");
    let all = Store.activities();
    if (edit) {
      const a = all.find((x) => x.id === edit.dataset.edit);
      if (a) openModal(a);
    }
    if (done || undo) {
      const id = (done || undo).dataset[done ? "done" : "undo"];
      Store.saveActivities(
        all.map((a) =>
          a.id === id ? { ...a, status: done ? "done" : "pending" } : a,
        ),
      );
      render();
      showToast(done ? "Atividade concluída!" : "Atividade reaberta.");
    }
    if (del) {
      if (confirm("Deseja realmente excluir esta atividade?")) {
        Store.saveActivities(all.filter((a) => a.id !== del.dataset.delete));
        render();
        showToast("Atividade excluída.");
      }
    }
  });
  [
    "activity-search",
    "filter-status",
    "filter-subject",
    "sort-activities",
  ].forEach((id) =>
    $(id).addEventListener(
      id === "activity-search" ? "input" : "change",
      render,
    ),
  );
  fillSubjects();
  render();
  if (location.hash === "#nova") {
    if (Store.subjects().some((subject) => subject.userId === user.id))
      openModal();
    else showToast("Cadastre uma disciplina antes de criar uma atividade.");
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open"))
      closeModal();
  });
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
