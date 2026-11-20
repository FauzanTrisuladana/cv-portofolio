# Data Diri & Rancangan Data Portofolio

Dokumen ini berisi hasil ekstraksi data dari berkas [CV_Muhammad Fauzan Putra Trisuladana.pdf](file:///home/fratsia/Project/Coding/cv-portofolio/docs/CV_Muhammad%20Fauzan%20Putra%20Trisuladana.pdf) serta pemetaannya ke dalam rancangan struktur data portofolio yang siap digunakan pada kode aplikasi (seperti `src/data/portfolio.ts`).

---

## 1. Data Hasil Ekstraksi CV

### 1.1 Informasi Pribadi

- **Nama Lengkap**: Muhammad Fauzan Putra Trisuladana
- **Tempat / Tanggal Lahir**: Bogor, 23 Desember 2005
- **Jenis Kelamin**: Laki-Laki
- **Agama**: Islam
- **Kewarganegaraan**: Indonesia
- **Domisili**: Nogotirto, Gamping, Sleman, D.I. Yogyakarta

### 1.2 Kontak & Media Sosial

- **Telepon / WhatsApp**: +62 85712216860
- **Email**: fauzantrisuladana@gmail.com
- **Instagram**: [@fratsians](https://instagram.com/fratsians)
- **LinkedIn**: [Muhammad Fauzan Trisuladana](https://linkedin.com/in/fauzantrisuladana)
- **GitHub**: [@fratsia](https://github.com/fratsia)
- **Facebook**: Fauzan Trisuladana

### 1.3 Riwayat Pendidikan Formal

1. **SMAN 2 Yogyakarta** (2021 – 2024)
2. **SMPIT Alam Nurul Islam** (2018 – 2021)
3. **SDIT Alam Nurul Islam** (2012 – 2018)

### 1.4 Riwayat Organisasi & Kepanitiaan

1. **Anggota Kepemudaan**, Pemuda Nogotirto 5 (2022 – Sekarang)
2. **Koordinator Divisi Dokumentasi**, Lomba Keagamaan Islam Smada 2023 (2022 – 2023)
3. **Koordinator Divisi Media**, Silakbar 2022 (2022)
4. **Anggota Komisi E (Ekstrakurikuler)**, MPK SMAN 2 Yogyakarta (2021 – 2023)
5. **Anggota Media Dakwah**, Kharisma, Rohis SMAN 2 Yogyakarta (2021 – 2023)
6. **Anggota Divisi Multimedia**, Lomba Keagamaan Islam Smada 2022 (2021 – 2022)
7. **Anggota Divisi Media**, Silakbar 2021 (2021)
8. **Bassist**, Band Tudeis (2019 – Sekarang)
9. **Anggota Divisi Jurnalistik**, Student Center SMPIT Alam Nurul Islam (2019 – 2021)

### 1.5 Keahlian & Keterampilan (Skills)

- **Programming & Software Development**:
  - Back-end Programming
  - Front-end Programming
  - Project Manager
- **Creative Media & Multimedia**:
  - Desain Grafis
  - Video Editing
  - Videografi
  - Fotografi
  - Live Streaming

### 1.6 Minat & Hobi

- Bermain Game
- Bermain Musik
- Membaca Buku

---

## 2. Rancangan Struktur Data Portofolio (`portfolio.ts`)

Struktur data di bawah ini dirancang berdasarkan spesifikasi PRD agar dapat langsung diimpor ke halaman TanStack Start (`src/routes/index.tsx` dan `src/routes/pengalaman/$slug.tsx`).

### 2.1 Definisi Tipe Data TypeScript

```typescript
export interface SocialLink {
  name: string
  url: string
  label?: string
}

export interface EducationItem {
  institution: string
  period: string
  degree?: string
}

export interface ExperienceItem {
  id: string
  slug: string
  title: string
  role: string
  period: string
  category: 'organisasi' | 'kepanitiaan' | 'proyek' | 'kreatif'
  summary?: string
  responsibilities: string[]
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
  gallery?: {
    title: string
    imageUrl: string
  }[]
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface ProfileData {
  name: string
  headline: string
  about: string
  education: EducationItem[]
  socials: SocialLink[]
  skills: SkillCategory[]
  hobbies: string[]
  experiences: ExperienceItem[]
}
```

### 2.2 Data Mock / Initial Data Siap Pakai

```typescript
export const portfolioData: ProfileData = {
  name: 'Muhammad Fauzan Putra Trisuladana',
  headline: 'Web Developer & Multimedia Specialist',
  about:
    'Saya adalah seorang pengembang web (Front-end & Back-end) dan kreator multimedia berbasis di Sleman, D.I. Yogyakarta. Memiliki latar belakang kuat dalam kepemimpinan media, dokumentasi, siaran langsung, dan produksi visual organisasi.',
  education: [
    {
      institution: 'SMAN 2 Yogyakarta',
      period: '2021 – 2024',
      degree: 'Sekolah Menengah Atas',
    },
    {
      institution: 'SMPIT Alam Nurul Islam',
      period: '2018 – 2021',
      degree: 'Sekolah Menengah Pertama',
    },
    {
      institution: 'SDIT Alam Nurul Islam',
      period: '2012 – 2018',
      degree: 'Sekolah Dasar',
    },
  ],
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/fratsia',
      label: '@fratsia',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/fauzantrisuladana',
      label: 'Muhammad Fauzan Trisuladana',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/fratsians',
      label: '@fratsians',
    },
    {
      name: 'Email',
      url: 'mailto:fauzantrisuladana@gmail.com',
      label: 'fauzantrisuladana@gmail.com',
    },
  ],
  skills: [
    {
      category: 'Software Development',
      skills: [
        'Front-end Programming',
        'Back-end Programming',
        'Web Development',
      ],
    },
    {
      category: 'Multimedia & Production',
      skills: [
        'Desain Grafis',
        'Video Editing',
        'Videografi',
        'Fotografi',
        'Live Streaming',
      ],
    },
  ],
  hobbies: ['Bermain Game', 'Bermain Musik', 'Membaca Buku'],
  experiences: [
    {
      id: 'lki-smada-2023',
      slug: 'koordinator-dokumentasi-lki-2023',
      title: 'Lomba Keagamaan Islam Smada 2023',
      role: 'Koordinator Divisi Dokumentasi',
      period: '2022 – 2023',
      category: 'kepanitiaan',
      summary:
        'Memimpin tim dokumentasi dalam mengabadikan seluruh rangkaian kegiatan Lomba Keagamaan Islam Smada 2023, mencakup liputan foto, video, dan arsip digital.',
      responsibilities: [
        'Mengkoordinasikan jadwal penugasan fotografer dan videografer selama rangkaian acara.',
        'Mengelola arsip media dan kurasi konten hasil dokumentasi untuk publikasi pasca-acara.',
        'Memastikan seluruh momen penting dan peserta lomba terdokumentasi dengan standar kualitas tinggi.',
      ],
      technologies: ['Fotografi', 'Videografi', 'Manajemen Media', 'Editing'],
    },
    {
      id: 'silakbar-2022',
      slug: 'koordinator-media-silakbar-2022',
      title: 'Silakbar 2022',
      role: 'Koordinator Divisi Media',
      period: '2022',
      category: 'kepanitiaan',
      summary:
        'Bertanggung jawab atas seluruh aspek media publikasi, siaran visual, dan grafis promosi Silakbar 2022.',
      responsibilities: [
        'Merancang konsep visual dan materi grafis promosi acara untuk media sosial.',
        'Memimpin koordinasi tim multimedia dalam mempersiapkan materi siaran dan publikasi kegiatan.',
        'Mengawasi distribusi materi visual dan ketercapaian audiens kegiatan.',
      ],
      technologies: ['Desain Grafis', 'Media Publikasi', 'Live Streaming'],
    },
    {
      id: 'mpk-sman2-yogyakarta',
      slug: 'anggota-komisi-e-mpk-sman-2-yogyakarta',
      title: 'Majelis Perwakilan Kelas (MPK) SMAN 2 Yogyakarta',
      role: 'Anggota Komisi E (Ekstrakurikuler)',
      period: '2021 – 2023',
      category: 'organisasi',
      summary:
        'Mengawasi, membina, dan mengevaluasi pelaksanaan program kerja ekstrakurikuler di lingkungan SMAN 2 Yogyakarta.',
      responsibilities: [
        'Melakukan monitoring berkala terhadap agenda dan kegiatan ekstrakurikuler sekolah.',
        'Menyusun laporan evaluasi dan rekomendasi pengembangan kegiatan siswa.',
        'Menjembatani aspirasi siswa anggota ekstrakurikuler dengan pihak sekolah.',
      ],
      technologies: [
        'Pengawasan Organisasi',
        'Komunikasi Publik',
        'Manajemen Program',
      ],
    },
    {
      id: 'kharisma-rohis-smada',
      slug: 'anggota-media-dakwah-kharisma-rohis',
      title: 'Kharisma (Rohis) SMAN 2 Yogyakarta',
      role: 'Anggota Media Dakwah',
      period: '2021 – 2023',
      category: 'organisasi',
      summary:
        'Membuat dan mengelola konten publikasi dakwah kreatif, buletin visual, dan dokumentasi kegiatan keagamaan sekolah.',
      responsibilities: [
        'Membuat desain poster dakwah dan konten edukatif untuk feed media sosial.',
        'Membantu liputan dokumentasi kegiatan pengajian dan kajian rutin.',
        'Mengelola jadwal publikasi konten rutin media dakwah.',
      ],
      technologies: [
        'Desain Grafis',
        'Video Editing',
        'Social Media Management',
      ],
    },
    {
      id: 'pemuda-nogotirto-5',
      slug: 'anggota-kepemudaan-pemuda-nogotirto-5',
      title: 'Pemuda Nogotirto 5',
      role: 'Anggota Kepemudaan',
      period: '2022 – Sekarang',
      category: 'organisasi',
      summary:
        'Berperan aktif dalam berbagai kegiatan kepemudaan, sosial kemasyarakatan, dan perayaan hari besar di lingkungan Nogotirto 5.',
      responsibilities: [
        'Terlibat dalam perencanaan dan kepanitiaan acara warga serta peringatan hari besar nasional.',
        'Membantu tim media dan teknis operasional dalam setiap kegiatan kemasyarakatan.',
      ],
      technologies: [
        'Kerja Tim',
        'Teknis Operasional',
        'Sosial Kemasyarakatan',
      ],
    },
    {
      id: 'band-tudeis',
      slug: 'bassist-band-tudeis',
      title: 'Band Tudeis',
      role: 'Bassist',
      period: '2019 – Sekarang',
      category: 'kreatif',
      summary:
        'Sebagai pemain bass dalam grup musik Band Tudeis, berpartisipasi dalam latihan berkala, aransemen lagu, dan penampilan panggung.',
      responsibilities: [
        'Memainkan instrumen bass elektrik untuk pengiring dan ritme lagu band.',
        'Berkolaborasi dalam aransemen musik dan persiapan pertunjukan panggung.',
      ],
      technologies: ['Musik', 'Instrumen Bass', 'Kolaborasi Tim'],
    },
    {
      id: 'lki-smada-2022',
      slug: 'anggota-multimedia-lki-2022',
      title: 'Lomba Keagamaan Islam Smada 2022',
      role: 'Anggota Divisi Multimedia',
      period: '2021 – 2022',
      category: 'kepanitiaan',
      summary:
        'Mendukung operasional siaran teknis, media visual, dan penayangan konten selama lomba berlangsung.',
      responsibilities: [
        'Membantu pengoperasian peralatan siaran visual dan perlengkapan display presentasi.',
        'Menyiapkan aset multimedia yang diperlukan untuk mendukung jalannya lomba.',
      ],
      technologies: ['Live Streaming', 'Operasional Multimedia', 'Videografi'],
    },
    {
      id: 'silakbar-2021',
      slug: 'anggota-media-silakbar-2021',
      title: 'Silakbar 2021',
      role: 'Anggota Divisi Media',
      period: '2021',
      category: 'kepanitiaan',
      summary:
        'Membantu pembuatan materi promosi dan dokumentasi acara tahunan Silakbar 2021.',
      responsibilities: [
        'Memproduksi aset visual publikasi dan banner promosi.',
        'Membantu proses dokumentasi foto kegiatan.',
      ],
      technologies: ['Desain Grafis', 'Fotografi'],
    },
    {
      id: 'sc-smpit-nurul-islam',
      slug: 'anggota-jurnalistik-student-center-smpit',
      title: 'Student Center SMPIT Alam Nurul Islam',
      role: 'Anggota Divisi Jurnalistik',
      period: '2019 – 2021',
      category: 'organisasi',
      summary:
        'Mengawali pengalaman di bidang media dengan meliput kegiatan sekolah dan menulis warta berita majalah dinding/buletin.',
      responsibilities: [
        'Meliput berbagai aktivitas kegiatan siswa dan wawancara narasumber di sekolah.',
        'Menulis dan mengedit artikel berita untuk buletin sekolah.',
        'Mendesain berbagai poster',
      ],
      technologies: ['Corel Draw', 'Canva', 'Premiere Pro'],
    },
  ],
}
```
