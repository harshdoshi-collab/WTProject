document.addEventListener("DOMContentLoaded", function () {
  // ===== REGISTER PAGE =====
  const registerForm = document.getElementById("registerForm");
  const regError = document.getElementById("regError");
  const regSuccess = document.getElementById("regSuccess");

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value.trim();
      const confirm = document.getElementById("regConfirm").value.trim();

      regError.textContent = "";
      regSuccess.textContent = "";

      // Validation
      if (!name || !email || !password || !confirm) {
        regError.textContent = "All fields are required.";
        return;
      }

      if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
        regError.textContent = "Enter a valid email address.";
        return;
      }

      if (password.length < 6) {
        regError.textContent = "Password must be at least 6 characters.";
        return;
      }

      if (password !== confirm) {
        regError.textContent = "Passwords do not match.";
        return;
      }

      // Check if user already exists
      let users = JSON.parse(localStorage.getItem("admins")) || [];
      const exists = users.find(u => u.email === email);
      if (exists) {
        regError.textContent = "This email is already registered.";
        return;
      }

      // Save new user
      users.push({ name, email, password });
      localStorage.setItem("admins", JSON.stringify(users));
      regSuccess.textContent = "Registration successful! Redirecting to login...";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });
  }

  // ===== LOGIN PAGE =====
  const loginForm = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        errorMsg.textContent = "Please fill in all fields.";
        return;
      }

      if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
        errorMsg.textContent = "Enter a valid email.";
        return;
      }

      const users = JSON.parse(localStorage.getItem("admins")) || [];
      const validUser = users.find(u => u.email === email && u.password === password);

      if (validUser) {
        sessionStorage.setItem("adminLoggedIn", "true");
        sessionStorage.setItem("adminName", validUser.name);
        window.location.href = "dashboard.html";
      } else {
        errorMsg.textContent = "Invalid email or password!";
      }
    });
  }

  // ===== SESSION CHECK =====
  if (!loginForm && !registerForm) {
    const loggedIn = sessionStorage.getItem("adminLoggedIn");
    if (!loggedIn) {
      window.location.href = "index.html";
    }
  }

  // ===== LOGOUT =====
  const logoutBtns = document.querySelectorAll("#logoutBtn, #logoutBtnTop");
  logoutBtns.forEach(btn => {
    btn?.addEventListener("click", function () {
      sessionStorage.clear();
      window.location.href = "index.html";
    });
  });

  // ===== DISPLAY ADMIN NAME =====
  const adminNameEl = document.getElementById("adminName");
  if (adminNameEl) {
    adminNameEl.textContent = sessionStorage.getItem("adminName") || "Admin";
  }
});
