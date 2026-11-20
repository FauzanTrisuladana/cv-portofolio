# Product Requirements Document (PRD): CV & Portofolio Personal

Dokumen ini merangkum analisis desain dan spesifikasi kebutuhan untuk membangun website CV / Portofolio personal dengan gaya visual, struktur layout, dan user experience bertema modern editorial minimalist portfolio.

---

## 1. Ringkasan Eksekutif & Tujuan Produk

### 1.1 Tujuan

Membangun website portofolio dan CV personal berbasis web yang modern, cepat, dan berfokus pada konten. Desain mengadopsi estetika **Modern Editorial / Academic Minimalist** yang bersih, elegan, dan sangat mudah dibaca tanpa animasi yang berlebihan.

### 1.2 Pilar Utama Desain

1. **Content-First & Editorial**: Mengutamakan tipografi yang kuat dengan kontras hierarki yang jelas.
2. **Minimalist & Distraction-Free**: Menggunakan palet profesional yang bersih (standar portofolio/CV: netral, slate, atau zinc), flat style (tanpa shadow tebal), dan garis pemisah (_subtle border_).
3. **High Accessibility & Readability**: Navigasi intuitif, kontras warna yang nyaman untuk mata, serta dukungan penuh untuk **Light Mode** dan **Dark Mode**.
4. **Snappy & Lightweight**: Memanfaatkan kapabilitas SSR/SSG dari TanStack Start agar waktu muat instan (_instant load_).

---

## 2. Bedah Desain & Karakteristik Visual Desain Acuan

Berdasarkan hasil analisis terhadap DOM, CSS, dan layout desain acuan, berikut adalah karakteristik inti desainnya:

### 2.1 Tipografi (Dual-Font System)

Website ini mengombinasikan dua jenis font secara kontras namun harmonis:

- **Serif (`Lora`)**: Digunakan untuk body copy, paragraf biografi, dan teks narasi. Memberikan kesan seperti membaca artikel editorial atau jurnal akademis.
- **Sans-Serif (`Inter`)**: Digunakan untuk elemen struktural:
  - Nama profil / judul utama (`h1`)
  - Sub-label kategori (UPPERCASE tracking luas)
  - Badge teknologi
  - Label tombol dan link navigasi
  - Tanggal dan periode waktu

### 2.2 Skema Warna & Tema (Standar Portofolio & CV Profesional)

Skema warna dirancang fleksibel mengikuti konvensi portofolio modern dan CV formal, memprioritaskan keterbacaan maksimal (_high contrast & readability_) bagi perekrut/recruiter:

- **Palet Utama (Professional Neutrals / Slate / Zinc)**:
  - Menggunakan palet netral yang bersih (seperti keluarga warna _Zinc_, _Slate_, atau _Neutral_ pada Tailwind) agar perhatian pembaca berfokus penuh pada riwayat, pencapaian, dan karya.
  - **Latar Belakang (Background)**:
    - _Light Mode_: Putih bersih atau _soft off-white_ (`#ffffff` / `slate-50`) untuk kesan rapi layaknya kertas CV fisik.
    - _Dark Mode_: Abu-abu gelap elegan (`zinc-950` / `slate-950` / `#09090b`) yang nyaman di mata tanpa silau.
  - **Teks & Konten (Typography Colors)**:
    - _Primary Text_: Kontras tinggi (`zinc-900` / `slate-900` pada light, `zinc-100` / `slate-100` pada dark) untuk judul dan teks utama.
    - _Secondary / Muted Text_: Abu-abu netral (`zinc-500` / `slate-500`) untuk metadata, tahun, status, dan label pendukung.
  - **Border & Garis Pemisah**: Garis tipis dan halus (`border-border` / `border-zinc-200 dark:border-zinc-800`) untuk memisahkan section secara teratur.

- **Aksen Warna Fungsional (Opsional / Subtle Accent)**:
  - Dapat ditambahkan satu warna aksen fungsional yang tidak mencolok (misalnya _classic blue / indigo_, _emerald_, atau _neutral-accent_) untuk:
    - Indikator status (misal: titik hijau badge _Available for Work / Open to Opportunities_)
    - Tautan interaktif / hover link
    - Tombol aksi utama (_Call to Action / Live Demo_)

- **Kesesuaian Format CV & Mode Cetak (Print / PDF Ready)**:
  - Mengatur aturan `@media print` agar saat halaman di-print atau di-export ke PDF:
    - Latar belakang otomatis putih bersih murni (`#ffffff`).
    - Teks otomatis hitam pekat (`#000000`) untuk menghemat tinta dan memastikan kejelasan hasil cetak.
    - Elemen dekoratif atau animasi non-esensial disembunyikan.

### 2.3 Layout & Grid Spacing

- **Centered Single-Column**: Kontainer utama berada di tengah layar dengan batas lebar `max-w-3xl` (`~768px`) dan padding horizontal `px-6`.
- **Section Separator**: Pemisah antar-bagian berupa border tipis di bagian bawah (`border-b border-border pb-6` atau `pb-8 mb-12`).
- **Section Tag / Micro-Label**: Setiap bagian diawali dengan label kategori berukuran sangat kecil dengan huruf kapital penuh:
  - Class: `text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold mb-2`
  - Contoh: `PROFIL`, `TENTANG`, `PENDIDIKAN`, `SOSIAL`, `PENGALAMAN-PENGALAMAN`, `GALERI`.

---

## 3. Spesifikasi Halaman & Fitur

### 3.1 Halaman Beranda (`/`)

#### A. Header (Hero Profil)

- **Tag Kategori**: `PROFIL`
- **Nama Lengkap**: `h1` dengan tipografi besar dan tebal (`text-4xl md:text-5xl font-bold font-sans tracking-tight`).
- **Sub-headline / Headline Profesi**: Ringkasan status akademis/profesional saat ini (contoh: _Mahasiswa Rekayasa Perangkat Lunak / Software Engineer_).
- **Divider**: Garis batas bawah (`border-b border-border`).

#### B. Quick Info Sections (Daftar Profil Ringkas)

1. **Tentang**: Paragraf bio singkat mengenai fokus keahlian, minat, dan spesialisasi teknis.
2. **Pendidikan**: Riwayat institusi pendidikan formal saat ini atau terakhir.
3. **Sosial**: Daftar tautan media sosial (GitHub, LinkedIn, Instagram, Email).
   - Efek interaksi: Teks dengan border bawah transparan yang berubah menjadi solid saat hover (`border-b border-transparent hover:border-foreground transition-colors`).

#### C. Section Pengalaman (Experience & Projects Showcase)

- **Label**: `PENGALAMAN-PENGALAMAN`
- **Koleksi Kartu Pengalaman**:
  - Setiap pengalaman dibungkus dalam kartu yang dapat diklik (`<a href="/pengalaman/[slug]">`).
  - **Card Style**: Sudut membulat (`rounded-xl`), ring tipis (`ring-1 ring-foreground/10`), tanpa bayangan timbul (`shadow-none`), dengan transisi warna latar halus saat hover (`hover:bg-neutral-50 dark:hover:bg-neutral-900`).
  - **Isi Kartu**:
    - **Header Kartu**: Judul proyek/organisasi (kiri) dan periode waktu (kanan, misalnya `2024 - 2026`).
    - **Peran / Jabatan**: Deskripsi posisi (misalnya _Koordinator IT & Full Stack Developer_).
    - **Tech Stack Badges**: Pill-badge kecil (`rounded-4xl px-2 py-0.5 text-xs`) untuk teknologi utama, ditambah badge ringkas penanda kelebihan item (misal: `+2 more`).

#### D. Footer

- Teks copyright minimalis di bagian bawah halaman (`© 2026 [Nama Pemilik].`).

---

### 3.2 Halaman Detail Pengalaman (`/pengalaman/$slug`)

Halaman khusus untuk menjelaskan studi kasus atau proyek secara mendalam:

#### A. Navigasi Kembali

- Tautan "← Kembali ke Beranda" di bagian atas halaman dengan icon panah.

#### B. Header Detail

- Judul Proyek / Pengalaman.
- Jabatan / Peran spesifik.
- Periode waktu pelaksanaan.

#### C. Rincian Pekerjaan / Tanggung Jawab

- Daftar poin-poin (bullet list) kegiatan, tanggung jawab, dan dampak/hasil yang dicapai (misalnya migrasi sistem, perancangan arsitektur, kepemimpinan tim).

#### D. Daftar Teknologi Lengkap

- Menampilkan seluruh badge teknologi yang digunakan pada proyek tersebut (Next.js, Go, Docker, PostgreSQL, Tailwind, dll.).

#### E. Aksi / Action Buttons

- Tombol aksi berbentuk pill (`rounded-full px-6 h-8`):
  - **Live Demo** (varian primary): Menuju tautan aplikasi hidup.
  - **Repository** (varian outline): Menuju tautan GitHub repository dengan icon GitHub.

#### F. Galeri Tangkapan Layar (Showcase)

- **Label**: `GALERI`
- Grid gambar tangkapan layar antarmuka aplikasi.
- Setiap gambar dibungkus dengan kartu ber-border halus (`rounded-lg border border-border overflow-hidden`) dan dilengkapi keterangan (`figcaption`).

---

## 4. Kebutuhan Komponen UI (UI Component Primitives)

Sesuai dengan basis **Shadcn UI** yang sudah terpasang di proyek, komponen berikut dibutuhkan:

1. **Card (`<Card />`, `<CardHeader />`, `<CardContent />`)**:
   - Desain datar (_flat_), border halus, hover interaktif.
2. **Badge (`<Badge />`)**:
   - Desain pill (_extra rounded_ / `rounded-4xl`).
   - Varian:
     - `secondary`: Background abu-abu muda (`bg-neutral-100 dark:bg-neutral-800`), teks abu gelap (`text-neutral-600 dark:text-neutral-300`).
     - `outline`: Border tipis dengan teks muted (digunakan untuk label `+N more`).
3. **Button (`<Button />`)**:
   - Desain pill memanjang (`rounded-full px-6 h-8 text-sm`).
   - Varian: `primary` dan `outline`.
4. **Icons**:
   - Menggunakan pustaka `lucide-react` (sudah terinstal): `ArrowLeft`, `ExternalLink`, `Github`, `Linkedin`, `Instagram`, `Globe`.
5. **Theme Toggle (Opsional tapi Direkomendasikan)**:
   - Tombol pengalih tema (Light / Dark / System mode).

---

## 5. Kebutuhan Teknis & Implementasi di Workspace

Repository saat ini menggunakan stack **TanStack Start**:

- Framework: TanStack Start (`@tanstack/react-start` v1.169.7)
- Routing: TanStack Router (`@tanstack/react-router` v1.170.46)
- Runtime & Server: Vite 8 + Nitro Server Adapter
- Styling: Tailwind CSS v4 (`@tailwindcss/vite` 4.1.18) + Shadcn UI primitives
- Bahasa: TypeScript & React 19

### 5.1 Kebutuhan Aset & Konfigurasi Font

1. **Instalasi / Import Font**:
   - Font `Inter` untuk Sans-Serif.
   - Font `Lora` untuk Serif.
   - Konfigurasi di `src/styles.css` atau `@fontsource` agar variabel `--font-sans` dan `--font-serif` aktif.
2. **Pengaturan Layout Root (`src/routes/__root.tsx`)**:
   - Tag `<body>` diberi kelas:
     ```css
     min-h-full flex flex-col font-serif bg-background text-foreground selection:bg-neutral-200 dark:selection:bg-neutral-800
     ```

### 5.2 Skema Data Pengalaman (Data Modeling)

Untuk memudahkan penambahan dan perubahan konten tanpa mengubah kode UI terus-menerus, disarankan membuat modul data TypeScript (misalnya `src/data/portfolio.ts`):

```typescript
export interface Experience {
  slug: string
  title: string
  role: string
  period: string
  shortDescription?: string
  responsibilities: string[]
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
  gallery?: {
    title: string
    imageUrl: string
  }[]
}

export interface ProfileData {
  name: string
  title: string
  about: string
  education: string
  socials: {
    name: string
    url: string
  }[]
  experiences: Experience[]
}
```

### 5.3 Struktur Routing TanStack

- `src/routes/__root.tsx`: Layout utama (font import, metadata, container pembungkus).
- `src/routes/index.tsx`: Halaman beranda (Profil, Tentang, Pendidikan, Sosial, Daftar Pengalaman).
- `src/routes/pengalaman/$slug.tsx`: Halaman detail pengalaman berdasarkan parameter slug.

---

## 6. Rencana Kerja (Implementation Roadmap)

| Tahap       | Aktivitas                                                                                | Luaran                                          |
| ----------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **Tahap 1** | Konfigurasi font (Inter & Lora) serta variabel CSS tema portofolio & CV di `styles.css`. | Fondasi tipografi dan tema siap digunakan.      |
| **Tahap 2** | Menyiapkan data profil dan pengalaman di `src/data/portfolio.ts`.                        | Data terpusat dan terstruktur.                  |
| **Tahap 3** | Menyiapkan komponen dasar (`Badge`, `Card`, `Button`, `SectionHeader`).                  | Komponen UI modular sesuai desain.              |
| **Tahap 4** | Membangun halaman utama di `src/routes/index.tsx`.                                       | Tampilan home identik dengan gaya desain acuan. |
| **Tahap 5** | Membangun halaman detail di `src/routes/pengalaman/$slug.tsx`.                           | Halaman rincian proyek lengkap dengan galeri.   |
| **Tahap 6** | Uji responsivitas, mode gelap, dan build production (`pnpm build`).                      | Portofolio selesai dan siap dirilis.            |
