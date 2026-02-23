
# 🚀 Belajar Bun Dasar

Selamat datang di repositori `belajar-bun-dasar`! Dokumen ini adalah ringkasan dari semua materi yang telah kita pelajari tentang [Bun](https://bun.sh/), sebuah runtime JavaScript modern yang super cepat.

## 📜 Daftar Isi

- [👋 Pengenalan Bun](#-pengenalan-bun)
- [⚙️ Memulai Proyek](#️-memulai-proyek)
- [🔩 Fitur Inti Bun](#-fitur-inti-bun)
- [📦 Manajemen Paket](#-manajemen-paket)
- [🔬 Testing dengan Bun](#-testing-dengan-bun)
- [🛠️ Tooling & Konfigurasi](#️-tooling--konfigurasi)
- [🔌 Kompatibilitas & API](#-kompatibilitas--api)
- [🌍 Ekosistem NodeJS](#-ekosistem-nodejs)
- [🏗️ Membangun Proyek](#️-membangun-proyek)

---

## 👋 Pengenalan Bun

Bun adalah toolkit JavaScript all-in-one: sebuah runtime, bundler, test runner, dan package manager. Dibuat untuk menggantikan NodeJS dengan fokus utama pada kecepatan dan kemudahan penggunaan.

| Fitur | Keterangan |
| :--- | :--- |
| **Performa** | Diklaim jauh lebih cepat dari NodeJS karena menggunakan JavaScriptCore, bukan V8. |
| **All-in-One** | Menyediakan runtime, test runner, dan package manager dalam satu tool. |
| **TypeScript & JSX** | Mendukung TypeScript dan JSX/TSX secara *out-of-the-box* tanpa konfigurasi tambahan. |
| **Open Source** | Teknologi yang gratis dan dikembangkan secara terbuka. |

---

## ⚙️ Memulai Proyek

Memulai proyek dengan Bun sangatlah mudah.

| Perintah | Deskripsi | Contoh File |
| :--- | :--- | :--- |
| `bun init` | Menginisialisasi proyek baru dan membuat file-file dasar seperti `package.json` dan `tsconfig.json`. | `package.json`, `tsconfig.json` |
| `bun run <file>` | Menjalankan file JavaScript atau TypeScript. | `index.ts`, `hello.ts` |
| `bun --watch run <file>` | Menjalankan file dalam *watch mode*, otomatis me-restart saat ada perubahan. | `index.ts` |

---

## 🔩 Fitur Inti Bun

Bun datang dengan berbagai fitur bawaan yang mempermudah pengembangan.

### 📝 Environment Variables

Bun secara otomatis membaca file `.env` tanpa perlu library tambahan.

| File | Keterangan | Contoh File |
| :--- | :--- | :--- |
| `.env` | Variabel lingkungan default. | `.env` |
| `.env.production` | Variabel yang akan digunakan jika `NODE_ENV=production`. | `.env.production` |
| `process.env` | Cara mengakses variabel lingkungan di dalam kode. | `env.ts` |

### ⚛️ TypeScript & JSX

Dukungan untuk TypeScript (`.ts`) dan JSX (`.tsx`) sudah tersedia dari awal.

| Topik | Keterangan | Contoh File |
| :--- | :--- | :--- |
| **TypeScript** | Bun menggunakan `tsconfig.json` untuk konfigurasi TypeScript. | `index.ts`, `tsconfig.json` |
| **JSX/TSX** | Untuk me-render JSX (seperti pada React), kita hanya perlu menambahkan `react` sebagai dependency. | `index.tsx` |

---

## 📦 Manajemen Paket

Bun memiliki package manager bawaan yang kompatibel dengan NPM.

| Perintah | Deskripsi |
| :--- | :--- |
| `bun install` | Menginstall semua dependensi dari `package.json`. Membuat file `bun.lockb`. |
| `bun add <nama-paket>` | Menambahkan dependensi baru. |
| `bun remove <nama-paket>` | Menghapus dependensi. |
| `bun update` | Mengupdate semua dependensi ke versi terbaru yang diizinkan. |

### 🏢 Workspace

Bun mendukung monorepo melalui fitur *Workspaces*. Ini memungkinkan kita mengelola beberapa proyek/paket dalam satu repositori.

| Konsep | Keterangan | Contoh |
| :--- | :--- | :--- |
| **Deklarasi** | Mendefinisikan folder `packages` di dalam `package.json`. | `package.json` -> `"workspaces": ["packages/*"]` |
| **Struktur** | Setiap sub-proyek ditempatkan di dalam folder `packages`. | `packages/user`, `packages/contact` |
| **Instalasi** | `bun install` akan membuat symlink dari `node_modules` ke sub-paket. | `user.test.ts` (mengimpor dari `user`) |

---

## 🔬 Testing dengan Bun

Bun memiliki test runner yang sangat cepat dan kompatibel dengan Jest.

| Perintah | Deskripsi | Contoh File |
| :--- | :--- | :--- |
| `bun test` | Menjalankan semua file tes (yang berakhiran `.test.ts`). | `hello.test.ts`, `fetch.test.ts` |
| `bun test --watch` | Menjalankan tes dalam *watch mode*. | - |
| **Struktur Tes** | Menggunakan `describe`, `it`, dan `expect` yang sama seperti Jest. | `hello.test.ts` |

---

## 🛠️ Tooling & Konfigurasi

Bun menyediakan berbagai alat bantu untuk meningkatkan produktivitas.

| Tool | Deskripsi | Contoh |
| :--- | :--- | :--- |
| **bunx** | Package runner, alternatif untuk `npx`. Berguna untuk menjalankan perintah dari sebuah paket. | `bunx tsc --version` |
| **bunfig.toml** | File konfigurasi khusus untuk Bun. Bisa digunakan untuk mengatur `logLevel`, direktori tes, dll. | `bunfig.toml` |

---

## 🔌 Kompatibilitas & API

Bun dirancang agar kompatibel dengan ekosistem NodeJS dan juga menyediakan API modern.

### ✅ Kompatibilitas NodeJS

Bun berusaha untuk kompatibel dengan API bawaan NodeJS.

| Modul | Status | Contoh |
| :--- | :--- | :--- |
| `node:os` | Didukung | `os.test.ts` |
| `node:fs` | Sebagian didukung | - |
| `node:path` | Didukung | - |

### 🌐 Web API

Bun mengimplementasikan Web API standar seperti `fetch` dan `Response` secara global.

| API | Keterangan | Contoh File |
| :--- | :--- | :--- |
| `fetch` | Mengirim request HTTP, sama seperti di browser. | `fetch.test.ts` |
| `Response` | Membuat response HTTP. | `server.ts` |
| `URL` | Mem-parsing URL. | `server.ts` |

### 📚 Bun Standard Library

Bun juga memiliki library standar sendiri untuk tugas-tugas umum.

| Modul | Deskripsi | Contoh File |
| :--- | :--- | :--- |
| `Bun.serve()` | Membuat server HTTP yang sangat cepat. | `server.ts` |
| `Bun.file()` | Membaca file dari sistem. | `file.ts` |
| `Bun.write()` | Menulis data ke file. | `file.ts` |
| `Bun.password` | Library untuk hashing password (misalnya, `bcrypt`). | `hashing.ts` |
| `Bun.semver` | Utilitas untuk bekerja dengan semantic versioning. | `semver.ts` |

---

## 🌍 Ekosistem NodeJS

Berkat kompatibilitasnya, banyak library populer dari NodeJS yang bisa berjalan di Bun.

| Library | Kegunaan | Contoh File |
| :--- | :--- | :--- |
| **Winston** | Library logging yang populer. | `winston.ts` |
| **ExpressJS** | Framework web server yang paling banyak digunakan di NodeJS. | `express.ts` |
| **Zod** | Validasi skema dan tipe data. | `zod.ts` (tidak ada file, tapi ada di slide) |
| **Prisma** | ORM modern untuk berinteraksi dengan database. | `prisma.ts` (tidak ada file, tapi ada di slide) |

---

## 🏗️ Membangun Proyek

Bun dapat digunakan untuk mem-build dan mem-package aplikasi menjadi satu file.

| Perintah | Deskripsi |
| :--- | :--- |
| `bun build <input> --outdir <output>` | Mengompilasi dan mem-bundle proyek menjadi satu file JavaScript. |
| `bun build <input> --compile --outfile <output>` | Mengompilasi proyek menjadi sebuah file *executable* yang mandiri. |

---
Dibuat dengan ❤️ oleh Gemini.
