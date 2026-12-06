
const API = "http://localhost:3000";

const regForm = document.getElementById("register");
const loginForm = document.getElementById("login");
const regMessage = document.getElementById("reg-message");
const loginMessage = document.getElementById("login-message");
const userPanel = document.getElementById("user-panel");
const userInfo = document.getElementById("user-info");
const usersList = document.getElementById("users-list");
const btnGetUsers = document.getElementById("btn-get-users");
const btnLogout = document.getElementById("btn-logout");

let token = localStorage.getItem("auth_token");

// Проверка токена при загрузке
if (token) {
  showUserPanel();
}

// Регистрация
regForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  regMessage.textContent = "";
  regMessage.className = "message";

  const formData = new FormData(regForm);
  const data = Object.fromEntries(formData);

  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (!res.ok) throw new Error(result.message);

    regMessage.textContent = result.message;
    regMessage.classList.add("success");
    regForm.reset();
  } catch (err) {
    regMessage.textContent = err.message;
    regMessage.classList.add("error");
  }
});

// Вход
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginMessage.textContent = "";
  loginMessage.className = "message";

  const formData = new FormData(loginForm);
  const data = Object.fromEntries(formData);

  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (!res.ok) throw new Error(result.message);

    token = result.token;
    localStorage.setItem("auth_token", token);
    loginMessage.textContent = result.message;
    loginMessage.classList.add("success");
    loginForm.reset();
    setTimeout(showUserPanel, 1000);
  } catch (err) {
    loginMessage.textContent = err.message;
    loginMessage.classList.add("error");
  }
});

// Показать панель пользователя
async function showUserPanel() {
  document.getElementById("register-form").style.display = "none";
  document.getElementById("login-form").style.display = "none";
  userPanel.style.display = "block";

  try {
    // Декодируем токен для получения user id (без проверки подписи)
    const payload = JSON.parse(atob(token.split(".")[1]));
    userInfo.innerHTML = `
      <p><strong>ID:</strong> ${payload.id}</p>
      <p><strong>Токен:</strong> ${token.slice(0, 20)}...</p>
    `;

    // Загружаем список пользователей
    await loadUsers();
  } catch (err) {
    userInfo.innerHTML = `<p class="message error">Ошибка: ${err.message}</p>`;
  }
}

// Загрузка пользователей
async function loadUsers() {
  try {
    const res = await fetch(`${API}/users`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const users = await res.json();

    if (!res.ok) throw new Error(users.message);

    usersList.innerHTML = users.map(u => `
      <div class="user-item">
        <span>${u.name} (${u.email})</span>
        <button onclick="deleteUser(${u.id})">Удалить</button>
      </div>
    `).join("");
  } catch (err) {
    usersList.innerHTML = `<p class="message error">${err.message}</p>`;
  }
}

// Удаление пользователя
async function deleteUser(id) {
  if (!confirm("Удалить этого пользователя?")) return;

  try {
    const res = await fetch(`${API}/users/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const result = await res.json();

    if (!res.ok) throw new Error(result.message);

    await loadUsers();
  } catch (err) {
    alert(err.message);
  }
}

// Выход
btnLogout.addEventListener("click", () => {
  token = null;
  localStorage.removeItem("auth_token");
  userPanel.style.display = "none";
  document.getElementById("register-form").style.display = "block";
  document.getElementById("login-form").style.display = "block";
  usersList.innerHTML = "";
});

btnGetUsers.addEventListener("click", loadUsers);

// Глобальная функция для onclick
window.deleteUser = deleteUser;
