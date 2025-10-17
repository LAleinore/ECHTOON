// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  // === Управление состоянием пользователя ===
  const authContainer = document.querySelector('.auth');
  const modal = document.getElementById('authModal');
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const closeModal = document.querySelector('.close-modal');

  // Проверяем, вошёл ли пользователь
  function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user && authContainer) {
      authContainer.innerHTML = `
        <span style="font-weight: bold; color: #d6336c;">Привет, ${user.name}! 👋</span>
        <button class="btn" id="logoutBtn">Выйти</button>
      `;
      document.getElementById('logoutBtn')?.addEventListener('click', logout);
    } else if (authContainer) {
      authContainer.innerHTML = `
        <button class="btn" id="loginBtn">Войти</button>
        <button class="btn" id="registerBtn">Регистрация</button>
      `;
      document.getElementById('loginBtn')?.addEventListener('click', () => modal.classList.add('active'));
      document.getElementById('registerBtn')?.addEventListener('click', openRegister);
    }
  }

  function openRegister() {
    modal.classList.add('active');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.tab-btn[data-tab="register"]').classList.add('active');
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
  }

  function logout() {
    localStorage.removeItem('currentUser');
    updateAuthUI();
    alert('Вы вышли из аккаунта. До скорой встречи! 💖');
  }

  // === Модальное окно ===
  if (loginBtn) loginBtn.addEventListener('click', () => modal.classList.add('active'));
  if (registerBtn) registerBtn.addEventListener('click', openRegister);
  if (closeModal) closeModal.addEventListener('click', () => modal.classList.remove('active'));
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  // Переключение вкладок
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
      document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
    });
  });

  // === Регистрация ===
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const password = document.getElementById('regPassword').value;

      if (!name || !email || !password) {
        alert('Пожалуйста, заполни все поля.');
        return;
      }

      // Проверка: нет ли уже такого email
      const users = JSON.parse(localStorage.getItem('users')) || [];
      if (users.some(u => u.email === email)) {
        alert('Пользователь с таким email уже существует!');
        return;
      }

      // Сохраняем (пароль в base64 — НЕ для продакшена, только для демо!)
      const newUser = {
        name,
        email,
        password: btoa(password) // простая "защита"
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify({ name, email }));

      modal.classList.remove('active');
      updateAuthUI();
      alert(`Добро пожаловать, ${name}! 🌸\nТеперь ты часть нашей семьи!`);
    });
  }

  // === Вход ===
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      const users = JSON.parse(localStorage.getItem('users')) || [];
      const user = users.find(u => u.email === email && u.password === btoa(password));

      if (user) {
        localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
        modal.classList.remove('active');
        updateAuthUI();
        alert(`Привет, ${user.name}! Рады тебя видеть! 🌈`);
      } else {
        alert('Неверный email или пароль. Попробуй ещё раз.');
      }
    });
  }

  // Инициализация UI
  updateAuthUI();
});