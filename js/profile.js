document.addEventListener("DOMContentLoaded", () => {
  const user = Store.currentUser();
  if (!user) return;
  const $ = (id) => document.getElementById(id);
  $("profile-avatar").textContent = user.name.charAt(0).toUpperCase();
  $("profile-display-name").textContent = user.name;
  $("profile-display-email").textContent = user.email;
  $("profile-name").value = user.name;
  $("profile-email").value = user.email;
  $("profile-institution").value = user.institution || "";
  $("profile-course").value = user.course || "";
  $("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const users = Store.users(),
      updated = {
        ...user,
        name: $("profile-name").value.trim(),
        institution: $("profile-institution").value.trim(),
        course: $("profile-course").value.trim(),
      };
    Store.saveUsers(users.map((u) => (u.id === user.id ? updated : u)));
    $("profile-display-name").textContent = updated.name;
    $("profile-avatar").textContent = updated.name.charAt(0).toUpperCase();
    $("top-user-name").textContent = updated.name.split(" ")[0];
    $("user-avatar").textContent = updated.name.charAt(0).toUpperCase();
    $("profile-message").textContent = "Informações atualizadas com sucesso.";
    $("profile-message").classList.add("success");
    showToast("Perfil atualizado!");
  });
});
