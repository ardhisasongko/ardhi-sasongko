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
  href: string;
  live?: boolean;
};

export const projects: Project[] = [
  {
    name: "Uang Kematianku",
    desc: "Aplikasi pencatatan dana sosial (kas kematian) RT 05/01 KP Ciletuh — aliran keuangan transparan dan rapi.",
    stack: "React · Vite",
    href: "https://uang-kematianku.netlify.app/",
    live: true,
  },
  {
    name: "Iuran Sampah",
    desc: "Manajemen iuran bulanan warga: pendataan pembayaran tiap rumah secara akurat, menggantikan pencatatan manual.",
    stack: "React · Vite",
    href: "https://iuran-sampah.netlify.app/",
    live: true,
  },
  {
    name: "LMS M-Role",
    desc: "Learning management system untuk mengelola materi, tugas, dan aktivitas belajar secara digital.",
    stack: "React · Supabase · i18next · Playwright",
    href: "https://lms-mrole.pages.dev/",
    live: true,
  },
  {
    name: "Profil SMP Plus At-Thahirin",
    desc: "Portal sekolah terpadu yang menyajikan informasi profil, kegiatan, dan kontak untuk masyarakat umum.",
    stack: "React · Vite",
    href: "https://smp-at-thahirin.pages.dev/",
    live: true,
  },
  {
    name: "Profil SMK Plus At-Thahirin",
    desc: "Website profil sekolah kejuruan yang menonjolkan program keahlian dan aktivitas siswa.",
    stack: "React · Motion · Tailwind v4",
    href: "https://smk-at-tahirin.pages.dev/",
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
    body: "Setiap project di halaman ini hidup di production dan punya pengguna nyata — sekolah, warga, komunitas belajar. Bukan screenshot di localhost.",
  },
  {
    title: "Free tier bukan berarti murahan.",
    body: "Arsitektur edge-first: Cloudflare dan Supabase menangani beban produksi tanpa tagihan server bulanan. Hemat biaya adalah fitur arsitektur, bukan kebetulan.",
  },
  {
    title: "Skala nyata sejak hari pertama.",
    body: "Setiap sistem dirancang untuk pemakaian nyata: submit idempoten, draft tersimpan lokal saat koneksi putus, dan antarmuka yang bisa dioperasikan siapa saja.",
  },
  {
    title: "Framework hanya bila perlu.",
    body: "Ada masalah yang cukup diselesaikan satu file HTML tanpa build step. Tool dipilih karena masalahnya, bukan karena trennya.",
  },
];
