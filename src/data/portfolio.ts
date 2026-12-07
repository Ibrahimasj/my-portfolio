export interface ServiceItem {
  id: number;
  title: string;
  desc: string;
  tag: string;
  issue: string;
  accent: 'cobalt' | 'lime' | 'coral';
}

export interface EducationItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  status: string;
  isCurrent: boolean;
  desc: string;
  highlights: string[];
  tags: string[];
  logo?: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Design';
  stickerStyle: 'cobalt' | 'lime' | 'coral' | 'tangerine' | 'paper';
  tilt: number;
}

export interface ProjectItem {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  demo?: string;
  repo?: string;
  featured?: boolean;
  previewImage?: string;
  accentLabel: string;
  tilt: number;
}

export const profile = {
  brand: 'Ibr4aa',
  monogram: '',
  fullName: 'Ibrahim Ahsan Suryajati',
  shortName: 'Ibrahim',
  role: 'Front-end & UI/UX',
  headlineRole: 'Front-End Developer & UI/UX Designer',
  institution: 'Politeknik Negeri Lampung (Polinela)',
  program: 'D4 Rekayasa Perangkat Lunak',
  semester: 'Semester 5 • Aktif',
  location: 'Bandar Lampung, Indonesia',
  availability: 'Available for Work',
  availabilityDetail: 'Siap untuk Magang & Freelance',
  bioPrimary:
    'Saya adalah mahasiswa program studi D4 Rekayasa Perangkat Lunak di Politeknik Negeri Lampung. Memiliki dedikasi tinggi pada perancangan antarmuka pengguna yang bersih dan interaktif serta pengembangan arsitektur web modern yang kokoh dan scalable.',
  bioSecondary:
    'Berpengalaman dalam pengembangan Front-End (React, Next.js, TypeScript), desain sistem UI/UX di Figma, hingga perancangan API dan pemodelan basis data relasional.',
  heroSubline:
    'Mahasiswa Rekayasa Perangkat Lunak Politeknik Negeri Lampung yang berfokus pada pengembangan Front-End, UI/UX Design, dan arsitektur sistem web interaktif.',
  stats: [
    { value: '03', suffix: '+', label: 'Years of Coding & Software Project Journey' },
    { value: '15', suffix: '+', label: 'Proyek Selesai' },
    { value: '10', suffix: '+', label: 'Tech Stack Mastered' },
  ],
  email: 'ibrahimasj8908@gmail.com',
  githubUrl: 'https://github.com/Ibrahimasj/ibr4aa',
  githubHandle: 'github.com/Ibrahimasj',
  instagramUrl: 'https://www.instagram.com/iibrahimasj',
  instagramHandle: '@iibrahimasj',
};

export const tickerItems = [
  'Web Development',
  'UI/UX Design',
  'Software Architecture',
  'RESTful APIs',
  'Next.js & React',
  'TypeScript',
  'Responsive Design',
  'Database Systems',
  'Polinela TRPL',
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: 'UI/UX Design',
    desc: 'Merancang antarmuka aplikasi yang intuitif, estetis, dan berorientasi pada kepuasan pengguna menggunakan Figma dan design system modern.',
    tag: 'Figma & Prototype',
    issue: 'VOL. 01',
    accent: 'lime',
  },
  {
    id: 2,
    title: 'Frontend Development',
    desc: 'Mengubah desain antarmuka menjadi website interaktif, responsif, dan performa tinggi menggunakan React, Next.js, dan Tailwind CSS.',
    tag: 'React & Next.js',
    issue: 'VOL. 02',
    accent: 'cobalt',
  },
  {
    id: 3,
    title: 'Software & API Architecture',
    desc: 'Merancang arsitektur backend scalable, RESTful API terstruktur, serta pemodelan database relasional dan dokumentasi sistem yang rapi.',
    tag: 'Node.js & Database',
    issue: 'VOL. 03',
    accent: 'coral',
  },
];

export const educations: EducationItem[] = [
  {
    id: 'edu-polinela',
    title: 'D4 Rekayasa Perangkat Lunak',
    organization: 'Politeknik Negeri Lampung (Polinela)',
    location: 'Bandar Lampung, Indonesia',
    period: '2024 – Sekarang',
    status: 'Semester 5 • Aktif',
    isCurrent: true,
    desc: 'Mendalami kurikulum rekayasa perangkat lunak secara komprehensif mulai dari perancangan sistem, arsitektur data, hingga implementasi modern front-end dan arsitektur aplikasi.',
    highlights: [
      'Fokus utama pada Front-End Development, UI/UX Design, dan Rekayasa Perangkat Lunak.',
      'Menerapkan prinsip clean code, modular architecture, dan design system.',
      'Mengembangkan aplikasi web berbasis tim dengan metodologi Agile/Scrum.',
    ],
    tags: ['Front-End Dev', 'UI/UX Design', 'Software Engineering', 'Next.js'],
    logo: '/logo-polinela.png',
  },
  {
    id: 'edu-sman7',
    title: 'MIPA (Matematika & Ilmu Pengetahuan Alam)',
    organization: 'SMAN 7 Bandar Lampung',
    location: 'Bandar Lampung, Indonesia',
    period: '2021 – 2024',
    status: 'Lulus',
    isCurrent: false,
    desc: 'Membangun fondasi logika berpikir komputasional, eksplorasi dasar algoritma pemrograman, dan sains terapan sebagai landasan kuat menuju perkuliahan teknik informatika.',
    highlights: [
      'Mempelajari dasar logika komputasi dan problem solving algoritma.',
      'Aktif dalam kegiatan akademik dan teknologi sekolah.',
    ],
    tags: ['Logika & Algoritma', 'Dasar Pemrograman', 'Problem Solving'],
  },
];

export const skills: SkillItem[] = [
  { name: 'TypeScript', category: 'Frontend', stickerStyle: 'cobalt', tilt: -2.5 },
  { name: 'React', category: 'Frontend', stickerStyle: 'paper', tilt: 2 },
  { name: 'Next.js', category: 'Frontend', stickerStyle: 'lime', tilt: -1.5 },
  { name: 'Tailwind CSS', category: 'Frontend', stickerStyle: 'coral', tilt: 3 },
  { name: 'JavaScript (ES6+)', category: 'Frontend', stickerStyle: 'lime', tilt: -2 },
  { name: 'Node.js', category: 'Backend', stickerStyle: 'paper', tilt: 1.5 },
  { name: 'Express.js', category: 'Backend', stickerStyle: 'tangerine', tilt: -3 },
  { name: 'RESTful API', category: 'Backend', stickerStyle: 'cobalt', tilt: 2.2 },
  { name: 'PostgreSQL', category: 'Database', stickerStyle: 'paper', tilt: -1.8 },
  { name: 'MySQL', category: 'Database', stickerStyle: 'coral', tilt: 2.5 },
  { name: 'Figma & UI/UX', category: 'Tools & Design', stickerStyle: 'lime', tilt: -2.8 },
  { name: 'Git & GitHub', category: 'Tools & Design', stickerStyle: 'tangerine', tilt: 1.8 },
  { name: 'Docker', category: 'Tools & Design', stickerStyle: 'cobalt', tilt: -1.2 },
];

export const projects: ProjectItem[] = [
  {
    number: '01',
    title: 'SIPANELA',
    category: 'Design Mobile App',
    description:
      'Sistem Pelaporan Anti-Narkoba Lingkungan Kampus Politeknik Negeri Lampung. Platform web yang dirancang untuk memfasilitasi pelaporan dan monitoring aktivitas anti-narkoba secara aman, anonim, dan real-time.',
    tags: ['Figma'],
    demo: '#',
    repo: 'https://github.com/Ibrahimasj/ibr4aa',
    featured: true,
    previewImage: '/logo-sipanela.webp',
    accentLabel: 'KAMPUS • FEATURED',
    tilt: -1.5,
  },
  {
    number: '02',
    title: 'Tanitu Keren',
    category: 'UI/UX Design',
    description:
      'Website untuk memudahkan para petani dalam transaksi jual beli hasil tani.',
    tags: ['Figma'],
    repo: 'https://github.com/Ibrahimasj/ibr4aa',
    featured: false,
    accentLabel: 'AGRI-TECH UI',
    tilt: 1.4,
  },
  {
    number: '03',
    title: 'DevOps',
    category: 'Cloud & DevOps',
    description:
      'Konfigurasi Linux web server mandiri untuk ekosistem SIPANELA dengan Nginx reverse proxy, PHP-FPM, manajemen DNS & tunnel Cloudflare, serta alur build dan deployment terotomasi berbasis Git.',
    tags: ['Ubuntu Linux', 'Nginx', 'Cloudflare', 'Git & GitHub', 'PHP-FPM'],
    demo: '#',
    repo: 'https://github.com/Ibrahimasj/ibr4aa',
    featured: false,
    accentLabel: 'UBUNTU & NGINX',
    tilt: -1.1,
  },
];
