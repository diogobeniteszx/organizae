document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const loginForm = $("#login-form");
  const registerForm = $("#register-form");

  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.textContent = showing ? "Ocultar" : "Mostrar";
      button.setAttribute(
        "aria-label",
        showing ? "Ocultar senha" : "Mostrar senha",
      );
    });
  });

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = $("#login-email").value.trim().toLowerCase();
      const password = $("#login-password").value;
      const message = $("#login-message");
      const user = Store.users().find(
        (item) =>
          item.email.toLowerCase() === email && item.password === password,
      );

      if (!user) {
        message.textContent =
          "E-mail ou senha incorretos. Confira seus dados e tente novamente.";
        message.classList.add("error");
        $("#login-password").setAttribute("aria-invalid", "true");
        return;
      }

      message.textContent = "";
      message.classList.remove("error");
      $("#login-password").removeAttribute("aria-invalid");
      Store.saveSession({
        userId: user.id,
        remember: $("#remember-me").checked,
      });
      window.location.assign("html/dashboard.html");
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("#register-name").value.trim().replace(/\s+/g, " ");
      const email = $("#register-email").value.trim().toLowerCase();
      const institution = $("#register-institution").value.trim();
      const course = $("#register-course").value.trim();
      const password = $("#register-password").value;
      const confirmation = $("#register-confirm").value;
      const message = $("#register-message");

      message.textContent = "";
      message.className = "form-message";

      const showError = (text) => {
        message.textContent = text;
        message.classList.add("error");
      };

      if (name.length < 3)
        return showError("Informe seu nome completo (mínimo de 3 caracteres).");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return showError("Informe um endereço de e-mail válido.");
      if (password.length < 8)
        return showError("A senha deve possuir pelo menos 8 caracteres.");
      if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        return showError("Use pelo menos uma letra e um número na senha.");
      }
      if (password !== confirmation)
        return showError("As senhas informadas não são iguais.");

      const users = Store.users();
      if (users.some((item) => item.email.toLowerCase() === email)) {
        return showError(
          "Este e-mail já possui cadastro. Faça login ou utilize outro endereço.",
        );
      }

      const user = {
        id: Store.uid(),
        name,
        email,
        institution,
        course,
        password,
        createdAt: new Date().toISOString(),
      };

      users.push(user);
      if (!Store.saveUsers(users)) {
        return showError(
          "Não foi possível salvar seu cadastro neste navegador. Verifique o espaço disponível.",
        );
      }

      Store.saveSession({ userId: user.id, remember: true });
      window.location.assign("dashboard.html");
    });
  }
});
