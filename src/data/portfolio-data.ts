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
  category: 'organization' | 'committee' | 'project' | 'creative'
  logoUrl?: string
  summary: string
  responsibilities: string[]
  technologies: string[]
  liveUrl?: string
  adminUrl?: string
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

export interface TechToolItem {
  name: string
  category: 'daily' | 'other'
}

export interface TechStackData {
  title: string
  totalCount: number
  dailyDrivers: TechToolItem[]
  otherTools: TechToolItem[]
}

export interface AutobiographyItem {
  title: string
  volume: string
  author: string
  writtenYear: string
  writtenLocation: string
  coverImageUrl: string
  googleDocsUrl: string
  synopsis: string
  highlights: string[]
}

export interface CreativeMediaItem {
  id: string
  title: string
  category: string
  imageUrl: string
  description: string
}

export interface ProjectGalleryItem {
  title: string
  imageUrl: string
  caption?: string
  type?: 'image' | 'pdf'
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  role: string
  period: string
  category: 'web' | 'mobile' | 'system' | 'iot' | 'network'
  summary: string
  overview?: string
  keyFeatures?: string[]
  technologies: string[]
  gallery?: ProjectGalleryItem[]
  liveUrl?: string
  adminUrl?: string
  repoUrl?: string
  feRepoUrl?: string
  beRepoUrl?: string
  systemDesignUrl?: string
  status?: 'Live' | 'Development' | 'Completed'
}

export interface CompetitionItem {
  id: string
  title: string
  organizer: string
  year: string
  division: string
  achievement: string
  isFinalist?: boolean
  summary: string
}

export interface ProfileData {
  name: string
  headline: string
  about: string
  location: string
  photoUrl: string
  badgeStatus: string
  fastFacts: {
    label: string
    value: string
  }[]
  education: EducationItem[]
  socials: SocialLink[]
  skills: SkillCategory[]
  techStack: TechStackData
  hobbies: string[]
  featuredAutobiography: AutobiographyItem
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  competitions: CompetitionItem[]
}

export const portfolioData: ProfileData = {
  name: 'Muhammad Fauzan Putra Trisuladana',
  headline: 'Project Manager & Full-Stack Developer',
  about:
    'Undergraduate student in Software Engineering Technology at Universitas Gadjah Mada (UGM) and a Technical Project Manager & Software Engineer who bridges the gap between deep technical implementation, resilient system architecture, and strategic product delivery. I orchestrate cross-functional teams, translate stakeholder objectives into actionable engineering roadmaps, and oversee end-to-end product lifecycles from conception to production.',
  location: 'Nogotirto, Gamping, Sleman, D.I. Yogyakarta, Indonesia',
  photoUrl: '/fauzan-profil-cutout.png',
  badgeStatus: 'Available for Technical Project Management & Roles',
  fastFacts: [
    {
      label: 'Institution',
      value: 'Universitas Gadjah Mada (UGM)',
    },
    {
      label: 'Degree',
      value: 'S.Tr.Kom (In Progress)',
    },
    {
      label: 'Location',
      value: 'Sleman, D.I. Yogyakarta, Indonesia',
    },
    {
      label: 'Core Focus',
      value: 'Technical Project Management & Full-Stack Systems',
    },
  ],
  education: [
    {
      institution: 'Universitas Gadjah Mada (UGM)',
      period: '2024 – Present',
      degree: 'Sarjana Terapan (S.Tr.Kom)',
      major: 'Software Engineering Technology (TRPL)',
      notes:
        'Focusing on distributed software architectures, project management methodologies, and resilient web frameworks.',
    },
    {
      institution: 'SMAN 2 Yogyakarta',
      period: '2021 – 2024',
      degree: 'Senior High School Diploma',
      notes:
        'Active leadership in Majelis Perwakilan Kelas (MPK Commission E) and Creative Media Kharisma Rohis.',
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
      url: 'https://linkedin.com/in/fauzan-trisuladana',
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
    {
      name: 'WhatsApp',
      url: 'https://wa.me/6285712216860',
      label: '+62 857 1221 6860',
    },
  ],
  skills: [
    {
      category: 'Project Management & Leadership (Primary Strength)',
      skills: [
        'Technical Project Management',
        'Cross-Functional Team Leadership',
        'Agile, Scrum & Sprint Planning',
        'System Architecture & Scoping',
        'Product Lifecycle & Roadmap Delivery',
        'Risk Mitigation & Quality Assurance',
        'Stakeholder & Public Communication',
        'Resource & Task Allocation',
      ],
    },
    {
      category: 'Software Engineering & Web Architecture',
      skills: [
        'React & TanStack Start',
        'TypeScript & JavaScript',
        'Next.js & Tailwind CSS',
        'Go (Golang)',
        'Laravel & PHP',
        'RESTful APIs & Backend Architecture',
        'PostgreSQL & MySQL',
        'Git Version Control & CI/CD',
        'Server Deployment & Linux Administration',
      ],
    },
    {
      category: 'Creative Media & Multimedia Operations',
      skills: [
        'Media Broadcast & Live Streaming',
        'Event Documentation & Photography',
        'Video Editing & Post-Production',
        'Brand Identity Coordination',
      ],
    },
  ],
  techStack: {
    title: 'Technologies & Tools',
    totalCount: 70,
    dailyDrivers: [
      { name: 'PostgreSQL', category: 'daily' },
      { name: 'Cloudflare', category: 'daily' },
      { name: 'Caddy', category: 'daily' },
      { name: 'Debian', category: 'daily' },
      { name: 'Git', category: 'daily' },
      { name: 'Linux', category: 'daily' },
      { name: 'Bruno', category: 'daily' },
      { name: 'Podman', category: 'daily' },
      { name: 'Tanstack Start', category: 'daily' },
      { name: 'TypeScript', category: 'daily' },
      { name: 'Tailwind CSS', category: 'daily' },
      { name: 'React', category: 'daily' },
      { name: 'Laravel', category: 'daily' },
      { name: 'MySQL', category: 'daily' },
    ],
    otherTools: [
      { name: 'CSS', category: 'other' },
      { name: 'Cucumber', category: 'other' },
      { name: 'Docker', category: 'other' },
      { name: 'ExpressJS', category: 'other' },
      { name: 'FastAPI', category: 'other' },
      { name: 'Flask', category: 'other' },
      { name: 'Flutter', category: 'other' },
      { name: 'Gin', category: 'other' },
      { name: 'GitHub Actions', category: 'other' },
      { name: 'Go', category: 'other' },
      { name: 'Google Cloud', category: 'other' },
      { name: 'Goose', category: 'other' },
      { name: 'Grafana', category: 'other' },
      { name: 'Hono', category: 'other' },
      { name: 'HTML', category: 'other' },
      { name: 'Java', category: 'other' },
      { name: 'JavaScript', category: 'other' },
      { name: 'Joblib', category: 'other' },
      { name: 'JUnit', category: 'other' },
      { name: 'MinIO', category: 'other' },
      { name: 'Monad', category: 'other' },
      { name: 'Neon', category: 'other' },
      { name: 'Networking', category: 'other' },
      { name: 'Nginx', category: 'other' },
      { name: 'OpenAPI', category: 'other' },
      { name: 'OpenStreetMap', category: 'other' },
      { name: 'Pandas', category: 'other' },
      { name: 'PHP', category: 'other' },
      { name: 'Postman', category: 'other' },
      { name: 'Prometheus', category: 'other' },
      { name: 'Python', category: 'other' },
      { name: 'React Native', category: 'other' },
      { name: 'Scikit-learn', category: 'other' },
      { name: 'shadcn/ui', category: 'other' },
      { name: 'Solidity', category: 'other' },
      { name: 'Swagger', category: 'other' },
      { name: 'TensorFlow', category: 'other' },
      { name: 'Vercel', category: 'other' },
      { name: 'Vue.js', category: 'other' },
      { name: 'Wordpress', category: 'other' },
    ],
  },
  hobbies: [
    'Grand Strategy Games (EU5, HoI4, CK2)',
    'City Planning & Business Tycoons (Cities: Skylines, Transport Fever, Railroad Corporation)',
    'Battle & Tactical Strategy (Mount & Blade: Warband, Total War)',
    'Reading: History, Politics, Law & Fantasy',
    'Musical Instruments (Guitar & Bass)',
  ],
  featuredAutobiography: {
    title: 'Perjalananku',
    volume: 'Volume 1: Early Memories to Primary School',
    author: 'Muhammad Fauzan Putra Trisuladana',
    writtenYear: '2023',
    writtenLocation: 'Yogyakarta, Indonesia',
    coverImageUrl: '/autobiografi-buku-perjalananku-cover.jpg',
    googleDocsUrl:
      'https://docs.google.com/document/d/1hwMs8E2k7LhGkTSHFH5Fv_c5hXmjwAgtXj0g_qEPjdQ/edit?usp=drivesdk',
    synopsis:
      'An intimate autobiographical account detailing my formative childhood journey—from early years in Citeureup, Bogor to the transition and completion of primary education at SDIT Alam Nurul Islam in Yogyakarta. It captures foundational moments of family roots, the origin of the Trisuladana name, and early life lessons that shaped my personal philosophy.',
    highlights: [
      'Comprehensive 200+ page personal memoir written with documentary rigor.',
      'Reflections on family heritage, neighborhood communities, and early friendship bonds.',
      'Includes original archival childhood photography and commemorative school yearbooks.',
    ],
  },
  experiences: [
    {
      id: 'berbagi-bites-jogja',
      slug: 'berbagi-bites-jogja',
      title: 'Berbagi Bites Jogja',
      role: 'Vice Coordinator, Project Manager & System Analyst (QA & Frontend)',
      period: '2024 – Present',
      category: 'organization',
      logoUrl: '/logos/bbj-logo.svg',
      summary:
        'Serving as Vice Coordinator, Technical Project Manager, and System Analyst. Spearheaded the platform transition from legacy monolith Laravel to TanStack Start & Go, while actively contributing to web quality assurance (QA) and frontend engineering.',
      responsibilities: [
        'Orchestrated inter-divisional operations, system architecture analysis, and release sprints as Vice Coordinator and Technical Project Manager.',
        'Spearheaded full-stack architectural modernization from legacy Laravel to TanStack Start (React 19) and Go microservices (live at bbj.trisuladana.com).',
        'Conducted comprehensive quality assurance (QA) testing and built robust, accessible UI components on the frontend.',
        'Engineered VPS deployment pipelines, automated system monitoring, and reverse proxy routing via Caddy2.',
      ],
      technologies: [
        'Go',
        'PostgreSQL',
        'Tanstack Start',
        'NextJS',
        'Podman',
        'Caddy',
        'RustFS',
        'Laravel',
        'MySQL',
        'Wordpress',
        'Nginx',
        'Cloudflare',
      ],
      liveUrl: 'https://bbj.trisuladana.com',
      repoUrl: 'https://github.com/FauzanTrisuladana',
    },
    {
      id: 'kmtedi-sv-ugm',
      slug: 'anggota-kominfo-kmtedi-ugm',
      title:
        'KMTEDI SV UGM (Keluarga Mahasiswa Teknik Elektro dan Informatika)',
      role: 'Communication & Information (Kominfo) Staff',
      period: '2024 – Present',
      category: 'organization',
      logoUrl: '/logos/kmtedi-ugm.png',
      summary:
        'Active staff member in the Kominfo division, responsible for designing public information posters, official social media visual assets, and event promotional campaigns on Instagram.',
      responsibilities: [
        'Designed high-engagement creative posters and informative carousel collaterals for the official @kmtedi Instagram account.',
        'Coordinated with departmental divisions to curate and broadcast timely academic, student welfare, and event notices.',
        'Maintained brand design consistency and typographical standards across all student association media touchpoints.',
      ],
      technologies: [
        'Graphic Design',
        'Social Media Strategy',
        'Adobe Illustrator / Figma',
        'Visual Typography',
        'Creative Media',
      ],
    },
    {
      id: 'java-al-alim-sv-ugm',
      slug: 'anggota-visa-java-al-alim',
      title: "Jama'ah Vokasi Al-Alim (JAVA) SV UGM",
      role: 'Vocational Study of Al-Qur’an (VISA) Staff',
      period: '2024 – Present',
      category: 'organization',
      logoUrl: '/logos/java-al-alim.png',
      summary:
        "Active member of the 'VISA' (Vocational Study of Al-Qur’an) division, dedicated to fostering Al-Qur'an engagement within campus life through structured study circles, religious symposiums, and weekend Al-Ma'tsurat recitations.",
      responsibilities: [
        "Organized and facilitated regular campus Islamic study forums and weekend Al-Ma'tsurat spiritual gatherings.",
        'Championed Qur’anic literacy initiatives and spiritual community support for vocational faculty students.',
        'Coordinated event logistics, promotional scheduling, and participant management for faculty-wide spiritual programs.',
      ],
      technologies: [
        'Community Engagement',
        'Event Operations',
        'Spiritual Mentorship',
        'Public Communication',
        'Program Scheduling',
      ],
    },
    {
      id: 'pemuda-nogotirto-5',
      slug: 'anggota-kepemudaan-pemuda-nogotirto-5',
      title: 'Pemuda Nogotirto 5',
      role: 'Youth Organization Executive Member',
      period: '2022 – Present',
      category: 'organization',
      logoUrl: '/logos/pemuda-nogotirto-5.png',
      summary:
        'Active contributor to community development, civic welfare programs, and independence day national celebrations in Nogotirto 5.',
      responsibilities: [
        'Co-organized annual youth cultural celebrations, sports tournaments, and community service activities.',
        'Spearheaded technical sound and visual presentation for local civic forums.',
      ],
      technologies: [
        'Civic Leadership',
        'Team Coordination',
        'Event Operations',
        'Community Engagement',
      ],
    },
    {
      id: 'band-tudeis',
      slug: 'bassist-band-tudeis',
      title: 'Band Tudeis',
      role: 'Electric Bassist',
      period: '2019 – Present',
      category: 'creative',
      logoUrl: '/logos/tudeis.png',
      summary:
        'Electric bassist performing in rhythmic grooves, collaborative musical arrangements, and live stage presentations.',
      responsibilities: [
        'Crafted low-end rhythmic foundations and harmony lines across diverse pop-rock repertoires.',
        'Participated actively in ensemble rehearsals, song arrangements, and live gig soundchecks.',
      ],
      technologies: [
        'Electric Bass',
        'Stage Ensemble',
        'Musical Arrangement',
        'Live Audio',
      ],
    },
    {
      id: 'lki-smada-2023',
      slug: 'koordinator-dokumentasi-lki-2023',
      title: 'Lomba Keagamaan Islam Smada 2023',
      role: 'Documentation Division Coordinator',
      period: '2022 – 2023',
      category: 'committee',
      logoUrl: '/logos/sman2-yogyakarta.png',
      summary:
        'Led the documentation division in capturing and archiving all competition stages across photography, cinematic videography, and post-production curation.',
      responsibilities: [
        'Supervised scheduling and task delegation for field photographers and videographers throughout multi-day events.',
        'Managed high-resolution digital media archives and orchestrated daily highlight releases for official social channels.',
        'Ensured broadcast-quality visual standards across all recorded competition categories.',
      ],
      technologies: [
        'Photography',
        'Videography',
        'Media Asset Management',
        'Color Grading',
        'Visual Journalism',
      ],
    },
    {
      id: 'silakbar-2022',
      slug: 'koordinator-media-silakbar-2022',
      title: 'Silakbar 2022',
      role: 'Media & Broadcasting Coordinator',
      period: '2022',
      category: 'committee',
      logoUrl: '/logos/silakbar.png',
      summary:
        'Governed publication media strategy, promotional graphical branding, and live multi-camera broadcast production for Silakbar 2022.',
      responsibilities: [
        'Conceptualized digital brand identity and created high-converting social media marketing collaterals.',
        'Engineered live streaming workflows using OBS Studio and multi-channel audio setups.',
        'Monitored digital engagement metrics and broad-scale audience reach during live broadcast.',
      ],
      technologies: [
        'Live Streaming',
        'Graphic Design',
        'OBS Studio',
        'Broadcasting',
        'Digital Publishing',
      ],
    },
    {
      id: 'mpk-sman2-yogyakarta',
      slug: 'anggota-komisi-e-mpk-sman-2-yogyakarta',
      title: 'Musyawarah Perwakilan Kelas (MPK) SMAN 2 Yogyakarta',
      role: 'Commission E (Extracurricular Oversight) Member',
      period: '2021 – 2023',
      category: 'organization',
      logoUrl: '/logos/mpk-smada.png',
      summary:
        'Monitored, evaluated, and fostered 20+ extracurricular clubs, bridging student aspirations directly to the school administration.',
      responsibilities: [
        'Conducted regular legislative reviews and performance evaluations on student club work programs.',
        'Drafted formal evaluation reports and strategic policy recommendations for extracurricular improvements.',
        'Mediated resource allocation and student body needs to institutional executive leadership.',
      ],
      technologies: [
        'Organizational Governance',
        'Policy Review',
        'Strategic Communication',
        'Program Monitoring',
      ],
    },
    {
      id: 'kharisma-rohis-smada',
      slug: 'anggota-media-dakwah-kharisma-rohis',
      title: 'Kharisma (Rohis) SMAN 2 Yogyakarta',
      role: 'Creative Media & Digital Publications Staff',
      period: '2021 – 2023',
      category: 'organization',
      logoUrl: '/logos/kharisma-rohis.png',
      summary:
        'Produced creative Islamic visual content, educational bulletins, and documentary photography for school-wide spiritual initiatives.',
      responsibilities: [
        'Designed visual bulletin feeds, motivational digital posters, and seasonal campaign assets.',
        'Covered weekly gatherings and religious symposiums with photographic documentation.',
        'Scheduled and maintained the community digital media editorial calendar.',
      ],
      technologies: [
        'Visual Design',
        'Social Media Strategy',
        'Digital Illustration',
        'Event Photography',
      ],
    },
  ],
  projects: [
    {
      id: 'bbj-update-sistem',
      slug: 'bbj-update-sistem',
      title: 'Berbagi Bites Jogja — System Modernization',
      role: 'Project Manager, System Analyst & Full-Stack Developer',
      period: 'Oct 2026 – Present',
      category: 'web',
      summary:
        'Architectural transformation of the Berbagi Bites Jogja platform from a legacy Laravel monolith to a high-speed Go backend and TanStack Start (React 19) frontend, prioritizing response speed, intuitive UI/UX, and streamlined public food rescue workflows.',
      keyFeatures: [
        'Architectural modernization from legacy monolithic Laravel to high-performance Go backend and TanStack Start frontend.',
        'Role-Based Access Control (RBAC) governing donors, partner organizations, and volunteer couriers.',
        'Containerized microservice architecture managed with Podman and reverse-proxied via Caddy2.',
        'Live deployment on dedicated VPS infrastructure with Cloudflare edge protection.',
      ],
      technologies: [
        'Go',
        'PostgreSQL',
        'Tanstack Start',
        'NextJS',
        'Podman',
        'Caddy',
        'RustFS',
        'Laravel',
        'MySQL',
        'Wordpress',
        'Nginx',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Berbagi Bites Jogja Landing Page & Hero',
          imageUrl: '/dokumentasi/bbj/bbj-halaman-utama.png',
          caption:
            'Public-facing landing page showcasing mission, food rescue impact counter, and quick donation pathways.',
        },
        {
          title: 'Food Rescue Distribution Workflow',
          imageUrl: '/dokumentasi/bbj/bbj-alur-distribusi.png',
          caption:
            'Operational dispatch interface connecting food donors, logistics volunteers, and recipient hubs.',
        },
        {
          title: 'Surplus Food Inventory Management',
          imageUrl: '/dokumentasi/bbj/bbj-inventaris-surplus.png',
          caption:
            'Administrative inventory ledger for tracking rescue quantities, expiration schedules, and storage status.',
        },
        {
          title: 'Live System Telemetry & Impact Metrics',
          imageUrl: '/dokumentasi/bbj/bbj-analitik-dampak.png',
          caption:
            'Real-time data visualization of rescued food volume, CO2 mitigation stats, and active community nodes.',
        },
      ],
      liveUrl: 'https://bbj.trisuladana.com',
      repoUrl: 'https://github.com/FauzanTrisuladana',
      status: 'Development',
    },
    {
      id: 'deteksi-keramaian-ap-pmld',
      slug: 'deteksi-keramaian-ap-pmld',
      title: 'Crowd Density Detection via Network Access Points',
      role: 'UI/UX Designer & Frontend Developer',
      period: 'Aug – Dec 2026',
      category: 'network',
      summary:
        'Multi-disciplinary university engineering project (PMLD) developing a real-time campus crowd density and spatial occupancy detection system by analyzing wireless Access Point (AP) network telemetry—evaluating active connected clients (nClients), WiFi throughput speeds, and TX/RX packet-per-second transmission rates.',
      keyFeatures: [
        'Campus-wide spatial density estimation leveraging wireless Access Point telemetry.',
        'Real-time analysis of active clients (nClients), bandwidth throughput, and TX/RX packet-per-second velocity.',
        'Zero-camera spatial monitoring guaranteeing complete student and faculty privacy compliance.',
        'Interactive system architecture design specifications accessible at pmld.trisuladana.com/desain.',
      ],
      technologies: [
        'Laravel',
        'MySQL',
        'Tailwind CSS',
        'Tanstack Start',
        'Docker',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Campus Access Point Crowd Density Heatmap',
          imageUrl:
            '/dokumentasi/crowd-detection/crowd-ap-heatmap-kepadatan.png',
          caption:
            'Spatial visualization mapping crowd density levels and active device occupancy per wireless AP zone.',
        },
        {
          title: 'Telemetry Throughput & Packet Analysis Console',
          imageUrl:
            '/dokumentasi/crowd-detection/crowd-ap-analisis-throughput.png',
          caption:
            'Detailed analytics tracking client connections (nClients), bandwidth consumption, and TX/RX packet-per-second velocity.',
        },
      ],
      repoUrl: 'https://github.com/kaireiras/WP4',
      liveUrl: 'https://pmld.trisuladana.com',
      systemDesignUrl: 'https://pmld.trisuladana.com/desain',
      status: 'Development',
    },
    {
      id: 'akuntansi-koperasi-trisula',
      slug: 'akuntansi-koperasi-trisula',
      title: 'Trisula Cooperative Accounting System',
      role: 'Project Manager',
      period: '2026',
      category: 'system',
      summary:
        'Modernization of the Trisula cooperative accounting engine, transitioning legacy offline Excel-based bookkeeping workflows into an automated, role-governed web application with balance sheets and general ledger capabilities.',
      keyFeatures: [
        'Transitioned legacy offline Excel spreadsheets into an automated, role-governed web application.',
        'Double-entry bookkeeping engine with automated general ledger generation.',
        'Spatie RBAC integration for committee, treasurer, and auditor roles.',
        'Instant balance sheet, profit & loss statement, and general journal generation.',
      ],
      technologies: [
        'Tanstack Start',
        'Tailwind CSS',
        'MySQL',
        'Laravel',
        'Spatie Role-Based Access Control',
        'Podman',
        'Vercel',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Cooperative General Ledger & Cash Journal',
          imageUrl: '/dokumentasi/trisula/trisula-koperasi-buku-besar.png',
          caption:
            'Automated double-entry bookkeeping interface replacing legacy spreadsheets with structured general journals.',
        },
        {
          title: 'Financial Transaction Voucher Validation',
          imageUrl:
            '/dokumentasi/trisula/trisula-koperasi-jurnal-transaksi.png',
          caption:
            'Role-based debit/credit entry screen with real-time balance checking and multi-level audit verification.',
        },
        {
          title: 'Balance Sheet & Financial Auditing Report',
          imageUrl: '/dokumentasi/trisula/trisula-koperasi-neraca-keuangan.png',
          caption:
            'Automated balance sheet, profit & loss statements, and exportable financial audit sheets.',
        },
      ],
      repoUrl: 'https://github.com/Akuntansi-Koperasi/',
      liveUrl: 'https://kop.trisuladana.com',
      status: 'Development',
    },
    {
      id: 'akuntansi-pemuda-nogotirto-5',
      slug: 'akuntansi-pemuda-nogotirto-5',
      title: 'Youth Financial & Accounting System (Nogotirto 5)',
      role: 'Full-Stack Developer',
      period: 'June 2026',
      category: 'web',
      summary:
        'End-to-end financial accounting and treasury management web application built for the Nogotirto 5 youth organization, replacing manual ledger tracking with automated cash-flow reconciliation, role-based ledger access, and digital reporting.',
      keyFeatures: [
        'Automated cash-flow reconciliation and petty cash records.',
        'Digitized proof-of-payment receipts and budget category breakdowns.',
        'Exportable financial statements for community accountability meetings.',
        'Separated frontend (TanStack Start) and backend (Laravel REST API) repositories.',
      ],
      technologies: [
        'Tanstack Start',
        'Tailwind CSS',
        'MySQL',
        'Laravel',
        'Podman',
        'Vercel',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Youth Treasury Dashboard & Cash Reconciliation',
          imageUrl:
            '/dokumentasi/keuangan-pemuda/keuangan-pemuda-dasbor-kas.png',
          caption:
            'Real-time financial summary displaying current cash balance, operational cash flow, and monthly expenditures.',
        },
        {
          title: 'Receipt Digitization & Expense Classification',
          imageUrl:
            '/dokumentasi/keuangan-pemuda/keuangan-pemuda-kuitansi-pengeluaran.png',
          caption:
            'Digital receipt archive classifying petty cash receipts, vendor invoices, and activity budgets.',
        },
        {
          title: 'Financial Statement & Accountability Export',
          imageUrl:
            '/dokumentasi/keuangan-pemuda/keuangan-pemuda-laporan-keuangan.png',
          caption:
            'Accountability ledger generation for monthly civic youth meetings and annual financial reporting.',
        },
      ],
      liveUrl: 'https://kpngt5.trisuladana.com/',
      repoUrl: 'https://github.com/FauzanTrisuladana/FE-Akuntansi-Pemuda',
      feRepoUrl: 'https://github.com/FauzanTrisuladana/FE-Akuntansi-Pemuda',
      beRepoUrl: 'https://github.com/FauzanTrisuladana/BE-Akuntansi-Pemuda',
      status: 'Live',
    },
    {
      id: 'presensi-kpri-bina-sejahtera',
      slug: 'presensi-kpri-bina-sejahtera',
      title: 'KPRI Bina Sejahtera Attendance System',
      role: 'Project Manager, Backend Developer & System Analyst',
      period: 'February 2026',
      category: 'mobile',
      summary:
        'Integrated employee and cooperative member attendance tracking system featuring an Android mobile presence client paired with a centralized web management dashboard for attendance validation and administrative oversight.',
      keyFeatures: [
        'Android mobile presence client with high-precision GPS geofencing.',
        'Fraud prevention mechanism ensuring attendance check-in only within authorized office perimeter.',
        'Administrative web dashboard for real-time shift monitoring and attendance approvals.',
        'Automated monthly presence recap and exportable payroll reports.',
      ],
      technologies: [
        'Kotlin',
        'Mobile Maps & Geofencing',
        'Tanstack Start',
        'Tailwind CSS',
        'Laravel',
        'Podman',
        'MySQL',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Mobile GPS Attendance Check-In Screen',
          imageUrl: '/dokumentasi/presensi/presensi-mobile-geofencing-gps.png',
          caption:
            'Android client interface enforcing real-time GPS coordinate matching within authorized office geofences.',
        },
        {
          title: 'Centralized Attendance Admin Monitoring Console',
          imageUrl: '/dokumentasi/presensi/presensi-admin-konsol-kehadiran.png',
          caption:
            'Web administrative dashboard for monitoring employee presence, shift schedules, and leaves.',
        },
      ],
      liveUrl: 'https://presensi-beta.trisuladana.com/',
      repoUrl: 'https://github.com/Presensi-KPRI-Bina-Sejahtera',
      status: 'Live',
    },
    {
      id: 'web-voting-lomba-nogotirto-5',
      slug: 'web-voting-lomba-nogotirto-5',
      title: 'Real-Time Community Voting Platform (Nogotirto 5)',
      role: 'Full-Stack Developer',
      period: 'August 2026',
      category: 'web',
      summary:
        'Real-time community election and contest voting web application built for the Nogotirto 5 residential community, engineered with containerized Laravel REST APIs and TanStack Start for instant live tally updates, secure ballot casting, and automated vote verification.',
      keyFeatures: [
        'High-concurrency digital ballot submission for local community elections.',
        'Secure single-ballot token verification preventing duplicate or forged votes.',
        'Real-time voting tally calculation with immediate visual feedback.',
        'Containerized Laravel API paired with TanStack Start frontend.',
      ],
      technologies: [
        'Tanstack Start',
        'Tailwind CSS',
        'MySQL',
        'Laravel',
        'Podman',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Community Live Voting Ballot Interface',
          imageUrl: '/dokumentasi/voting/voting-surat-suara-kandidat.png',
          caption:
            'Mobile-responsive voting ballot with candidate previews, category tabs, and single-token vote verification.',
        },
        {
          title: 'Real-Time Tally & Vote Validation Dashboard',
          imageUrl: '/dokumentasi/voting/voting-dasbor-rekapitulasi-suara.png',
          caption:
            'Live vote aggregation engine calculating real-time percentages, turnout statistics, and ballot logs.',
        },
      ],
      liveUrl: 'https://vote.trisuladana.com',
      repoUrl: 'https://github.com/FauzanTrisuladana/Fe-Voting',
      feRepoUrl: 'https://github.com/FauzanTrisuladana/Fe-Voting',
      beRepoUrl: 'https://github.com/FauzanTrisuladana/Be-Voting',
      status: 'Completed',
    },
    {
      id: 'cerdas-cermat-proyektor-nogotirto',
      slug: 'cerdas-cermat-proyektor-nogotirto',
      title: 'Interactive Live Projection & Quiz System (Cerdas Cermat & TTS)',
      role: 'Full-Stack Developer',
      period: 'August 2026',
      category: 'web',
      summary:
        'Live audience projection and interactive competition platform designed for residential community trivia and crossword contests, synchronizing the jury interface and live projector screen in real-time via Pusher.io WebSockets for live crossword solving, picture guessing, and automated score tallies.',
      keyFeatures: [
        'Dual-screen architecture synchronizing jury laptop and auditorium projector.',
        'Sub-second real-time event communication powered by Pusher.io WebSockets.',
        'Interactive stage trivia formats: live crossword solving and picture guessing reveals.',
        'Automated score tallying and instant leaderboard animations.',
      ],
      technologies: [
        'Tanstack Start',
        'Tailwind CSS',
        'Pusher / WebSocket',
        'Laravel',
        'Podman',
        'MySQL',
        'Cloudflare',
      ],
      gallery: [
        {
          title: 'Stage Projector Interactive Game Arena',
          imageUrl: '/dokumentasi/cc/cc-arena-proyektor.png',
          caption:
            'Auditorium projector view showing interactive quiz questions, active contestant indicators, and timers.',
        },
        {
          title: 'Jury Scoring & Control Console',
          imageUrl: '/dokumentasi/cc/cc-kontrol-skor-juri.png',
          caption:
            'Jury laptop interface for scoring, triggering question transitions, and managing game rounds in real-time.',
        },
        {
          title: 'Interactive Crossword (TTS) Stage Grid',
          imageUrl: '/dokumentasi/cc/cc-grid-teka-teki-silang.png',
          caption:
            'Dynamic stage crossword grid filling letters in real-time as contestants answer correctly.',
        },
        {
          title: 'Picture Guessing (Tebak Gambar) Reveal Stage',
          imageUrl: '/dokumentasi/cc/cc-panggung-tebak-gambar.png',
          caption:
            'Multi-tile image puzzle gradually revealing hidden visual clues based on correct answer inputs.',
        },
        {
          title: 'Live Point Calculation & Leaderboard Display',
          imageUrl: '/dokumentasi/cc/cc-papan-peringkat-live.png',
          caption:
            'Instantaneous point calculation and animated podium standings synchronized via Pusher.io WebSockets.',
        },
      ],
      liveUrl: 'https://cc.trisuladana.com/proyektor',
      adminUrl: 'https://cc.trisuladana.com/admin',
      repoUrl: 'https://github.com/FauzanTrisuladana/Fe-Cerdas-Cermat',
      feRepoUrl: 'https://github.com/FauzanTrisuladana/Fe-Cerdas-Cermat',
      beRepoUrl: 'https://github.com/FauzanTrisuladana/Be-Cerdas-Cermat',
      status: 'Completed',
    },
    {
      id: 'trisula-link-shortener',
      slug: 'trisula-link-shortener',
      title: 'URL Shortener & Link Analytics Platform',
      role: 'Full-Stack Developer',
      period: 'December 2025',
      category: 'web',
      summary:
        'High-performance URL shortening and redirection platform built with full-stack Laravel, containerized with Podman and deployed behind Cloudflare CDN, featuring custom alias generation, and real-time click analytics tracking.',
      keyFeatures: [
        'High-throughput link redirection engine built with full-stack Laravel.',
        'Custom alias and vanity slug generation with duplicate collision checks.',
        'Automated QR code generator for instantaneous mobile link sharing.',
        'Real-time visitor click analytics, device telemetry, and referral source tracking.',
        'Production container deployment using Podman behind Cloudflare SSL proxy.',
      ],
      technologies: [
        'Laravel',
        'MySQL',
        'Tailwind CSS',
        'Podman',
        'Cloudflare',
        'RESTful API',
      ],
      gallery: [
        {
          title: 'URL Shortener Management Dashboard',
          imageUrl: '/dokumentasi/shortener/shortener-dasbor-daftar-tautan.png',
          caption:
            'Administrative interface for generating short links and managing redirect destinations.',
        },
        {
          title: 'Real-Time Link Analytics & Metrics',
          imageUrl:
            '/dokumentasi/shortener/shortener-analitik-klik-pengunjung.png',
          caption:
            'Telemetry dashboard showing visitor clicks, browser agents, and referrers.',
        },
        {
          title: 'Custom Slug Configuration & QR Code',
          imageUrl:
            '/dokumentasi/shortener/shortener-konfigurasi-alias-qrcode.png',
          caption:
            'Custom vanity slug creation view with dynamic QR code preview.',
        },
      ],
      status: 'Completed',
    },
    {
      id: 'sia-ugm-pad',
      slug: 'sia-ugm-pad',
      title: 'Academic Information & Admission System (SIA UGM - PAD)',
      role: 'Project Manager',
      period: '2025 – 2026',
      category: 'system',
      summary:
        'Foundational university application project (PAD) designing and developing a comprehensive Academic Information System (SIA) along with a student admission and registration portal (PMB) for higher education institutions.',
      keyFeatures: [
        'Comprehensive Academic Information System (SIA) and student admission portal (PMB).',
        'Modular course enrollment, automated credit calculation, and GPA evaluation.',
        'Extensive relational database architecture with complete ERD specification.',
        'Full operational documentation and user manual.',
      ],
      technologies: [
        'NextJS',
        'Tailwind CSS',
        'MySQL',
        'Laravel',
        'Reverb',
        'Pusher',
        'Podman',
        'Vercel',
      ],
      gallery: [
        {
          title: 'Comprehensive Academic System Database ERD',
          imageUrl: '/dokumentasi/sia/sia-diagram-erd-relasi.jpg',
          caption:
            'Extensive 6000x7000px relational database schema detailing tables, foreign keys, and academic business logic.',
        },
        {
          title: 'Complete System Architecture & User Manual',
          imageUrl: '/dokumentasi/sia/sia-buku-panduan-operasional.pdf',
          caption:
            'Official operational manual documenting administrative workflows, course management, and portal usage.',
          type: 'pdf',
        },
      ],
      status: 'Completed',
      repoUrl: 'https://github.com/SIA-UGN',
    },
  ],
  competitions: [
    {
      id: 'gemastik-18-2025',
      title: 'Gemastik 18 (Pagelaran Mahasiswa Nasional Bidang TIK)',
      organizer:
        'Balai Pengembangan Talenta Indonesia (BPTI / Kemendikbudristek)',
      year: '2025',
      division: 'Competitive Programming',
      achievement: 'National Preliminary Round (Babak Penyisihan Nasional)',
      isFinalist: true,
      summary:
        'Competed in algorithmic problem-solving at the national level, designing optimal data structures and solving high-complexity graph and dynamic programming challenges under strict execution time limits.',
    },
    {
      id: 'budaya-go-2025',
      title: 'Budaya Go 2025',
      organizer: 'Kementerian Kebudayaan & Inovasi Digital',
      year: '2025',
      division: 'Digital Innovation (Inovasi Digital)',
      achievement: 'Official Participant (Peserta Inovasi Digital)',
      isFinalist: false,
      summary:
        'Conceptualized and submitted a digital innovation prototype designed to bridge youth culture engagement with interactive software technology.',
    },
  ],
}

export function getPortfolioData(): ProfileData {
  return portfolioData
}

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return portfolioData.experiences.find((item) => item.slug === slug)
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return portfolioData.projects.find(
    (item) => item.slug === slug || item.id === slug,
  )
}
