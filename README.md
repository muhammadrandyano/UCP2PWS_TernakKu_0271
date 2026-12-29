# 🐄 TernakKu – Sistem Manajemen Peternakan

<p align="center">
  <strong>Aplikasi Web Manajemen Data Hewan Ternak Berbasis RESTful API</strong>
</p>

<p align="center">
  <a href="https://ucp-2-pws-ternak-ku-0271-inky.vercel.app/">Live Demo</a> • 
  <a href="https://github.com/muhammadrandyano/UCP2PWS_TernakKu_0271">GitHub Repository</a>
</p>

---

## 1. Deskripsi Proyek

**TernakKu** merupakan aplikasi berbasis web yang dikembangkan untuk membantu pengguna dalam mengelola dan memantau informasi hewan ternak secara digital.

Aplikasi ini dibangun menggunakan **Node.js, Express.js, PostgreSQL, dan JavaScript** dengan menerapkan arsitektur RESTful API. Sistem dilengkapi dengan autentikasi pengguna, manajemen profil, serta pengelolaan data hewan ternak menggunakan operasi CRUD (*Create, Read, Update, Delete*).

TernakKu memiliki antarmuka web yang memudahkan pengguna dalam mengakses informasi peternakan melalui dua halaman utama, yaitu Dashboard dan Data Ternak.

Sistem menggunakan JSON Web Token (JWT) untuk autentikasi pengguna, Sequelize ORM untuk pengelolaan database, serta PostgreSQL sebagai penyimpanan data.

**Status Proyek: Selesai dan berhasil di-deploy.**

## 2. Informasi Proyek

| Informasi | Keterangan |
|---|---|
| Nama Proyek | TernakKu |
| Jenis Aplikasi | Web Application |
| Mata Kuliah | Pengembangan Web Service (PWS) |
| Backend | Node.js dan Express.js |
| Frontend | HTML, CSS, JavaScript |
| Database | PostgreSQL (Neon) |
| Deployment | Vercel |
| Status | Selesai |

## 3. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Node.js | Runtime JavaScript |
| Express.js | Framework backend |
| HTML5 | Struktur halaman web |
| CSS3 | Desain dan tampilan antarmuka |
| JavaScript | Interaksi frontend |
| PostgreSQL | Database relasional |
| Neon | Hosting database PostgreSQL |
| Sequelize | ORM untuk mengelola database |
| JWT | Autentikasi pengguna |
| Bcrypt | Hashing password |
| Postman | Pengujian API |
| Dotenv | Pengelolaan environment variable |
| Vercel | Deployment aplikasi |

## 4. Fitur Utama Aplikasi

### A. Autentikasi Pengguna
- Registrasi akun pengguna.
- Login menggunakan email dan password.
- Password disimpan dalam bentuk hash menggunakan Bcrypt.
- Autentikasi menggunakan JSON Web Token (JWT).
- Logout pengguna.

### B. Dashboard
- Menampilkan ringkasan data peternakan.
- Menampilkan total seluruh ternak.
- Menampilkan jumlah ternak tersedia.
- Menampilkan jumlah ternak terjual.
- Menampilkan informasi pengguna yang sedang login.
- Menyediakan navigasi menuju halaman Data Ternak.

### C. Data Ternak
- Menampilkan seluruh data hewan ternak.
- Menambahkan data hewan ternak.
- Menampilkan detail hewan berdasarkan ID.
- Memperbarui informasi hewan ternak.
- Menghapus data hewan ternak.
- Mengelola status ternak tersedia atau terjual.

### D. Manajemen Profil
- Menampilkan informasi profil pengguna.
- Mengakses profil menggunakan token autentikasi.

### E. Database
- Menggunakan PostgreSQL.
- Database di-host menggunakan Neon.
- Menggunakan Sequelize ORM.
- Relasi antara User dan Hewan menggunakan One-to-Many.
- Data ternak dikaitkan dengan pengguna yang memilikinya.

## 5. Tampilan Aplikasi

### A. Halaman Login

Halaman untuk pengguna masuk ke aplikasi menggunakan email dan password.

### B. Halaman Dashboard

Menampilkan ringkasan jumlah ternak yang dimiliki, jumlah ternak tersedia, dan jumlah ternak terjual.

### C. Halaman Data Ternak

Menampilkan daftar hewan ternak secara terpisah dari Dashboard. Pengguna dapat menambahkan, mengedit, dan menghapus data ternak.

## 6. Struktur Folder Proyek

```text
UCP2-TernakKu/
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── data-ternak.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── api.js
│       ├── auth.js
│       └── dashboard.js
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── hewan.controller.js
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
│   │   ├── user.routes.js
│   │   └── hewan.routes.js
│   │
│   ├── services/
│   │   └── auth.service.js
│   │
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 7. Persyaratan Sistem

Sebelum menjalankan proyek secara lokal, pastikan perangkat telah memiliki:

- Node.js
- npm
- PostgreSQL atau akun Neon PostgreSQL
- Visual Studio Code
- Postman (untuk pengujian API)

## 8. Instalasi dan Menjalankan Proyek Secara Lokal

### Langkah 1 – Clone Repository

```bash
git clone https://github.com/muhammadrandyano/UCP2PWS_TernakKu_0271.git
```

Masuk ke direktori proyek:

```bash
cd UCP2PWS_TernakKu_0271
```

### Langkah 2 – Install Dependencies

```bash
npm install
```

### Langkah 3 – Konfigurasi Database

Buat database PostgreSQL dengan nama:

```sql
CREATE DATABASE ternakku_ucp2;
```

Jika menggunakan Neon, gunakan connection string PostgreSQL dari dashboard Neon.

### Langkah 4 – Konfigurasi Environment

Buat file `.env` di direktori utama proyek.

Contoh konfigurasi menggunakan PostgreSQL lokal:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=ternakku_ucp2
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret
```

Jika menggunakan Neon, konfigurasi `DATABASE_URL` sesuai connection string yang tersedia di dashboard Neon:

```env
DATABASE_URL=your_neon_connection_string
JWT_SECRET=your_jwt_secret
```

**Catatan:** Jangan mengunggah file `.env` ke repository GitHub karena berisi informasi sensitif.

### Langkah 5 – Menjalankan Server

Jalankan perintah:

```bash
npm run dev
```

Jika server berhasil berjalan, terminal akan menampilkan informasi koneksi database dan server.

### Langkah 6 – Mengakses Aplikasi

Buka browser dan akses:

```text
http://localhost:3000
```

Halaman utama aplikasi dapat diakses melalui login, kemudian pengguna dapat masuk ke Dashboard dan Data Ternak.

### Langkah 7 – Mengecek API

Gunakan browser atau Postman untuk mengakses:

```text
GET http://localhost:3000/api/health
```

Contoh response:

```json
{
  "success": true,
  "message": "TernakKu API is running!",
  "database": "PostgreSQL"
}
```

## 9. Dokumentasi Endpoint API

Base URL lokal:

```text
http://localhost:3000/api/v1
```

### A. Authentication

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |

Contoh request register:

```json
{
  "nama": "Randy",
  "email": "randy@example.com",
  "password": "password123"
}
```

Contoh request login:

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

Contoh request tambah hewan:

```json
{
  "nama": "Sapi Limousin",
  "jenis": "Sapi",
  "umur": 2,
  "harga": 15000000,
  "status": "tersedia"
}
```

Contoh request update hewan:

```json
{
  "nama": "Sapi Limousin Premium",
  "jenis": "Sapi",
  "umur": 3,
  "harga": 18000000,
  "status": "tersedia"
}
```

## 10. Pengujian API Menggunakan Postman

Pengujian dilakukan menggunakan Postman untuk memastikan endpoint API berjalan sesuai dengan fungsinya.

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

Berdasarkan pengujian yang telah dilakukan, seluruh fitur utama API berhasil diuji menggunakan Postman.

Response HTTP yang digunakan antara lain:

- `200 OK` – Permintaan berhasil.
- `201 Created` – Data berhasil dibuat.

## 11. Relasi Database

Sistem menggunakan dua model utama, yaitu User dan Hewan.

Relasi database menggunakan konsep **One-to-Many**, yaitu:

- Satu User dapat memiliki banyak data Hewan.
- Satu Hewan hanya dimiliki oleh satu User.

Relasi diimplementasikan menggunakan Sequelize ORM dengan foreign key `userId`.

## 12. Deployment Aplikasi

Aplikasi TernakKu telah berhasil di-deploy menggunakan Vercel dengan database PostgreSQL yang di-host melalui Neon.

### Link Aplikasi

- **Website TernakKu:**  
  https://ucp-2-pws-ternak-ku-0271-inky.vercel.app/

- **API Health Check:**  
  https://ucp-2-pws-ternak-ku-0271-inky.vercel.app/api/health

- **GitHub Repository:**  
  https://github.com/muhammadrandyano/UCP2PWS_TernakKu_0271

### Teknologi Deployment

| Komponen | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Vercel |
| Database | Neon PostgreSQL |
| Source Code | GitHub |

## 13. Kesimpulan

Proyek **TernakKu** telah berhasil diselesaikan sebagai aplikasi web manajemen peternakan berbasis RESTful API.

Sistem telah mengimplementasikan fitur autentikasi pengguna, pengelolaan profil, Dashboard, serta pengelolaan data hewan ternak menggunakan operasi CRUD.

Aplikasi juga telah menggunakan PostgreSQL sebagai database, Sequelize ORM untuk pengelolaan data, serta JWT untuk autentikasi pengguna.

Berdasarkan pengujian yang telah dilakukan, fitur utama aplikasi berhasil dijalankan, termasuk proses registrasi, login, penambahan data ternak, pembaruan data, dan penghapusan data.

Selain berjalan secara lokal, aplikasi juga telah berhasil di-deploy menggunakan Vercel dan terhubung dengan database Neon PostgreSQL sehingga dapat diakses secara online.

Dengan demikian, pengembangan **TernakKu** telah selesai sesuai dengan tujuan proyek, yaitu membangun sistem manajemen peternakan berbasis web yang dapat membantu pengguna mengelola data hewan ternak secara digital.

---

<p align="center">
  <strong>🐄 TernakKu – Sistem Manajemen Peternakan</strong><br>
  UCP 2 – Pengembangan Web Service (PWS)<br>
  Developed by Muhammad Randyano
</p>
