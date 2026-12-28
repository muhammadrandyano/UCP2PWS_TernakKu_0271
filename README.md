# 🐄 TernakKu – Backend API

## 1. Deskripsi Proyek

**TernakKu** merupakan aplikasi pengelolaan data peternakan yang dikembangkan untuk membantu pengguna dalam mengelola informasi hewan ternak secara digital.

Backend TernakKu dibangun menggunakan **Node.js, Express.js, dan PostgreSQL** dengan menerapkan RESTful API. Sistem menyediakan fitur autentikasi pengguna serta pengelolaan data hewan ternak menggunakan operasi CRUD (Create, Read, Update, Delete).

Aplikasi ini menggunakan JSON Web Token (JWT) untuk autentikasi dan Sequelize ORM untuk mengelola interaksi dengan database PostgreSQL.

## 2. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Node.js | Runtime JavaScript |
| Express.js | Framework backend |
| PostgreSQL | Database |
| Sequelize | ORM |
| JWT | Autentikasi pengguna |
| Bcrypt | Hashing password |
| Postman | Pengujian API |
| Dotenv | Pengelolaan environment variable |

## 3. Fitur Utama

### A. Autentikasi Pengguna
- Registrasi akun pengguna.
- Login menggunakan email dan password.
- Password disimpan dalam bentuk hash menggunakan Bcrypt.
- Autentikasi menggunakan JSON Web Token (JWT).

### B. Manajemen Profil Pengguna
- Menampilkan informasi profil pengguna.
- Mengakses profil menggunakan token autentikasi.

### C. Manajemen Data Hewan Ternak
- Menambahkan data hewan ternak.
- Menampilkan seluruh data hewan ternak.
- Menampilkan detail hewan berdasarkan ID.
- Memperbarui data hewan ternak.
- Menghapus data hewan ternak.

### D. Database
- Menggunakan PostgreSQL.
- Menggunakan Sequelize ORM.
- Relasi antara tabel User dan Hewan menggunakan relasi One-to-Many.

## 4. Struktur Folder

```text
UCP2-TernakKu/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   │
│   ├── middlewares/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── User.model.js
│   │   ├── Hewan.model.js
│   │   └── index.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   │
│   ├── services/
│   │   └── auth.service.js
│   │
│   └── index.js
│
├── tests/
│   └── unit/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 5. Persyaratan Sistem

Sebelum menjalankan proyek, pastikan perangkat sudah memiliki:

- Node.js
- npm
- PostgreSQL
- Postman
- Visual Studio Code (opsional)

## 6. Instalasi dan Menjalankan Proyek Secara Lokal

### Langkah 1 – Clone Repository

```bash
git clone [URL_REPOSITORY]
```

Masuk ke direktori proyek:

```bash
cd UCP2-TernakKu
```

### Langkah 2 – Install Dependencies

```bash
npm install
```

### Langkah 3 – Membuat Database

Buat database PostgreSQL dengan nama:

```sql
CREATE DATABASE ternakku_ucp2;
```

### Langkah 4 – Konfigurasi Environment

Buat atau sesuaikan file `.env` pada direktori utama proyek.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=ternakku_ucp2
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret
```

Sesuaikan konfigurasi database dengan PostgreSQL yang digunakan.

**Catatan:** Jangan mengunggah file `.env` ke repository GitHub karena berisi informasi sensitif.

### Langkah 5 – Menjalankan Server

Jalankan perintah:

```bash
npm run dev
```

Jika berhasil, terminal akan menampilkan:

```text
Database PostgreSQL connected!
Database models synchronized!
Server running on port 3000
```

### Langkah 6 – Mengecek API

Buka browser atau Postman:

```text
GET http://localhost:3000/
```

Response:

```json
{
  "success": true,
  "message": "TernakKu API is running!"
}
```

## 7. Dokumentasi Endpoint API

Base URL:

```text
http://localhost:3000/api/v1
```

### A. Authentication

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |

**Contoh Register:**

```json
{
  "nama": "Randy",
  "email": "randy@example.com",
  "password": "password123"
}
```

**Contoh Login:**

```json
{
  "email": "randy@example.com",
  "password": "password123"
}
```

### B. User

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/users/profile` | Menampilkan profil pengguna |

Endpoint profil membutuhkan token JWT melalui Authorization Header.

```text
Authorization: Bearer [TOKEN]
```

### C. Hewan Ternak

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/hewan` | Menambahkan hewan |
| GET | `/hewan` | Menampilkan semua hewan |
| GET | `/hewan/:id` | Menampilkan detail hewan |
| PUT | `/hewan/:id` | Memperbarui data hewan |
| DELETE | `/hewan/:id` | Menghapus data hewan |

**Contoh Request Tambah Hewan:**

```json
{
  "nama": "Sapi Limousin",
  "jenis": "Sapi",
  "umur": 2,
  "harga": 15000000,
  "status": "tersedia"
}
```

**Contoh Request Update Hewan:**

```json
{
  "nama": "Sapi Limousin Premium",
  "jenis": "Sapi",
  "umur": 3,
  "harga": 18000000,
  "status": "tersedia"
}
```

## 8. Pengujian API Menggunakan Postman

Pengujian dilakukan menggunakan Postman untuk memastikan seluruh endpoint dapat berjalan sesuai fungsinya.

### Hasil Pengujian

| No. | Pengujian | Method | Hasil |
|---|---|---|---|
| 1 | Registrasi pengguna | POST | Berhasil |
| 2 | Login pengguna | POST | Berhasil |
| 3 | Menampilkan profil | GET | Berhasil |
| 4 | Menambahkan data hewan | POST | Berhasil |
| 5 | Menampilkan semua hewan | GET | Berhasil |
| 6 | Menampilkan detail hewan | GET | Berhasil |
| 7 | Memperbarui data hewan | PUT | Berhasil |
| 8 | Menghapus data hewan | DELETE | Berhasil |

### Ringkasan Pengujian

Berdasarkan pengujian yang telah dilakukan, seluruh fitur utama API TernakKu berhasil dijalankan.

Pengujian menghasilkan response HTTP yang sesuai, di antaranya:

- `200 OK` – Permintaan berhasil.
- `201 Created` – Data berhasil dibuat.

Dengan demikian, fitur utama autentikasi, pengelolaan profil, serta CRUD data hewan ternak telah berhasil diuji menggunakan Postman.

## 9. Relasi Database

Sistem menggunakan dua model utama, yaitu User dan Hewan.

Relasi database menggunakan konsep **One-to-Many**, yaitu:

- Satu User dapat memiliki banyak data Hewan.
- Satu Hewan hanya dimiliki oleh satu User.

Relasi diimplementasikan menggunakan Sequelize ORM dengan foreign key `userId`.

## 10. Kesimpulan

Backend **TernakKu** telah berhasil dikembangkan menggunakan Node.js, Express.js, PostgreSQL, dan Sequelize ORM.

Fitur utama yang berhasil diimplementasikan meliputi autentikasi pengguna, pengelolaan profil, serta pengelolaan data hewan ternak menggunakan operasi CRUD.

Berdasarkan hasil pengujian menggunakan Postman, seluruh endpoint utama yang dikembangkan berhasil memberikan response sesuai dengan fungsi masing-masing.

Proyek ini menjadi implementasi pengembangan RESTful API dengan database relasional, autentikasi JWT, serta pengelolaan data menggunakan Sequelize ORM.

---

**TernakKu Backend – UCP 2 PAM**  
Dikembangkan sebagai bagian dari penyelesaian tugas UCP 2 Pemrograman Aplikasi Mobile.
