
// ======================================
// TernakKu - Authentication
// ======================================

document.addEventListener('DOMContentLoaded', () => {
  // Jika sudah login, langsung ke dashboard
  const currentPage = window.location.pathname;

  if (getToken()) {
    if (
      currentPage.endsWith('/login.html') ||
      currentPage.endsWith('/register.html')
    ) {
      window.location.href = 'index.html';
      return;
    }
  }

  // Form Login
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Form Register
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});

// ======================================
// LOGIN
// ======================================

async function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const message = document.getElementById('authMessage');
  const submitButton = document.getElementById('submitButton');

  if (!email || !password) {
    showAuthMessage('Email dan password wajib diisi.', 'error');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Memproses...';

  try {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password
      })
    });

    const responseData = result.data || result;
    const token = responseData.token;
    const user = responseData.user;

    if (!token) {
      throw new Error('Token login tidak ditemukan pada response API.');
    }

    // Simpan token dan data pengguna
    saveToken(token);

    if (user) {
      saveCurrentUser(user);
    }

    showAuthMessage('Login berhasil! Mengalihkan...', 'success');

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 700);

  } catch (error) {
    showAuthMessage(error.message, 'error');

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Masuk';
  }
}

// ======================================
// REGISTER
// ======================================

async function handleRegister(event) {
  event.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  const submitButton = document.getElementById('submitButton');

  if (!nama || !email || !password || !confirmPassword) {
    showAuthMessage('Semua kolom wajib diisi.', 'error');
    return;
  }

  if (password.length < 6) {
    showAuthMessage('Password minimal 6 karakter.', 'error');
    return;
  }

  if (password !== confirmPassword) {
    showAuthMessage('Konfirmasi password tidak cocok.', 'error');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Mendaftarkan...';

  try {
    const result = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        nama,
        email,
        password
      })
    });

    showAuthMessage(
      result.message || 'Registrasi berhasil! Silakan login.',
      'success'
    );

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);

  } catch (error) {
    showAuthMessage(error.message, 'error');

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Daftar';
  }
}

// ======================================
// AUTH MESSAGE
// ======================================

function showAuthMessage(message, type = 'error') {
  const element = document.getElementById('authMessage');

  if (!element) return;

  element.textContent = message;
  element.className = type === 'success'
    ? 'auth-message success'
    : 'auth-message error';
}
