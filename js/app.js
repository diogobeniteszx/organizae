document.addEventListener("DOMContentLoaded", () => {
  const publicPages = ["index.html", "cadastro.html", ""];
  const page = location.pathname.split("/").pop();
  const user = Store.currentUser();
  if (!user && !publicPages.includes(page)) {
    location.href = "index.html";
    return;
  }
  if (user) {
    const name = document.querySelector("#top-user-name"),
      avatar = document.querySelector("#user-avatar");
    if (name) name.textContent = user.name.split(" ")[0];
    if (avatar) avatar.textContent = user.name.trim().charAt(0).toUpperCase();
  }
  document.querySelectorAll("[data-logout]").forEach((btn) =>
    btn.addEventListener("click", () => {
      Store.clearSession();
      location.href = "index.html";
    }),
  );
  const toggle = document.querySelector("#menu-toggle"),
    sidebar = document.querySelector("#sidebar");
  if (toggle && sidebar)
    toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.addEventListener("click", (e) => {
    if (
      sidebar?.classList.contains("open") &&
      !sidebar.contains(e.target) &&
      !toggle.contains(e.target)
    )
      sidebar.classList.remove("open");
  });
});
function formatDate(value, options = { day: "2-digit", month: "short" }) {
  if (!value) return "Sem data";
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR", options);
}
function daysUntil(value) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const date = new Date(`${value}T00:00:00`);
  return Math.round((date - now) / 86400000);
}
function priorityLabel(p) {
  return { high: "Alta", medium: "Média", low: "Baixa" }[p] || "Média";
}
function statusFor(activity) {
  if (activity.status === "done") return "done";
  return daysUntil(activity.date) < 0 ? "overdue" : "pending";
}
function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function getSubjectName(id) {
  return (
    Store.subjects().find((s) => s.id === id)?.name || "Disciplina removida"
  );
}
