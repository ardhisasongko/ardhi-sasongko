export type Lang = "en" | "id";

export const contact = {
  email: "ardhisasongko71@gmail.com",
  github: "https://github.com/ardhisasongko",
  whatsapp: "081298924977",
  linkedin: "https://www.linkedin.com/in/ardhisasongko/",
};

const en = {
  metaTitle: "Ardhi Sasongko — Full-stack Developer",
  metaDescription:
    "Ardhi Sasongko builds web apps people actually use: community fund ledgers, waste fees, an LMS, and school portals. Fast, functional, easy to use.",
  nav: [
    ["Portfolio", "#karya"],
    ["Skills", "#keahlian"],
    ["How I work", "#pendekatan"],
    ["Contact", "#kontak"],
  ],
  theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  langAria: "Switch language",
  hero: {
    role: "Full-stack Developer",
    location: "Indonesia · UTC+7",
    h1: ["I build websites people ", "actually use", "."],
    about:
      "A school portal in Megamendung, an English-learning LMS, down to death-benefit and waste-fee apps for an RT neighborhood in Ciletuh. I do it all from scratch: design, code, deployment. One principle: functional, fast, and easy for anyone to use.",
    photoAlt: "Photo of Ardhi Sasongko",
    cta: "View portfolio",
    stats: [
      ["Live products", "06"],
      ["Main stack", "React · TypeScript"],
      ["Status", "Open for projects"],
      ["GitHub", "@ardhisasongko"],
    ],
  },
  work: {
    title: "Portfolio",
    note: "8 projects · 6 live · 2 repos ↗",
    live: "Live",
    repo: "Repo",
    shotAlt: (name: string) => `Preview of ${name}`,
    projects: [
      {
        name: "Uang Kematianku",
        desc: "Death-benefit fund bookkeeping for RT 05/01 KP Ciletuh, keeping its cash flow transparent and tidy.",
        stack: "React · Vite",
        href: "https://uang-kematianku.netlify.app/",
        shot: "/shots/uang-kematianku.webp",
        live: true,
      },
      {
        name: "Iuran Sampah",
        desc: "Monthly neighborhood waste-fee management: accurate per-household payment records replacing manual ledgers.",
        stack: "React · Vite",
        href: "https://iuran-sampah.netlify.app/",
        shot: "/shots/iuran-sampah.webp",
        live: true,
      },
      {
        name: "LMS M-Role",
        desc: "Learning management system to manage materials, assignments, and learning activities digitally.",
        stack: "React · Supabase · i18next · Playwright",
        href: "https://lms-mrole.pages.dev/",
        shot: "/shots/lms-mrole.webp",
        live: true,
      },
      {
        name: "SMP Plus At-Thahirin Profile",
        desc: "All-in-one school portal presenting profile, activities, and contact info to the public.",
        stack: "React · Vite",
        href: "https://smp-at-thahirin.pages.dev/",
        shot: "/shots/smp-at-thahirin.webp",
        live: true,
      },
      {
        name: "SMK Plus At-Thahirin Profile",
        desc: "Vocational school website highlighting study programs and student activities.",
        stack: "React · Motion · Tailwind v4",
        href: "https://smk-at-tahirin.pages.dev/",
        shot: "/shots/smk-at-tahirin.webp",
        live: true,
      },
      {
        name: "Tes Diagnostik SMP",
        desc: "Online English diagnostic test for grades 7–9 at SMP Plus At-Thahirin; used by the school to map students' starting ability.",
        stack: "TypeScript · Vite",
        href: "https://ardhisasongko.github.io/tes-diagostik-smp/",
        live: true,
      },
      {
        name: "Gamara Mega Perkasa",
        desc: "Corporate landing page with no framework and no build step at all: plain HTML, CSS, and JavaScript.",
        stack: "HTML · CSS · JavaScript",
        href: "https://gammara-mega-perkasa.pages.dev/",
        shot: "/shots/gammara-mega-perkasa.webp",
        live: true,
      },
      {
        name: "Coding Agent Telegram",
        desc: "Telegram bot for steering coding agents from your phone: send instructions, get their work reports right in chat.",
        stack: "TypeScript · Cloudflare Workers",
        href: "https://github.com/ardhisasongko/coding-agent-telegram",
      },
    ],
  },
  skills: {
    title: "Skills",
    lead: ["Everything speaks one language: ", "TypeScript", ", database to UI."],
    sub: "If the problem is simple, the answer is plain HTML with no build. When it truly calls for it, I set up a full monorepo with tests at every layer. Tools follow the problem, not trends.",
    capabilities: [
      {
        title: "Frontend",
        items: ["TypeScript", "React 19", "Next.js App Router", "Tailwind CSS v4", "Motion"],
      },
      {
        title: "Backend & Data",
        items: ["Supabase (Postgres, Auth, RLS, Realtime)", "Prisma", "Hono", "Express"],
      },
      {
        title: "Infra & Edge",
        items: ["Cloudflare Workers, Pages, D1, R2", "pnpm Workspaces + Turborepo", "OpenNext"],
      },
      {
        title: "Quality & AI",
        items: ["Vitest", "Playwright", "Lighthouse CI", "i18n", "Gemini API"],
      },
    ],
  },
  approach: {
    title: "How I Work",
    note: "4 things I stand by",
    principles: [
      {
        title: "Working beats screenshots.",
        body: "Most projects on this page live on the internet with real users: schools, students, neighbors. If something breaks, this page is the first place I update.",
      },
      {
        title: "Runs on the free tier? Why pay for servers.",
        body: "Cloudflare and Supabase handle everything above with zero monthly bills. Cost savings is part of the design, not coincidence.",
      },
      {
        title: "Shared use is a different problem.",
        body: "The fund and fee apps serve many people at once. So the data survives dropped connections, double clicks don't duplicate records, and first-time users can follow the flow.",
      },
      {
        title: "Sometimes one HTML file is enough.",
        body: "One corporate landing page shipped with no build process at all. Tool choice follows the problem, not framework trends.",
      },
    ],
  },
  contact: {
    title: "Contact",
    h1: ["Got a website in mind? ", "Just tell me.", ""],
    body: "I'm usually brought in for school portals, community fund and fee apps, or learning platforms. Send an email or WhatsApp, we'll talk it through and I'll take it live.",
    cv: "Download CV (PDF)",
  },
  footer: {
    made: "Made with React + Tailwind",
    top: "Back to top",
  },
};

export type Dict = typeof en;

const id: Dict = {
  metaTitle: "Ardhi Sasongko — Full-stack Developer",
  metaDescription:
    "Ardhi Sasongko membangun aplikasi web yang benar-benar dipakai: sistem kas warga, iuran sampah, LMS, dan portal sekolah. Cepat, fungsional, mudah digunakan.",
  nav: [
    ["Portofolio", "#karya"],
    ["Keahlian", "#keahlian"],
    ["Cara kerja", "#pendekatan"],
    ["Kontak", "#kontak"],
  ],
  theme: { toDark: "Aktifkan mode gelap", toLight: "Aktifkan mode terang" },
  langAria: "Ganti bahasa",
  hero: {
    role: "Full-stack Developer",
    location: "Indonesia · UTC+7",
    h1: ["Saya bikin website yang ", "benar-benar dipakai", " orang."],
    about:
      "Portal sekolah di Megamendung, LMS belajar bahasa Inggris, sampai aplikasi kas kematian dan iuran sampah untuk warga RT di Ciletuh. Semuanya saya kerjakan dari nol: desain, koding, sampai online. Prinsipnya satu, fungsional, cepat, dan mudah dipakai siapa saja.",
    photoAlt: "Foto Ardhi Sasongko",
    cta: "Lihat portofolio",
    stats: [
      ["Produk live", "06"],
      ["Stack utama", "React · TypeScript"],
      ["Status", "Terbuka untuk proyek"],
      ["GitHub", "@ardhisasongko"],
    ],
  },
  work: {
    title: "Portofolio",
    note: "8 project · 6 live · 2 repo ↗",
    live: "Live",
    repo: "Repo",
    shotAlt: (name: string) => `Tampilan ${name}`,
    projects: [
      {
        name: "Uang Kematianku",
        desc: "Pencatatan dana sosial (kas kematian) RT 05/01 KP Ciletuh agar aliran keuangannya transparan dan rapi.",
        stack: "React · Vite",
        href: "https://uang-kematianku.netlify.app/",
        shot: "/shots/uang-kematianku.webp",
        live: true,
      },
      {
        name: "Iuran Sampah",
        desc: "Manajemen iuran bulanan warga: pendataan pembayaran tiap rumah secara akurat, menggantikan pencatatan manual.",
        stack: "React · Vite",
        href: "https://iuran-sampah.netlify.app/",
        shot: "/shots/iuran-sampah.webp",
        live: true,
      },
      {
        name: "LMS M-Role",
        desc: "Learning management system untuk mengelola materi, tugas, dan aktivitas belajar secara digital.",
        stack: "React · Supabase · i18next · Playwright",
        href: "https://lms-mrole.pages.dev/",
        shot: "/shots/lms-mrole.webp",
        live: true,
      },
      {
        name: "Profil SMP Plus At-Thahirin",
        desc: "Portal sekolah terpadu yang menyajikan informasi profil, kegiatan, dan kontak untuk masyarakat umum.",
        stack: "React · Vite",
        href: "https://smp-at-thahirin.pages.dev/",
        shot: "/shots/smp-at-thahirin.webp",
        live: true,
      },
      {
        name: "Profil SMK Plus At-Thahirin",
        desc: "Website profil sekolah kejuruan yang menonjolkan program keahlian dan aktivitas siswa.",
        stack: "React · Motion · Tailwind v4",
        href: "https://smk-at-tahirin.pages.dev/",
        shot: "/shots/smk-at-tahirin.webp",
        live: true,
      },
      {
        name: "Tes Diagnostik SMP",
        desc: "Tes diagnostik bahasa Inggris online untuk kelas 7–9 SMP Plus At-Thahirin; dipakai sekolah untuk memetakan kemampuan awal siswa.",
        stack: "TypeScript · Vite",
        href: "https://ardhisasongko.github.io/tes-diagostik-smp/",
        live: true,
      },
      {
        name: "Gamara Mega Perkasa",
        desc: "Landing page korporat tanpa framework dan tanpa build process sama sekali: HTML, CSS, dan JavaScript polos.",
        stack: "HTML · CSS · JavaScript",
        href: "https://gammara-mega-perkasa.pages.dev/",
        shot: "/shots/gammara-mega-perkasa.webp",
        live: true,
      },
      {
        name: "Coding Agent Telegram",
        desc: "Bot Telegram untuk mengawal coding agent dari HP: kirim instruksi, terima laporan kerjanya langsung di chat.",
        stack: "TypeScript · Cloudflare Workers",
        href: "https://github.com/ardhisasongko/coding-agent-telegram",
      },
    ],
  },
  skills: {
    title: "Keahlian",
    lead: ["Semua pakai satu bahasa: ", "TypeScript", ", dari database sampai tampilan."],
    sub: "Kalau masalahnya sederhana, jawabannya HTML murni tanpa build. Kalau memang perlu, saya pasang monorepo lengkap dengan test di tiap lapisan. Tool mengikuti masalah, bukan tren.",
    capabilities: [
      {
        title: "Frontend",
        items: ["TypeScript", "React 19", "Next.js App Router", "Tailwind CSS v4", "Motion"],
      },
      {
        title: "Backend & Data",
        items: ["Supabase (Postgres, Auth, RLS, Realtime)", "Prisma", "Hono", "Express"],
      },
      {
        title: "Infra & Edge",
        items: ["Cloudflare Workers, Pages, D1, R2", "pnpm Workspaces + Turborepo", "OpenNext"],
      },
      {
        title: "Kualitas & AI",
        items: ["Vitest", "Playwright", "Lighthouse CI", "i18n", "Gemini API"],
      },
    ],
  },
  approach: {
    title: "Cara Kerja",
    note: "4 hal yang saya pegang",
    principles: [
      {
        title: "Yang penting jalan, bukan sekadar screenshot.",
        body: "Sebagian besar project di halaman ini hidup di internet dan punya pengguna nyata: sekolah, siswa, warga RT. Kalau ada yang mati, halaman ini yang pertama saya perbarui.",
      },
      {
        title: "Bisa jalan di free tier, kenapa bayar server?",
        body: "Cloudflare dan Supabase menangani seluruh pemakaian di atas tanpa tagihan bulanan. Hemat biaya itu bagian dari rancangan, bukan kebetulan.",
      },
      {
        title: "Dipakai bareng-bareng itu urusan lain.",
        body: "Aplikasi kas dan iuran dipakai banyak orang hampir bersamaan. Makanya datanya aman saat koneksi putus, klik dua kali tidak menduplikasi catatan, dan alurnya bisa diikuti pengguna baru.",
      },
      {
        title: "Kadang cukup satu file HTML.",
        body: "Ada landing page korporat yang saya selesaikan tanpa build process sama sekali. Pilihan tool ngikutin masalahnya, bukan tren framework.",
      },
    ],
  },
  contact: {
    title: "Kontak",
    h1: ["Punya rencana website? ", "Cerita saja.", ""],
    body: "Biasanya saya ditunjuk untuk portal sekolah, aplikasi kas dan iuran warga, atau platform belajar. Kirim email atau WhatsApp, kita bahas kebutuhannya lalu saya kerjakan sampai online.",
    cv: "Unduh CV (PDF)",
  },
  footer: {
    made: "Dibuat dengan React + Tailwind",
    top: "Kembali ke atas",
  },
};

export const content: Record<Lang, Dict> = { en, id };
