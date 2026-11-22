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
  hobbies: string[]
  featuredAutobiography: AutobiographyItem
  experiences: ExperienceItem[]
  creativeShowcase: CreativeMediaItem[]
}

export const portfolioData: ProfileData = {
  name: 'Muhammad Fauzan Putra Trisuladana',
  headline: 'Project Manager & Full-Stack Developer',
  about:
    'Undergraduate student in Software Engineering Technology at Universitas Gadjah Mada (UGM) and a Technical Project Manager with a "Jack of All Trades" philosophy. Rather than focusing solely on design, my primary strength lies in project management—leading cross-functional initiatives, bridging technical engineering with stakeholder needs, architecting web systems, and managing end-to-end product lifecycles from conception to delivery.',
  location: 'Nogotirto, Gamping, Sleman, D.I. Yogyakarta, Indonesia',
  photoUrl: '/IMG_20200215_172455_383.jpg',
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
    {
      institution: 'SMPIT Alam Nurul Islam',
      period: '2018 – 2021',
      degree: 'Junior High School',
      notes:
        'Active in Student Center Journalism Division, establishing foundational storytelling and reporting skills.',
    },
    {
      institution: 'SDIT Alam Nurul Islam',
      period: '2012 – 2018',
      degree: 'Primary Education',
      notes:
        'Natural-based experiential education cultivating resilience and community leadership.',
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
    coverImageUrl: '/Cover Buku.jpg',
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
      role: 'IT Division Coordinator & Full-Stack Developer + DevOps',
      period: '2024 – 2026',
      category: 'organization',
      logoUrl: '/bbj-logo.svg',
      summary:
        'Spearheaded the technical IT division, coordinating developers and migrating the legacy monolith Laravel architecture into a scalable modern stack with TanStack Start, Go backend, and robust infrastructure automation.',
      responsibilities: [
        'Directed the IT engineering team and ensured seamless technical alignment across inter-divisional operations.',
        'Spearheaded full-stack architectural modernization from legacy Laravel to TanStack Start (React 19) and Go microservices.',
        'Constructed an intuitive custom Content Management System (CMS) for real-time article publishing and news management.',
        'Orchestrated VPS server deployment, environment configuration, and implemented reverse proxy with Caddy2 and Nginx.',
      ],
      technologies: [
        'TanStack Start',
        'React',
        'Go',
        'Laravel',
        'PostgreSQL',
        'Caddy2',
        'Cloudflare',
        'Tailwind CSS',
      ],
      liveUrl: 'https://berbagibitesjogja.com',
      repoUrl: 'https://github.com/FauzanTrisuladana',
    },
    {
      id: 'lki-smada-2023',
      slug: 'koordinator-dokumentasi-lki-2023',
      title: 'Lomba Keagamaan Islam Smada 2023',
      role: 'Documentation Division Coordinator',
      period: '2022 – 2023',
      category: 'committee',
      logoUrl: '/Trisula.png',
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
      logoUrl: '/Trisula.png',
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
      title: 'Majelis Perwakilan Kelas (MPK) SMAN 2 Yogyakarta',
      role: 'Commission E (Extracurricular Oversight) Member',
      period: '2021 – 2023',
      category: 'organization',
      logoUrl: '/Trisula.png',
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
      logoUrl: '/Trisula.png',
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
    {
      id: 'pemuda-nogotirto-5',
      slug: 'anggota-kepemudaan-pemuda-nogotirto-5',
      title: 'Pemuda Nogotirto 5',
      role: 'Youth Organization Executive Member',
      period: '2022 – Present',
      category: 'organization',
      logoUrl: '/Trisula.png',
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
      logoUrl: '/Trisula.png',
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
      id: 'sc-smpit-nurul-islam',
      slug: 'anggota-jurnalistik-student-center-smpit',
      title: 'Student Center SMPIT Alam Nurul Islam',
      role: 'Journalism Division Staff',
      period: '2019 – 2021',
      category: 'organization',
      logoUrl: '/Trisula.png',
      summary:
        'Authored school bulletins, interviewed faculty figures, and spearheaded early journalistic storytelling.',
      responsibilities: [
        'Interviewed guest speakers and reported on outdoor educational expeditions.',
        'Curated news articles, creative poems, and photo essays for the campus bulletin.',
      ],
      technologies: [
        'Journalism',
        'Investigative Reporting',
        'Editorial Writing',
        'Storytelling',
      ],
    },
  ],
  creativeShowcase: [
    {
      id: 'youtube-branding',
      title: 'Digital Creator Channel Identity',
      category: 'Branding & Typography',
      imageUrl: '/Branding Youtube.png',
      description:
        'A comprehensive YouTube channel branding identity study incorporating bold geometric composition, energetic color blocking, and typography balance.',
    },
    {
      id: 'landscape-art',
      title: 'Modern Atmospheric Landscape',
      category: 'Digital Art & Composition',
      imageUrl: '/pemandangan alam modern.png',
      description:
        'Digital artwork exploration capturing tranquil nature vistas through contemporary vector lighting, layered depth, and ambient gradients.',
    },
    {
      id: 'event-photo-1',
      title: 'Civic Leadership & Youth Engagement',
      category: 'Editorial Photography',
      imageUrl: '/IMG_20200215_172455_383.jpg',
      description:
        'Documentary portraiture capturing youth community teamwork and collaborative leadership moments.',
    },
    {
      id: 'event-photo-2',
      title: 'On-Site Cultural Retrospective',
      category: 'Documentary Photography',
      imageUrl: '/IMG-20191031-WA0011.jpg',
      description:
        'Field documentation highlighting cultural immersion and educational expedition milestones.',
    },
  ],
}

export function getPortfolioData(): ProfileData {
  return portfolioData
}

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return portfolioData.experiences.find((item) => item.slug === slug)
}
