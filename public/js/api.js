
/* ======================================
   TERNAKKU - API CONFIGURATION
====================================== */

// Menggunakan domain yang sama dengan website Vercel
const API_BASE_URL = '/api/v1';

// Mengambil token login dari localStorage
function getToken() {
  return localStorage.getItem('ternakku_token');
}

// Menyimpan token login
function saveToken(token) {
  localStorage.setItem('ternakku_token', token);
}

// Menghapus token ketika logout
function removeToken() {
  localStorage.removeItem('ternakku_token');
  localStorage.removeItem('ternakku_user');
}

// Mengambil data user yang sedang login
function getCurrentUser() {
  const user = localStorage.getItem('ternakku_user');

  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch (error) {
    return null;
  }
}

// Menyimpan data user
function saveCurrentUser(user) {
  localStorage.setItem('ternakku_user', JSON.stringify(user));
}

// Fungsi utama untuk request API
async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  // Tambahkan token jika tersedia
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    const contentType = response.headers.get('content-type') || '';

    let result;

    if (contentType.includes('application/json')) {
      result = await response.json();
    } else {
      const responseText = await response.text();
      throw new Error(
        `Server mengembalikan respons bukan JSON (${response.status}). Periksa konfigurasi backend Vercel.`
      );
    }

    if (!response.ok) {
      throw new Error(
        result.message ||
        result.error ||
        'Terjadi kesalahan pada server'
      );
    }

    return result;

  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Format angka menjadi Rupiah
function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
}
