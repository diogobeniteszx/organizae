document.addEventListener("DOMContentLoaded", () => {
  const user = Store.currentUser();
  if (!user) return;
  const $ = (id) => document.getElementById(id),
    modal = $("subject-modal"),
    form = $("subject-form");
  function render() {
    const subjects = Store.subjects().filter((s) => s.userId === user.id),
      activities = Store.activities();
    $("subjects-container").innerHTML = subjects.length
      ? subjects
          .map((s) => {
            const count = activities.filter(
              (a) => a.userId === user.id && a.subjectId === s.id,
            ).length;
            return `<article class="subject-card"><div class="subject-card-top"><span class="subject-symbol">${esc(s.name.charAt(0).toUpperCase())}</span><div class="row-actions"><button class="action-button" data-edit-subject="${s.id}" title="Editar">✎</button><button class="action-button" data-delete-subject="${s.id}" title="Excluir">×</button></div></div><h3>${esc(s.name)}</h3><p>${esc(s.professor || "Professor não informado")}${s.code ? " • " + esc(s.code) : ""}</p><div class="subject-card-footer"><span>Atividades vinculadas</span><strong>${count}</strong></div></article>`;
          })
          .join("")
      : `<div class="panel empty-state" style="grid-column:1/-1"><strong>Você ainda não cadastrou disciplinas</strong>Adicione suas matérias para organizar as atividades por disciplina.</div>`;
  }
  function open(s = null) {
    form.reset();
    $("subject-message").textContent = "";
    $("subject-message").className = "form-message";
    $("subject-id").value = s?.id || "";
    $("subject-name").value = s?.name || "";
    $("subject-professor").value = s?.professor || "";
    $("subject-code").value = s?.code || "";
    $("subject-modal-title").textContent = s
      ? "Editar disciplina"
      : "Nova disciplina";
    modal.classList.add("open");
    $("subject-name").focus();
  }
  function close() {
    modal.classList.remove("open");
  }
  $("open-subject-modal").addEventListener("click", () => open());
  ["close-subject-modal", "cancel-subject"].forEach((id) =>
    $(id).addEventListener("click", close),
  );
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const all = Store.subjects(),
      id = $("subject-id").value,
      name = $("subject-name").value.trim();
    if (
      all.some(
        (s) =>
          s.userId === user.id &&
          s.name.toLowerCase() === name.toLowerCase() &&
          s.id !== id,
      )
    ) {
      $("subject-message").textContent =
        "Você já cadastrou uma disciplina com esse nome.";
      return;
    }
    const item = {
      id: id || Store.uid(),
      userId: user.id,
      name,
      professor: $("subject-professor").value.trim(),
      code: $("subject-code").value.trim(),
    };
    Store.saveSubjects(
      id ? all.map((s) => (s.id === id ? item : s)) : [...all, item],
    );
    close();
    render();
    showToast(id ? "Disciplina atualizada!" : "Disciplina cadastrada!");
  });
  $("subjects-container").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit-subject]"),
      del = e.target.closest("[data-delete-subject]"),
      all = Store.subjects();
    if (edit) {
      const s = all.find((x) => x.id === edit.dataset.editSubject);
      if (s) open(s);
    }
    if (del) {
      const id = del.dataset.deleteSubject,
        linked = Store.activities().some((a) => a.subjectId === id);
      if (linked) {
        showToast("Não é possível excluir: existem atividades vinculadas.");
        return;
      }
      if (confirm("Deseja excluir esta disciplina?")) {
        Store.saveSubjects(all.filter((s) => s.id !== id));
        render();
        showToast("Disciplina excluída.");
      }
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
