// TODO: ganti email / whatsapp / linkedin dengan kontak asli sebelum deploy.
export const contact = {
  email: "halo@ardhisasongko.dev",
  github: "https://github.com/ardhisasongko",
  whatsapp: "#",
  linkedin: "#",
};

export type Project = {
  name: string;
  desc: string;
  stack: string;
  year: string;
  href: string;
  live?: boolean;
};

const GH = "https://github.com/ardhisasongko";

export const projects: Project[] = [
  {
    name: "CBT Platform",
    desc: "Ujian komputer multi-sekolah bergaya ANBK — timer, anti-cheat, batch submit. Dirancang untuk 2.000 siswa serentak di free tier.",
    stack: "React · TS · Turborepo · Supabase · Hono · CF Workers",
    year: "2026",
    href: `${GH}/cbt-app`,
  },
  {
    name: "Latihan CPNS",
    desc: "Bank soal SKD TWK/TIU/TKP berbasis kisi-kisi resmi Kepmenpan RB 321/2024, lengkap auth dan pembahasan.",
    stack: "Next.js 16 · Prisma D1 · NextAuth v5",
    year: "2026",
    href: `${GH}/latihan_cpns`,
  },
  {
    name: "Tes Diagnostik SMP",
    desc: "Asesmen bahasa Inggris kelas 7–9 dengan analisis hasil bertenaga Gemini AI.",
    stack: "React · Gemini API · Supabase · Express",
    year: "2026",
    href: "https://ardhisasongko.github.io/tes-diagostik-smp/",
    live: true,
  },
  {
    name: "LMS Mr. Ole",
    desc: "Learning management system: materi, tugas, export PDF, QR check-in, dua bahasa. Diaudit Lighthouse CI.",
    stack: "React SPA · Supabase · i18next · Playwright",
    year: "2026",
    href: `${GH}/lms-MrOle`,
  },
  {
    name: "SMK AT-THAHIRIN",
    desc: "Situs resmi sekolah dengan animasi halus, ter-deploy di Cloudflare Pages.",
    stack: "React · Motion · Tailwind v4",
    year: "2026",
    href: `${GH}/SMK-AT-THAHIRIN`,
  },
  {
    name: "Gammara Mega Perkasa",
    desc: "Landing page korporat tanpa build process — bukti tahu kapan framework tidak dibutuhkan.",
    stack: "HTML · CSS · JS murni",
    year: "2026",
    href: "https://gamara-mega-perkasa-1.vercel.app",
    live: true,
  },
];

export const capabilities = [
  {
    title: "Frontend",
    items: ["TypeScript", "React 19", "Next.js App Router", "Tailwind CSS v4", "Motion"],
  },
  {
    title: "Backend & Data",
    items: ["Supabase — Postgres, Auth, RLS, Realtime", "Prisma", "Hono", "Express"],
  },
  {
    title: "Infra & Edge",
    items: ["Cloudflare Workers, Pages, D1, R2", "pnpm Workspaces + Turborepo", "OpenNext"],
  },
  {
    title: "Kualitas & AI",
    items: ["Vitest", "Playwright", "Lighthouse CI", "i18n", "Gemini API"],
  },
];

export const principles = [
  {
    title: "Ter-deploy lebih penting daripada demo.",
    body: "Setiap project di halaman ini hidup di production dan punya pengguna nyata — sekolah, siswa, calon ASN. Bukan screenshot di localhost.",
  },
  {
    title: "Free tier bukan berarti murahan.",
    body: "Arsitektur edge-first: Cloudflare dan Supabase menangani beban produksi tanpa tagihan server bulanan. Hemat biaya adalah fitur arsitektur, bukan kebetulan.",
  },
  {
    title: "Skala nyata sejak hari pertama.",
    body: "CBT dirancang untuk 2.000 siswa serentak: batch submit satu request per ujian, idempotency, draft tersimpan lokal saat koneksi putus.",
  },
  {
    title: "Framework hanya bila perlu.",
    body: "Ada masalah yang cukup diselesaikan satu file HTML tanpa build step. Tool dipilih karena masalahnya, bukan karena trennya.",
  },
];
