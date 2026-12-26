# PROJECT_STATUS.md — Audit & Status Terkini Website AMAN

Dokumen ini berisi hasil audit teknis terhadap kondisi aktual codebase website korporat **PT. Anugerah Makmur Andalan (AMAN)** per tanggal **26 Desember 2026**, untuk digunakan sebagai referensi konteks oleh developer maupun AI assistant lain.

---

## 1. Project Overview

* **Nama Paket**: `aman-elevator-website` (`v0.1.0`, `private: true`)
* **Entitas**: PT. Anugerah Makmur Andalan (AMAN) — *Engineered for Better Movement.*
* **Jenis Aplikasi**: Website profil perusahaan (*corporate website*) B2B di bidang sistem transportasi vertikal (elevator, home lift, cargo elevator, eskalator, dan dumbwaiter).
* **Status Saat Ini**: **Frontend-only static web application** (seluruh halaman sudah dibangun dan dapat di-build secara statis, namun belum terhubung ke backend, database, email service, maupun autentikasi).
* **Arah Desain**: *Modern Engineering* dengan palet warna utama `#060D17` (`navy-950`), `#0A192F` (`navy-900`), `#2563EB` (`aman-blue`), latar `.engineering-grid`, dan tipografi teknis.

---

## 2. Framework, Bahasa Pemrograman, dan Teknologi

Berdasarkan `package.json`, `tsconfig.json`, `postcss.config.mjs`, dan `eslint.config.mjs`:

* **Framework**: Next.js `16.4.6` (App Router). Catatan: skrip `build` menggunakan flag `--webpack` (`next build --webpack`).
* **UI Library**: React `19.3.0` & React DOM `19.3.0`.
* **Bahasa Pemrograman**: TypeScript `^5` (`strict: true`, target `ES2017`, path alias `@/*` mengarah ke `./src/*`).
* **Styling**: Tailwind CSS `4.3.3` melalui `@tailwindcss/postcss` (`^4.3.5`) dan `@tailwindcss/turbopack` (`4.3.3`), dikonfigurasi dengan `@import "tailwindcss";` dan `@theme` di `src/app/globals.css`.
* **Linter**: ESLint `^9` dengan `eslint-config-next` `16.4.6` (`core-web-vitals` & `typescript`).

---

## 3. Dependency Utama dan Fungsinya

### `dependencies` (Runtime)
| Package | Versi | Fungsi di Project |
| :--- | :--- | :--- |
| `next` | `16.4.6` | Framework utama (App Router, routing, metadata, static generation). |
| `react` / `react-dom` | `19.3.0` | Library rendering komponen UI dan manajemen state client (`useState`). |
| `lucide-react` | `^1.72.0` | Kumpulan ikon vektor SVG yang digunakan di seluruh halaman dan layout. |
| `clsx` | `^2.1.1` | Penggabungan nama class CSS kondisional (dipakai di `src/lib/utils.ts`). |
| `tailwind-merge` | `^3.7.0` | Penggabungan class Tailwind tanpa konflik (dipakai di `src/lib/utils.ts`). |

### `devDependencies` (Pengembangan & Build)
| Package | Versi | Fungsi |
| :--- | :--- | :--- |
| `typescript` | `^5` | Type checking statis. |
| `@types/node`, `@types/react`, `@types/react-dom` | `^20`, `^19`, `^19` | Definisi tipe TypeScript untuk Node.js dan React 19. |
| `tailwindcss`, `@tailwindcss/postcss`, `@tailwindcss/turbopack` | `4.3.3` / `^4.3.5` | Compiler dan plugin Tailwind CSS v4. |
| `eslint`, `eslint-config-next` | `^9`, `16.4.6` | Pemeriksaan kualitas dan aturan kode Next.js/TypeScript. |

---

## 4. Struktur Folder

```text
aman-elevator-website/
├── public/                     # Aset statis publik (saat ini hanya berisi SVG bawaan Next.js)
├── src/
│   ├── app/                    # Next.js App Router (halaman, layout, global CSS, favicon)
│   │   ├── about/page.tsx      # Halaman Tentang Kami (/about)
│   │   ├── contact/page.tsx    # Halaman Kontak & Form Konsultasi (/contact)
│   │   ├── projects/page.tsx   # Halaman Portofolio Proyek (/projects)
│   │   ├── solutions/
│   │   │   ├── page.tsx        # Halaman Katalog Solusi (/solutions)
│   │   │   └── passenger-elevator/page.tsx # Halaman Detail Passenger Elevator
│   │   ├── favicon.ico
│   │   ├── globals.css         # Konfigurasi Tailwind v4 @theme & utilitas .engineering-grid
│   │   ├── layout.tsx          # RootLayout (lang="id", Navbar, main, Footer, metadata global)
│   │   └── page.tsx            # Halaman Beranda (/)
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.tsx      # Navigasi fixed header + menu mobile
│   │       └── Footer.tsx      # Footer 5 kolom + copyright dinamis
│   ├── data/                   # Data statis terstruktur (TypeScript)
│   │   ├── faq.ts              # Data FAQ umum (5 item)
│   │   ├── projects.ts         # Data portofolio proyek (6 item)
│   │   ├── solutions.ts        # Data solusi produk (5 item)
│   │   └── timeline.ts         # Data linimasa perusahaan (4 milestone)
│   ├── lib/
│   │   └── utils.ts            # Helper function cn() (clsx + tailwind-merge)
│   └── types/
│       └── index.ts            # Definisi interface TypeScript
├── AGENTS.md                   # Aturan Next.js untuk AI agent
├── eslint.config.mjs           # Konfigurasi ESLint flat config
├── next.config.ts              # Konfigurasi Next.js (masih kosong / default)
├── package.json                # Daftar dependency dan skrip npm
├── postcss.config.mjs          # Konfigurasi PostCSS untuk Tailwind v4
└── tsconfig.json               # Konfigurasi TypeScript
```

---

## 5. Daftar Seluruh Halaman dan Routing

Seluruh rute berikut terverifikasi ada di `src/app/` dan di-prerender secara statis oleh Next.js:

| Route | File | Tipe Komponen | Keterangan |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Client Component (`"use client"`) | Beranda: Hero, metrik, logo klien, showcase solusi, sektor, lifecycle services, karya pilihan, testimoni, keunggulan teknis, profil singkat & ISO 9001, FAQ (3 item), CTA. |
| `/about` | `src/app/about/page.tsx` | Server Component | Profil perusahaan, filosofi arsitektural, 4 keahlian teknis, linimasa sejarah (`timelineData`), CTA. |
| `/solutions` | `src/app/solutions/page.tsx` | Server Component | Daftar 5 lini produk dari `solutionsData` dengan layout zig-zag dan anchor `#slug`. |
| `/solutions/passenger-elevator` | `src/app/solutions/passenger-elevator/page.tsx` | Server Component | Breadcrumb, hero spesifikasi, 3 pilar utama, tabel spesifikasi teknis (8 parameter), 6 kartu *Precision in Every Detail*, CTA. |
| `/projects` | `src/app/projects/page.tsx` | Client Component (`"use client"`) | Portofolio 6 proyek dari `projectsData` dengan filter tab interaktif (`All`, `Residential`, `Commercial`, `Industrial`). |
| `/contact` | `src/app/contact/page.tsx` | Client Component (`"use client"`) | Informasi kontak, formulir konsultasi/inquiry, mockup peta lokasi, dan 5 FAQ (`generalFaqs`). |

---

## 6. Komponen UI yang Tersedia

Saat ini hanya terdapat 2 komponen reusable di `src/components/`:

1. **`Navbar`** (`src/components/layout/Navbar.tsx` — Client Component)
   * Fixed top header (`h-20`, `backdrop-blur-md`, `bg-navy-950/85`).
   * Brand logo teks `AMAN` + subjudul `Anugerah Makmur Andalan`.
   * Navigasi desktop (`Solutions`, `Projects`, `About`) dengan deteksi active state via `usePathname()`.
   * Tombol CTA `Let's Talk` mengarah ke `/contact`.
   * Toggle menu mobile (`isOpen`) dengan dropdown navigasi.
2. **`Footer`** (`src/components/layout/Footer.tsx` — Server Component)
   * Grid 5 kolom: Brand Info & sertifikasi ISO 9001, Kolom Produk (tautan ke `/solutions/passenger-elevator` dan `/solutions#...`), Kolom Layanan (teks statis), Kolom Perusahaan (`/about`, `/projects`, `/contact`).
   * Bottom bar dengan tahun copyright dinamis (`new Date().getFullYear()`).

---

## 7. Fitur Frontend yang Sudah Selesai

* **Layout & Navigasi Global**: `RootLayout` (`lang="id"`), `Navbar` dengan active link & mobile drawer, serta `Footer` konsisten di semua halaman.
* **Halaman Informasi Perusahaan**: Beranda (`/`), Tentang Kami (`/about`), dan Katalog Solusi (`/solutions`) tampil lengkap dengan data statis.
* **Halaman Spesifikasi Produk Utama**: `/solutions/passenger-elevator` lengkap dengan tabel spesifikasi teknis dan fitur keselamatan/performa.
* **Filter Kategori Proyek**: Tab filter di `/projects` menyaring `projectsData` secara real-time di sisi client (`all`, `residential`, `commercial`, `industrial`).
* **Accordion FAQ Interaktif**: FAQ di `/` (menampilkan 3 item pertama) dan `/contact` (menampilkan semua 5 item) dapat dibuka-tutup via state React.
* **Controlled Form & Aksesibilitas Input di `/contact`**: Input formulir (`fullName`, `company`, `email`, `phone`, `projectType`, `message`) sudah terhubung ke React state (`formData`) dan memiliki pasangan `htmlFor` + `id` pada seluruh label dan input, serta tombol reset form setelah submit lokal.

---

## 8. Fitur yang Belum Selesai atau Belum Diimplementasikan

### Status Parsial (Tampilan Ada, Fungsionalitas Belum Lengkap)
* **Formulir Kontak (`/contact`)**: Baru menyimpan state lokal (`setFormSubmitted(true)`). Belum mengirim data ke API, belum ada state loading/error dari server, dan belum ada proteksi spam.
* **Detail Solusi Produk Lainnya (`/solutions`)**: Di `src/data/solutions.ts`, produk `home-lift`, `cargo-elevator`, `escalator`, dan `dumbwaiter` masih mengarah ke `specsUrl: "/solutions/passenger-elevator"` sebagai fallback karena halaman detail masing-masing belum dibuat.
* **Kartu Solusi di Beranda (`/`)**: Hanya kartu *Passenger Elevators* yang memiliki tautan ke halaman detail; 4 kartu solusi lainnya tidak memiliki `<Link>`.
* **Tombol "Muat Proyek Lainnya" (`/projects`)**: Elemen `<button>` sudah ada secara visual, tetapi belum memiliki event handler `onClick` maupun paginasi.
* **Kartu Proyek & "Lihat Detail" (`/projects`)**: Teks *"Lihat Detail"* pada kartu hanya berupa `<span>` statis; belum ada halaman detail proyek (`/projects/[id]`).
* **Peta Lokasi (`/contact`)**: Bagian peta masih berupa mockup visual CSS (`Map Section Mockup`), belum menggunakan Google Maps / Leaflet embed.
* **Tautan Footer**: Daftar pada kolom *Layanan* masih berupa `<span>` (bukan link), dan tautan *Kebijakan Privasi* masih diarahkan ke `/contact` (belum ada halaman `/privacy`).

### Belum Diimplementasikan Sama Sekali
* **Aset Foto / Gambar Produk & Proyek**: Data di `solutions.ts` dan `projects.ts` mencantumkan path `/images/*.jpg`, tetapi folder `public/images/` tidak ada. Seluruh visual produk/proyek saat ini dirender sebagai kotak CSS `.engineering-grid` dan teks.
* **Backend, API, Database, Autentikasi Owner, Admin Dashboard, Notifikasi Email, dan Visitor Analytics**.
* **CMS (Content Management System)** untuk mengelola proyek/artikel secara dinamis (belum ada, dan perlu dievaluasi apakah dibutuhkan untuk rilis awal).

---

## 9. Kondisi Responsive Design

* **Sudah Mendukung Mobile, Tablet, dan Desktop**: Menggunakan utility breakpoint Tailwind (`sm:`, `md:`, `lg:`).
* **Navbar**: Navigasi desktop disembunyikan pada layar kecil (`hidden md:flex`) dan digantikan tombol hamburger menu + dropdown mobile (`md:hidden`).
* **Grid & Layout**: Seluruh section menggunakan grid adaptif (`grid-cols-1`, `sm:grid-cols-2`, `md:grid-cols-3/4/5/12`, `lg:grid-cols-12`).
* **Overflow Handling**: Filter tab di `/projects` dan tabel spesifikasi di `/solutions/passenger-elevator` sudah dilengkapi `overflow-x-auto` agar tidak merusak lebar layar mobile.
* **Catatan Verifikasi**: Evaluasi responsif dilakukan berdasarkan inspeksi class CSS pada source code; pengujian visual langsung di berbagai viewport browser belum tercatat sebagai automated test.

---

## 10. Kondisi Backend, API, Database, dan Authentication

* **API Routes / Route Handlers**: **Tidak ada** (`src/app/api/` belum dibuat).
* **Database**: **Belum ada** (tidak ada SDK database atau ORM seperti `@supabase/supabase-js`, `prisma`, atau `drizzle-orm` di `package.json`).
* **Authentication & Authorization**: **Belum ada** (tidak ada mekanisme login, session, maupun `middleware.ts`).
* **Email / Notifikasi**: **Belum ada** (tidak ada integrasi SMTP atau layanan email seperti Resend/Nodemailer).
* **Visitor Analytics**: **Belum ada**.

---

## 11. Konfigurasi Environment

* Saat ini **tidak ada** file `.env`, `.env.local`, atau `.env.example` di root project.
* Tidak ada pemanggilan `process.env` di seluruh source code `src/`.
* File `.gitignore` sudah memiliki aturan `.env*` sehingga file environment lokal di masa depan tidak akan ikut ter-commit ke Git.
* **Belum diketahui**: Kredensial layanan eksternal (misalnya URL/key database, API key email, akun admin) belum dikonfigurasi dan belum tersedia di codebase.

---

## 12. Cara Menjalankan Project Secara Lokal

Berdasarkan `package.json`:

1. **Install dependencies** (jika belum terpasang):
   ```bash
   npm install
   ```
2. **Menjalankan server development**:
   ```bash
   npm run dev
   ```
   Akses di browser melalui `http://localhost:3000`.
3. **Menjalankan linter (ESLint)**:
   ```bash
   npm run lint
   ```
4. **Membuat production build**:
   ```bash
   npm run build
   ```
5. **Menjalankan hasil production build**:
   ```bash
   npm run start
   ```

---

## 13. Potensi Masalah Teknis, Bug, dan Technical Debt

1. **Inkonsistensi Data Perusahaan / Konten Statis**:
   * Tahun sejarah perusahaan di `src/app/page.tsx` (`2009`, `2015`, `2023`) berbeda dengan `src/data/timeline.ts` di `/about` (`2005`, `2012`, `2018`, `Sekarang`).
   * Data "Karya Pilihan" di `src/app/page.tsx` di-hardcode berbeda dari `src/data/projects.ts` (mis. `Grand Plaza Financial Center` dan `Verde Luxury Residences` tidak ada di `projects.ts`).
   * Tautan WhatsApp di `src/app/page.tsx` (`https://wa.me/6281234567890`) serta nomor telepon/alamat kantor di `/contact` perlu diverifikasi apakah sudah data resmi perusahaan atau masih placeholder.
2. **Fallback Link & Tombol Non-Fungsional**:
   * 4 dari 5 solusi di `solutionsData` mengarah ke `/solutions/passenger-elevator`.
   * Tombol *"Muat Proyek Lainnya"* di `/projects` belum memiliki aksi.
   * Link *Kebijakan Privasi* di footer mengarah ke `/contact`.
3. **Missing Local Font Loading (`Geist`)**:
   * `src/app/globals.css` mendefinisikan `--font-sans: var(--font-geist-sans), ...` dan `--font-mono: var(--font-geist-mono), ...`, tetapi `src/app/layout.tsx` belum memuat `Geist` / `Geist_Mono` dari `next/font/google`, sehingga font jatuh ke fallback sistem (`system-ui` / `monospace`).
4. **Metadata Halaman Client**:
   * Karena `src/app/page.tsx`, `src/app/projects/page.tsx`, dan `src/app/contact/page.tsx` menggunakan `"use client"`, halaman-halaman tersebut tidak dapat mengekspor `metadata` per halaman secara langsung dan hanya memakai metadata default dari `src/app/layout.tsx`.
5. **Unused Helper & Types**:
   * `cn()` di `src/lib/utils.ts` serta interface `LifecycleService`, `TechnicalAdvantage`, dan `TechnicalSpecification` di `src/types/index.ts` belum digunakan di komponen/halaman.
6. **File Modifikasi Belum Di-commit**:
   * `git status -s` menunjukkan 5 file termodifikasi di working tree (`src/app/contact/page.tsx`, `src/app/page.tsx`, `src/app/projects/page.tsx`, `src/app/solutions/passenger-elevator/page.tsx`, `src/components/layout/Navbar.tsx`).

---

## 14. Status Kesiapan Project untuk Backend Development

**Status: SIAP (Ready for Backend Integration)**

Alasan teknis:
* Struktur proyek Next.js 16 App Router sudah bersih, terorganisir, dan mendukung langsung penambahan Route Handlers (`src/app/api/...`) serta Middleware (`src/middleware.ts`).
* Tipe TypeScript sudah ketat (`strict: true`) dan bebas error kompilasi.
* Formulir kontak (`/contact`) sudah menggunakan controlled React state (`formData`) dengan field yang jelas, sehingga tinggal dihubungkan ke endpoint `POST` beserta validasi dan state loading/error.
* `.gitignore` sudah mengamankan file `.env*` sebelum kredensial ditambahkan.

---

## 15. Rekomendasi Urutan Pekerjaan Selanjutnya

1. **Sinkronisasi Konten & Finalisasi Data Bisnis**:
   * Pastikan nomor WhatsApp, telepon, alamat kantor, email tujuan inquiry, linimasa sejarah, serta daftar proyek unggulan sudah konsisten dan sesuai data resmi PT. Anugerah Makmur Andalan.
   * Commit perubahan frontend yang saat ini masih berada di working tree agar baseline Git bersih.
2. **Setup Database & Environment (`.env.local`)**:
   * Siapkan database PostgreSQL terkelola (misalnya Supabase) dan definisikan tabel `inquiries` serta `page_views`, lalu simpan kredensial hanya di `.env.local` (dan sediakan `.env.example` tanpa nilai secret).
3. **Implementasi Backend Contact / Inquiry Form (`POST /api/inquiries`)**:
   * Tambahkan validasi input server-side (misalnya Zod), proteksi spam (honeypot / rate limiting), penyimpanan ke database, dan notifikasi email ke tim sales/owner.
   * Sambungkan form `/contact` dengan state `isSubmitting`, error handling, dan pesan sukses dari respons server.
4. **Implementasi Owner Authentication & Proteksi Rute `/admin`**:
   * Buat halaman login privat (`/admin/login`) tanpa pendaftaran publik, lalu kunci rute `/admin/*` di sisi server (Middleware / Server Component session check).
5. **Pembangunan Owner Dashboard (`/admin/dashboard`)**:
   * Tampilkan daftar inquiry masuk, detail proyek calon klien, dan fitur ubah status lead (`unread`, `contacted`, `archived`).
6. **Implementasi Visitor Analytics Ringkas**:
   * Tambahkan pencatatan page view ringan ke database (`POST /api/analytics`) dan tampilkan ringkasan statistik di `/admin/dashboard` (total kunjungan, halaman terpopuler, perangkat, dan referrer).
7. **Penyempurnaan Sekunder (Opsional / Pasca-Rilis Awal)**:
   * Tambahkan foto produk/proyek asli ke `public/images/` menggunakan `next/image`, lengkapi halaman detail untuk solusi selain Passenger Elevator, buat halaman `/privacy`, dan fungsikan tombol *Muat Proyek Lainnya* atau detail proyek jika diperlukan.
