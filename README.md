# 🐄 TernakKu – Backend API

**UCP 2 PWS | Project 0271**

TernakKu merupakan proyek pengembangan backend API yang berfokus pada pengelolaan data peternakan. Aplikasi ini dikembangkan menggunakan Node.js, Express.js, PostgreSQL, dan Sequelize ORM.

## 🛠️ Teknologi yang Digunakan

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JSON Web Token (JWT)
- Bcrypt
- Dotenv
- Nodemon

## 📁 Struktur Project

```text
UCP2-TernakKu/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   │   ├── Hewan.model.js
│   │   ├── User.model.js
│   │   └── index.js
│   ├── routes/
│   ├── services/
│   ├── validations/
│   └── index.js
├── tests/
│   └── unit/
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## 🚀 Menjalankan Project di Lokal

### 1. Clone Repository

```bash
git clone https://github.com/muhammadrandyano/UCP2PWS_TernakKu_0271.git
```

### 2. Masuk ke Folder Project

```bash
cd UCP2PWS_TernakKu_0271
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Konfigurasi Environment

Buat file `.env` dan sesuaikan konfigurasi database:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nama_database
DB_USER=postgres
DB_PASSWORD=password_database
```

Sesuaikan nama variabel dengan konfigurasi pada `src/config/database.js`.

### 5. Menjalankan Server

Mode development:

```bash
npm run dev
```

Mode production:

```bash
npm start
```

Server berjalan pada:

```text
http://localhost:3000
```

## 📊 Laporan Progres Pengerjaan

### 📅 Hari 1 – 27 Desember 2026

**Fokus: Inisialisasi Project dan Konfigurasi Backend**

Pekerjaan yang telah dilakukan:

- [x] Membuat project backend TernakKu.
- [x] Menginisialisasi project Node.js.
- [x] Mengatur konfigurasi `package.json`.
- [x] Menginstal dependencies yang diperlukan.
- [x] Membuat struktur folder utama backend.
- [x] Mengatur koneksi database PostgreSQL menggunakan Sequelize.
- [x] Membuat model User.
- [x] Membuat model Hewan.
- [x] Membuat relasi antara User dan Hewan.
- [x] Menjalankan server backend pada port 3000.
- [x] Memastikan koneksi database PostgreSQL berhasil.
- [x] Menguji endpoint utama API melalui browser.
- [x] Membuat repository GitHub dan melakukan commit awal.

**Hasil Pengerjaan:**

Server backend berhasil dijalankan dan database PostgreSQL berhasil terkoneksi. Endpoint utama menampilkan respons JSON:

```json
{
  "success": true,
  "message": "TernakKu API is running!"
}
```

**Status:** Tahap inisialisasi backend selesai.

### 📅 Hari 2 – 28 Desember 2026

**Fokus: Pengembangan Fitur Backend**

Target pengerjaan:

- [ ] Melanjutkan pengembangan authentication.
- [ ] Membuat fitur registrasi dan login pengguna.
- [ ] Mengembangkan middleware autentikasi.
- [ ] Mengembangkan CRUD data hewan.
- [ ] Mengembangkan routes dan controllers.
- [ ] Melakukan pengujian API menggunakan Postman.
- [ ] Memperbaiki error dan melakukan pengujian ulang.

**Status:** Direncanakan.

### 📅 Finalisasi – 29 Desember 2026

**Fokus: Pengujian dan Persiapan Presentasi**

Target pengerjaan:

- [ ] Menyelesaikan seluruh fitur utama.
- [ ] Melakukan pengujian seluruh endpoint.
- [ ] Memastikan validasi dan autentikasi berjalan.
- [ ] Memperbaiki bug yang ditemukan.
- [ ] Melengkapi dokumentasi API.
- [ ] Memperbarui laporan progres README.
- [ ] Melakukan persiapan presentasi dan demo project.

**Status:** Direncanakan.

## 📌 Target Project

Project TernakKu ditargetkan selesai sebelum presentasi dan demonstrasi pada hari Selasa, 29 Desember 2026.

## 👨‍💻 Developer

**Nama:** Muhammad Randyano  
**Kode:** 0271  
**Project:** UCP 2 PWS  
**Repository:** [UCP2PWS_TernakKu_0271](https://github.com/muhammadrandyano/UCP2PWS_TernakKu_0271)
