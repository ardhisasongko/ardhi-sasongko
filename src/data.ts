export const contact = {
  email: 'ardhisasongko71@gmail.com',
  github: 'https://github.com/ardhisasongko',
  whatsapp: '081298924977',
  linkedin: 'https://www.linkedin.com/in/ardhisasongko/',
};

export type Project = {
  name: string;
  desc: string;
  stack: string;
  href: string;
  live?: boolean;
  shot?: string;
};

export const projects: Project[] = [
  {
    name: 'Uang Kematianku',
    desc: 'Pencatatan dana sosial (kas kematian) RT 05/01 KP Ciletuh agar aliran keuangannya transparan dan rapi.',
    stack: 'React · Vite',
    href: 'https://uang-kematianku.netlify.app/',
    shot: '/shots/uang-kematianku.webp',
    live: true,
  },
  {
    name: 'Iuran Sampah',
    desc: 'Manajemen iuran bulanan warga: pendataan pembayaran tiap rumah secara akurat, menggantikan pencatatan manual.',
    stack: 'React · Vite',
    href: 'https://iuran-sampah.netlify.app/',
    shot: '/shots/iuran-sampah.webp',
    live: true,
  },
  {
    name: 'LMS M-Role',
    desc: 'Learning management system untuk mengelola materi, tugas, dan aktivitas belajar secara digital.',
    stack: 'React · Supabase · i18next · Playwright',
    href: 'https://lms-mrole.pages.dev/',
    shot: '/shots/lms-mrole.webp',
    live: true,
  },
  {
    name: 'Profil SMP Plus At-Thahirin',
    desc: 'Portal sekolah terpadu yang menyajikan informasi profil, kegiatan, dan kontak untuk masyarakat umum.',
    stack: 'React · Vite',
    href: 'https://smp-at-thahirin.pages.dev/',
    shot: '/shots/smp-at-thahirin.webp',
    live: true,
  },
  {
    name: 'Profil SMK Plus At-Thahirin',
    desc: 'Website profil sekolah kejuruan yang menonjolkan program keahlian dan aktivitas siswa.',
    stack: 'React · Motion · Tailwind v4',
    href: 'https://smk-at-tahirin.pages.dev/',
    shot: '/shots/smk-at-tahirin.webp',
    live: true,
  },
  {
    name: 'Tes Diagnostik SMP',
    desc: 'Tes diagnostik bahasa Inggris online untuk kelas 7–9 SMP Plus At-Thahirin; dipakai sekolah untuk memetakan kemampuan awal siswa.',
    stack: 'TypeScript · Vite',
    href: 'https://ardhisasongko.github.io/tes-diagostik-smp/',
    live: true,
  },
  {
    name: 'Gamara Mega Perkasa',
    desc: 'Landing page korporat tanpa framework dan tanpa build process sama sekali: HTML, CSS, dan JavaScript polos.',
    stack: 'HTML · CSS · JavaScript',
    href: 'https://gammara-mega-perkasa.pages.dev/',
    shot: '/shots/gammara-mega-perkasa.webp',
    live: true,
  },
  {
    name: 'Coding Agent Telegram',
    desc: 'Bot Telegram untuk mengawal coding agent dari HP: kirim instruksi, terima laporan kerjanya langsung di chat.',
    stack: 'TypeScript · Cloudflare Workers',
    href: 'https://github.com/ardhisasongko/coding-agent-telegram',
  },
];

export const capabilities = [
  {
    title: 'Frontend',
    items: [
      'TypeScript',
      'React 19',
      'Next.js App Router',
      'Tailwind CSS v4',
      'Motion',
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      'Supabase (Postgres, Auth, RLS, Realtime)',
      'Prisma',
      'Hono',
      'Express',
    ],
  },
  {
    title: 'Infra & Edge',
    items: [
      'Cloudflare Workers, Pages, D1, R2',
      'pnpm Workspaces + Turborepo',
      'OpenNext',
    ],
  },
  {
    title: 'Kualitas & AI',
    items: ['Vitest', 'Playwright', 'Lighthouse CI', 'i18n', 'Gemini API'],
  },
];

export const principles = [
  {
    title: 'Yang penting jalan, bukan sekadar screenshot.',
    body: 'Sebagian besar project di halaman ini hidup di internet dan punya pengguna nyata: sekolah, siswa, warga RT. Kalau ada yang mati, halaman ini yang pertama saya perbarui.',
  },
  {
    title: 'Bisa jalan di free tier, kenapa bayar server?',
    body: 'Cloudflare dan Supabase menangani seluruh pemakaian di atas tanpa tagihan bulanan. Hemat biaya itu bagian dari rancangan, bukan kebetulan.',
  },
  {
    title: 'Dipakai bareng-bareng itu urusan lain.',
    body: 'Aplikasi kas dan iuran dipakai banyak orang hampir bersamaan. Makanya datanya aman saat koneksi putus, klik dua kali tidak menduplikasi catatan, dan alurnya bisa diikuti pengguna baru.',
  },
  {
    title: 'Kadang cukup satu file HTML.',
    body: 'Ada landing page korporat yang saya selesaikan tanpa build process sama sekali. Pilihan tool ngikutin masalahnya, bukan tren framework.',
  },
];
