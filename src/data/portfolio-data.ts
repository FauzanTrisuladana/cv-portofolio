export interface SocialLink {
  name: string
  url: string
  label?: string
}

export interface EducationItem {
  institution: string
  period: string
  degree?: string
  major?: string
  notes?: string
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
  location: string
  photoUrl?: string
  education: EducationItem[]
  socials: SocialLink[]
  skills: SkillCategory[]
  hobbies: string[]
  experiences: ExperienceItem[]
}

export const portfolioData: ProfileData = {
  name: 'Muhammad Fauzan Putra Trisuladana',
  headline: 'Web Developer & Multimedia Specialist',
  about:
    'Saya adalah seorang pengembang web (Front-end & Back-end) dan pegiat multimedia yang berbasis di Sleman, D.I. Yogyakarta. Berpengalaman dalam pengembangan antarmuka web, koordinasi tim media dan publikasi, siaran langsung (live streaming), fotografi, serta manajemen dokumentasi acara berskala sekolah dan daerah.',
  location: 'Nogotirto, Gamping, Sleman, D.I. Yogyakarta',
  photoUrl: '/Trisula.png',
  education: [
    // Area untuk menambahkan universitas / pendidikan tinggi nantinya
    {
      institution: 'Universitas Gadjah Mada (UGM)',
      period: '2024 – Sekarang',
      major: 'Teknologi Rekayasa Perangkat Lunak (Software Engineering)',
    },
    {
      institution: 'SMAN 2 Yogyakarta',
      period: '2021 – 2024',
      degree: 'Sekolah Menengah Atas',
      notes:
        'Aktif di Majelis Perwakilan Kelas (MPK) dan Sie Kerohanian Islam (Kharisma)',
    },
    {
      institution: 'SMPIT Alam Nurul Islam',
      period: '2018 – 2021',
      degree: 'Sekolah Menengah Pertama',
      notes: 'Aktif di Student Center divisi Jurnalistik',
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
      url: 'https://github.com/FauzanTrisuladana',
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
        'Bertanggung jawab atas seluruh aspek media publikasi, siaran visual, dan materi grafis promosi Silakbar 2022.',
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
      ],
      technologies: ['Jurnalistik', 'Penulisan Berita', 'Dokumentasi'],
    },
  ],
}

export function getPortfolioData(): ProfileData {
  return portfolioData
}

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return portfolioData.experiences.find((item) => item.slug === slug)
}
