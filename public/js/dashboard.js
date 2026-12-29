
// ======================================
// TernakKu - Dashboard & Data Ternak
// ======================================

document.addEventListener('DOMContentLoaded', () => {
  if (!getToken()) {
    window.location.href = 'login.html';
    return;
  }

  const logoutBtn = document.getElementById('logoutBtn');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }

  const addHewanBtn = document.getElementById('addHewanBtn');

  if (addHewanBtn) {
    addHewanBtn.addEventListener('click', tambahHewan);
  }

  loadProfile();

  // Dashboard dan Data Ternak menggunakan API yang sama
  loadHewan();
});

// ======================================
// RESPONSE DATA
// ======================================

function getResponseData(result) {
  return result.data ?? result;
}

// ======================================
// PROFILE
// ======================================

async function loadProfile() {
  try {
    const result = await apiRequest('/users/profile');
    const user = getResponseData(result);

    const userName = document.getElementById('userName');

    if (userName) {
      userName.textContent =
        user.nama || user.email || 'Pengguna';
    }

  } catch (error) {
    showMessage(error.message, 'error');
  }
}

// ======================================
// LOAD DATA HEWAN
// ======================================

async function loadHewan() {
  const table = document.getElementById('hewanTable');

  try {
    const result = await apiRequest('/hewan');
    const hewanList = getResponseData(result);

    if (!Array.isArray(hewanList)) {
      throw new Error('Format data ternak tidak sesuai.');
    }

    // Menghitung statistik
    const total = hewanList.length;

    const tersedia = hewanList.filter(
      item => item.status === 'tersedia'
    ).length;

    const terjual = hewanList.filter(
      item => item.status === 'terjual'
    ).length;

    // Statistik hanya ada di halaman Dashboard
    const totalElement = document.getElementById('totalHewan');
    const tersediaElement = document.getElementById('tersediaHewan');
    const terjualElement = document.getElementById('terjualHewan');

    if (totalElement) totalElement.textContent = total;
    if (tersediaElement) tersediaElement.textContent = tersedia;
    if (terjualElement) terjualElement.textContent = terjual;

    // Tabel hanya ada di halaman Data Ternak
    if (!table) return;

    if (total === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center">
            Belum ada data ternak.
          </td>
        </tr>
      `;
      return;
    }

    table.innerHTML = hewanList.map((hewan, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHTML(hewan.nama)}</td>
        <td>${escapeHTML(hewan.jenis)}</td>
        <td>${Number(hewan.umur)} bulan</td>
        <td>${formatRupiah(hewan.harga)}</td>
        <td>
          <span class="status ${escapeHTML(hewan.status)}">
            ${escapeHTML(hewan.status)}
          </span>
        </td>
        <td>
          <button
            class="action-btn edit-btn"
            onclick="editHewan(${Number(hewan.id)})">
            Edit
          </button>

          <button
            class="action-btn delete-btn"
            onclick="hapusHewan(${Number(hewan.id)})">
            Hapus
          </button>
        </td>
      </tr>
    `).join('');

  } catch (error) {
    console.error(error);

    if (table) {
      table.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center">
            Gagal memuat data ternak.
          </td>
        </tr>
      `;
    }

    showMessage(error.message, 'error');
  }
}

// ======================================
// TAMBAH HEWAN
// ======================================

async function tambahHewan() {
  const nama = prompt('Masukkan nama ternak:');
  if (nama === null) return;

  const jenis = prompt('Masukkan jenis ternak:');
  if (jenis === null) return;

  const umurInput = prompt('Masukkan umur ternak (bulan):');
  if (umurInput === null) return;

  const hargaInput = prompt('Masukkan harga ternak:');
  if (hargaInput === null) return;

  const statusInput = prompt(
    'Masukkan status ternak (tersedia/terjual):',
    'tersedia'
  );
  if (statusInput === null) return;

  const umur = Number(umurInput);
  const harga = Number(hargaInput);
  const status = statusInput.trim().toLowerCase();

  if (!nama.trim() || !jenis.trim()) {
    alert('Nama dan jenis ternak wajib diisi.');
    return;
  }

  if (!Number.isInteger(umur) || umur < 0) {
    alert('Umur harus berupa angka bulat dan tidak boleh negatif.');
    return;
  }

  if (!Number.isFinite(harga) || harga < 0) {
    alert('Harga harus berupa angka yang valid.');
    return;
  }

  if (!['tersedia', 'terjual'].includes(status)) {
    alert('Status hanya boleh tersedia atau terjual.');
    return;
  }

  try {
    await apiRequest('/hewan', {
      method: 'POST',
      body: JSON.stringify({
        nama: nama.trim(),
        jenis: jenis.trim(),
        umur,
        harga,
        status
      })
    });

    showMessage('Data ternak berhasil ditambahkan!', 'success');
    await loadHewan();

  } catch (error) {
    showMessage(error.message, 'error');
  }
}

// ======================================
// EDIT HEWAN
// ======================================

async function editHewan(id) {
  try {
    const result = await apiRequest(`/hewan/${id}`);
    const hewan = getResponseData(result);

    const nama = prompt('Nama ternak:', hewan.nama);
    if (nama === null) return;

    const jenis = prompt('Jenis ternak:', hewan.jenis);
    if (jenis === null) return;

    const umurInput = prompt('Umur (bulan):', hewan.umur);
    if (umurInput === null) return;

    const hargaInput = prompt('Harga:', hewan.harga);
    if (hargaInput === null) return;

    const statusInput = prompt(
      'Status (tersedia/terjual):',
      hewan.status
    );
    if (statusInput === null) return;

    const umur = Number(umurInput);
    const harga = Number(hargaInput);
    const status = statusInput.trim().toLowerCase();

    if (!nama.trim() || !jenis.trim()) {
      alert('Nama dan jenis ternak wajib diisi.');
      return;
    }

    if (!Number.isInteger(umur) || umur < 0) {
      alert('Umur harus berupa angka bulat dan tidak boleh negatif.');
      return;
    }

    if (!Number.isFinite(harga) || harga < 0) {
      alert('Harga harus berupa angka yang valid.');
      return;
    }

    if (!['tersedia', 'terjual'].includes(status)) {
      alert('Status hanya boleh tersedia atau terjual.');
      return;
    }

    await apiRequest(`/hewan/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        nama: nama.trim(),
        jenis: jenis.trim(),
        umur,
        harga,
        status
      })
    });

    showMessage('Data ternak berhasil diperbarui!', 'success');
    await loadHewan();

  } catch (error) {
    showMessage(error.message, 'error');
  }
}

// ======================================
// HAPUS HEWAN
// ======================================

async function hapusHewan(id) {
  const konfirmasi = confirm(
    'Apakah kamu yakin ingin menghapus data ternak ini?'
  );

  if (!konfirmasi) return;

  try {
    await apiRequest(`/hewan/${id}`, {
      method: 'DELETE'
    });

    showMessage('Data ternak berhasil dihapus!', 'success');
    await loadHewan();

  } catch (error) {
    showMessage(error.message, 'error');
  }
}

// ======================================
// LOGOUT
// ======================================

function logout() {
  const konfirmasi = confirm('Apakah kamu yakin ingin keluar?');

  if (!konfirmasi) return;

  removeToken();
  window.location.href = 'login.html';
}

// ======================================
// MESSAGE
// ======================================

function showMessage(message, type = 'success') {
  const element = document.getElementById('message');

  if (!element) return;

  element.textContent = message;

  element.className =
    type === 'success' ? 'message-success' : 'message-error';
}

// ======================================
// HTML SECURITY
// ======================================

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };

    return entities[character];
  });
}
