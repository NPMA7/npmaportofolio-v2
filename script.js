(function () {
  "use strict";

  const EMAIL = "pashamalik9371@gmail.com";
  const THEME_KEY = "npma-theme";
  const LANG_KEY = "npma-lang";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* --------------------------------------------------------------------------
     1. Bilingual Dictionary (ID / EN)
     -------------------------------------------------------------------------- */
  const I18N = {
    id: {
      "a11y.skip": "Langsung ke konten utama",
      "nav.about": "Tentang",
      "nav.experience": "Pengalaman",
      "nav.education": "Pendidikan",
      "nav.skills": "Keahlian",
      "nav.projects": "Proyek",
      "nav.contact": "Kontak",
      "hero.status": "Aktif · Engineer On Site @ Mile Network",
      "hero.role": "Networking · Web & Infrastructure Development · Automation — IT Support & Technical Operations",
      "hero.lead": "Membangun infrastruktur jaringan yang stabil, aplikasi web operasional berbasis SQL & API, serta alur otomasi n8n untuk mempercepat kerja tim teknis.",
      "hero.ctaProjects": "Jelajahi Proyek",
      "hero.ctaContact": "Hubungi Saya",
      "hero.available": "Terbuka untuk Kolaborasi",
      "hero.quote": "Belajar Untuk Berkembang!",
      "telemetry.roleLabel": "Peran",
      "telemetry.orgLabel": "Instansi",
      "telemetry.focusLabel": "Domain",
      "telemetry.eduLabel": "Latar",
      "label.email": "Email",
      "label.phone": "Telepon",
      "about.title": "Tentang Saya",
      "about.subtitle": "Latar belakang teknis, koordinasi operasional, dan otomasi alur kerja.",
      "about.p1": "Profesional dengan latar belakang <strong>Teknik Komputer dan Jaringan</strong> serta pengalaman di bidang jaringan komputer, administrasi operasional, dan dukungan teknis. Terbiasa menyusun laporan, mengatur arsip digital, melakukan koordinasi tim, serta mendukung operasional dan troubleshooting jaringan.",
      "about.p2": "Selain itu, aktif <strong>mengembangkan website</strong>, dan membangun <strong>automation workflow</strong> menggunakan tools seperti n8n untuk mempercepat proses kerja. Memiliki kemampuan komunikasi yang baik, cepat beradaptasi, serta mampu bekerja secara individu maupun tim dalam lingkungan profesional.",
      "about.f1Title": "Infrastruktur Jaringan",
      "about.f1Desc": "Instalasi, VLAN, Mikrotik API, monitoring perangkat, dan pemeliharaan lapangan.",
      "about.f2Title": "Web & Basis Data",
      "about.f2Desc": "Next.js, Express.js, Tailwind CSS, Supabase, dan kueri PL/pgSQL untuk aplikasi internal maupun publik.",
      "about.f3Title": "Workflow Automation",
      "about.f3Desc": "Otomasi n8n terhubung ke Telegram, WhatsApp API, Google Sheets, dan Webhook.",
      "about.f4Title": "Operasional & Arsip",
      "about.f4Desc": "Koordinasi vendor & tim teknis, inventaris perangkat, dan dokumentasi terstruktur.",
      "about.kpi1Label": "Pengalaman di Dunia IT",
      "about.kpi1Meta": "Sejak 2024 · Jaringan & Web",
      "about.kpi2Label": "Sistem & Proyek Terbangun",
      "about.kpi3Label": "Komunikasi & Dokumentasi",
      "about.kpi3Meta": "Indonesia Native · English Working",
      "exp.title": "Pengalaman",
      "exp.subtitle": "Rekam jejak lapangan, instansi pemerintah, dan kepemimpinan organisasi.",
      "exp.searchPlaceholder": "Cari peran, instansi, atau keahlian...",
      "filter.all": "Semua",
      "filter.pro": "Profesional",
      "filter.org": "Organisasi",
      "exp.badgeCurrent": "Saat Ini",
      "exp.period1": "Nov 2025 — Sekarang",
      "exp.e1b1": "Melakukan instalasi, konfigurasi, monitoring, dan pemeliharaan perangkat jaringan.",
      "exp.e1b2": "Mengkoordinasikan anggota tim teknis dan memastikan pekerjaan sesuai target operasional.",
      "exp.e1b3": "Berkoordinasi dengan vendor dan PIC untuk mendukung kelancaran operasional jaringan.",
      "exp.e1b4": "Mengelola dokumentasi teknis, inventaris perangkat, arsip digital, dan laporan kerja.",
      "exp.role2": "Teknisi Jaringan",
      "exp.company2": "Diskominfo Kabupaten Bandung · On-site",
      "exp.badgeIntern": "Magang",
      "exp.e2b1": "Berkontribusi dalam pemeliharaan stabilitas dan troubleshooting jaringan komputer.",
      "exp.e2b2": "Mendukung kelancaran kegiatan video conference instansi pemerintah.",
      "exp.e2b3": "Membantu pemeliharaan perangkat jaringan dan inventaris aset IT.",
      "exp.e2b4": "Menyusun laporan kegiatan dan dokumentasi teknis untuk kebutuhan administrasi.",
      "exp.role3": "Sekretaris",
      "exp.badgeOrg": "Organisasi",
      "exp.e3b1": "Mengelola administrasi dan dokumentasi kegiatan organisasi.",
      "exp.e3b2": "Menyusun jadwal kegiatan dan memastikan pelaksanaannya berjalan lancar.",
      "exp.empty": "Tidak ada pengalaman yang cocok dengan kata kunci atau filter tersebut.",
      "exp.summaryTitle": "Status Operasional",
      "exp.coreScope": "Fokus Lapangan",
      "exp.scope1": "Instalasi & Monitoring",
      "exp.scope2": "Koordinasi Vendor & PIC",
      "exp.scope3": "Dokumentasi & Inventaris IT",
      "edu.title": "Pendidikan",
      "edu.subtitle": "Fondasi akademik teknik komputer, jaringan, dan administrasi.",
      "edu.period": "Juli 2022 — Mei 2025",
      "edu.major": "Teknik Komputer dan Jaringan",
      "edu.extra": "Sekretaris OSIS",
      "edu.desc": "Mempelajari jaringan komputer, administrasi sistem, pemeliharaan hardware, dan troubleshooting teknis sambil aktif dalam kegiatan organisasi dan operasional.",
      "edu.c1": "Jaringan Komputer",
      "edu.c2": "Administrasi Sistem",
      "edu.c3": "Pemeliharaan Hardware",
      "edu.c4": "Troubleshooting Teknis",
      "edu.c5": "Kepemimpinan Organisasi",
      "skills.title": "Keahlian",
      "skills.subtitle": "Matriks kompetensi teknis, infrastruktur, otomasi, dan bahasa.",
      "skills.g1Title": "Jaringan & Sistem",
      "skills.g1i1": "Instalasi & Konfigurasi Jaringan",
      "skills.g1i2": "Network Troubleshooting & Analisis Trafik",
      "skills.g1i3": "Router, Switch & Konfigurasi VLAN",
      "skills.g1i4": "MikroTik RouterOS & Integrasi MikroTik API",
      "skills.g1i5": "Monitoring Jaringan & Perangkat",
      "skills.g1i6": "Administrasi Linux & Windows Server",
      "skills.g1i7": "Mesh VPN & Tunneling (Tailscale, Cloudflare)",
      "skills.g1i8": "Manajemen Inventaris & Pemeliharaan Perangkat",
      "skills.g2Title": "Web & Infrastructure Development",
      "skills.g2i1": "HTML, CSS, JavaScript & TypeScript",
      "skills.g2i2": "React, Next.js & Express.js",
      "skills.g2i3": "Tailwind CSS & Desain UI Responsif",
      "skills.g2i4": "PostgreSQL, PL/pgSQL & Supabase",
      "skills.g2i5": "REST API Design & Integrasi Layanan",
      "skills.g2i6": "Docker, Containerization & Reverse Proxy",
      "skills.g2i7": "Git, CI/CD & Deployment Produksi",
      "skills.g2i8": "Proxmox VE, Virtualisasi, VPS & Self-Hosting",
      "skills.g3Title": "Automation & Tools",
      "skills.g3i2": "Integrasi API & Webhook",
      "skills.g3i3": "Otomasi Proses Kerja",
      "skills.langTitle": "Bahasa",
      "skills.langId": "Indonesia",
      "skills.langIdLevel": "Fasih / Native · 100%",
      "skills.langEn": "Inggris",
      "skills.langEnLevel": "Terbatas (Kerja) · 55%",
      "skills.g4Title": "Soft Skills",
      "skills.g4i1": "Komunikasi",
      "skills.g4i2": "Kerja Tim",
      "skills.g4i3": "Koordinasi Lapangan",
      "skills.g4i4": "Dokumentasi Teknis",
      "skills.g4i5": "Adaptabilitas Tinggi",
      "projects.title": "Proyek Terbaru",
      "projects.subtitle": "Katalog aplikasi web, API gateway, otomasi alur kerja, dan infrastruktur virtual.",
      "projects.searchPlaceholder": "Filter nama proyek atau stack...",
      "projects.filterAll": "Semua (7)",
      "projects.filterWeb": "Web & API (5)",
      "projects.filterInfra": "Automation & Infra (2)",
      "projects.liveBtn": "Buka Live Web",
      "projects.zoomBtn": "Perbesar Gambar",
      "projects.internalUrl": "Lingkungan Internal / Self-Hosted",
      "projects.empty": "Tidak ada proyek yang sesuai filter.",
      "contact.title": "Mari Terhubung",
      "contact.subtitle": "Tertarik berkolaborasi atau butuh dukungan teknis? Hubungi lewat kanal berikut.",
      "contact.availBadge": "Siap Membantu",
      "contact.lead": "Terbuka untuk kolaborasi pengembangan web, integrasi otomasi alur kerja, maupun dukungan operasional jaringan dan infrastruktur.",
      "contact.mailBtn": "Kirim Email",
      "btn.copy": "Salin",
      "btn.open": "Buka",
      "footer.meta": "Obsidian Precision Console · Bandung, ID",
      "sd.copyEmail": "Salin Email",
      "sd.toggleTheme": "Ganti Tema",
      "sd.top": "Ke Atas",
      "toast.copied": "berhasil disalin ke clipboard.",
      "toast.copyFail": "Gagal menyalin — silakan salin manual.",
      "toast.themeDark": "Tema beralih ke Dark Console.",
      "toast.themeLight": "Tema beralih ke Light Console."
    },
    en: {
      "a11y.skip": "Skip to main content",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.status": "Active · Engineer On Site @ Mile Network",
      "hero.role": "Networking · Web & Infrastructure Development · Automation — IT Support & Technical Operations",
      "hero.lead": "Building reliable network infrastructure, operational SQL & API web applications, and n8n automation workflows to accelerate technical operations.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Contact Me",
      "hero.available": "Open for Collaboration",
      "hero.quote": "Learn to Grow!",
      "telemetry.roleLabel": "Role",
      "telemetry.orgLabel": "Org",
      "telemetry.focusLabel": "Domain",
      "telemetry.eduLabel": "Background",
      "label.email": "Email",
      "label.phone": "Phone",
      "about.title": "About Me",
      "about.subtitle": "Technical foundation, field operations coordination, and workflow automation.",
      "about.p1": "IT professional with a background in <strong>Computer and Network Engineering</strong> and hands-on experience in computer networking, operational administration, and technical support. Accustomed to preparing reports, organizing digital archives, coordinating teams, and supporting network operations and troubleshooting.",
      "about.p2": "Also actively <strong>developing websites</strong> and building <strong>automation workflows</strong> with tools like n8n to streamline operational processes. Strong communicator, fast learner, and effective both independently and in cross-functional teams.",
      "about.f1Title": "Network Infrastructure",
      "about.f1Desc": "Installation, VLANs, Mikrotik API, device monitoring, and on-site maintenance.",
      "about.f2Title": "Web & Databases",
      "about.f2Desc": "Next.js, Express.js, Tailwind CSS, Supabase, and PL/pgSQL queries for operational tools.",
      "about.f3Title": "Workflow Automation",
      "about.f3Desc": "n8n pipelines integrated with Telegram, WhatsApp API, Google Sheets, and Webhooks.",
      "about.f4Title": "Operations & Archives",
      "about.f4Desc": "Vendor & field coordination, hardware inventory, and structured technical documentation.",
      "about.kpi1Label": "Years in IT Operations",
      "about.kpi1Meta": "Since 2024 · Network & Web",
      "about.kpi2Label": "Built Systems & Projects",
      "about.kpi3Label": "Communication & Docs",
      "about.kpi3Meta": "Indonesian Native · Working English",
      "exp.title": "Experience",
      "exp.subtitle": "Field operations, government IT internship, and student organization leadership.",
      "exp.searchPlaceholder": "Search role, organization, or skill...",
      "filter.all": "All",
      "filter.pro": "Professional",
      "filter.org": "Organization",
      "exp.badgeCurrent": "Current",
      "exp.period1": "Nov 2025 — Present",
      "exp.e1b1": "Perform installation, configuration, monitoring, and maintenance of network devices.",
      "exp.e1b2": "Coordinate technical team members and ensure tasks meet operational targets.",
      "exp.e1b3": "Coordinate with vendors and PICs to maintain smooth network operations.",
      "exp.e1b4": "Manage technical documentation, device inventory, digital archives, and work reports.",
      "exp.role2": "Network Technician",
      "exp.company2": "Bandung Regency Diskominfo · On-site",
      "exp.badgeIntern": "Internship",
      "exp.e2b1": "Contributed to stability maintenance and troubleshooting of computer networks.",
      "exp.e2b2": "Supported smooth video conference operations across government agencies.",
      "exp.e2b3": "Assisted in network equipment maintenance and IT asset inventory.",
      "exp.e2b4": "Compiled activity reports and technical documentation for administrative needs.",
      "exp.role3": "Secretary",
      "exp.badgeOrg": "Organization",
      "exp.e3b1": "Managed organizational administration and event documentation.",
      "exp.e3b2": "Planned activity schedules and ensured smooth execution.",
      "exp.empty": "No experience entries match your search or filter.",
      "exp.summaryTitle": "Operational Status",
      "exp.coreScope": "Field Focus",
      "exp.scope1": "Installation & Monitoring",
      "exp.scope2": "Vendor & PIC Coordination",
      "exp.scope3": "IT Docs & Inventory",
      "edu.title": "Education",
      "edu.subtitle": "Academic foundation in computer systems, networking, and administration.",
      "edu.period": "July 2022 — May 2025",
      "edu.major": "Computer and Network Engineering",
      "edu.extra": "Student Council Secretary",
      "edu.desc": "Studied computer networking, system administration, hardware maintenance, and technical troubleshooting while actively participating in student governance and operations.",
      "edu.c1": "Computer Networking",
      "edu.c2": "System Administration",
      "edu.c3": "Hardware Maintenance",
      "edu.c4": "Technical Troubleshooting",
      "edu.c5": "Organizational Leadership",
      "skills.title": "Skills",
      "skills.subtitle": "Technical competency matrix across networking, infrastructure, automation, and languages.",
      "skills.g1Title": "Networking & Systems",
      "skills.g1i1": "Network Installation & Configuration",
      "skills.g1i2": "Network Troubleshooting & Traffic Analysis",
      "skills.g1i3": "Router, Switch & VLAN Configuration",
      "skills.g1i4": "MikroTik RouterOS & MikroTik API Integration",
      "skills.g1i5": "Network & Device Monitoring",
      "skills.g1i6": "Linux & Windows Server Administration",
      "skills.g1i7": "Mesh VPN & Tunneling (Tailscale, Cloudflare)",
      "skills.g1i8": "Hardware Inventory & Maintenance",
      "skills.g2Title": "Web & Infrastructure Development",
      "skills.g2i1": "HTML, CSS, JavaScript & TypeScript",
      "skills.g2i2": "React, Next.js & Express.js",
      "skills.g2i3": "Tailwind CSS & Responsive UI Engineering",
      "skills.g2i4": "PostgreSQL, PL/pgSQL & Supabase",
      "skills.g2i5": "REST API Design & Service Integration",
      "skills.g2i6": "Docker, Containerization & Reverse Proxy",
      "skills.g2i7": "Git, CI/CD & Production Deployment",
      "skills.g2i8": "Proxmox VE, Virtualization, VPS & Self-Hosting",
      "skills.g3Title": "Automation & Tools",
      "skills.g3i2": "API & Webhook Integration",
      "skills.g3i3": "Process Automation",
      "skills.langTitle": "Languages",
      "skills.langId": "Indonesian",
      "skills.langIdLevel": "Fluent / Native · 100%",
      "skills.langEn": "English",
      "skills.langEnLevel": "Limited Working · 55%",
      "skills.g4Title": "Soft Skills",
      "skills.g4i1": "Communication",
      "skills.g4i2": "Teamwork",
      "skills.g4i3": "Field Coordination",
      "skills.g4i4": "Technical Documentation",
      "skills.g4i5": "High Adaptability",
      "projects.title": "Latest Projects",
      "projects.subtitle": "Catalog of web apps, API gateways, workflow automation, and virtual infrastructure.",
      "projects.searchPlaceholder": "Filter project name or stack...",
      "projects.filterAll": "All (7)",
      "projects.filterWeb": "Web & API (5)",
      "projects.filterInfra": "Automation & Infra (2)",
      "projects.liveBtn": "Open Live Web",
      "projects.zoomBtn": "Inspect Image",
      "projects.internalUrl": "Internal / Self-Hosted Environment",
      "projects.empty": "No projects match the current filter.",
      "contact.title": "Get in Touch",
      "contact.subtitle": "Interested in collaborating or need technical support? Reach out via the channels below.",
      "contact.availBadge": "Available",
      "contact.lead": "Open for web development collaborations, workflow automation integrations, and network or infrastructure technical support.",
      "contact.mailBtn": "Send Email",
      "btn.copy": "Copy",
      "btn.open": "Open",
      "footer.meta": "Obsidian Precision Console · Bandung, ID",
      "sd.copyEmail": "Copy Email",
      "sd.toggleTheme": "Switch Theme",
      "sd.top": "Back to Top",
      "toast.copied": "copied to clipboard.",
      "toast.copyFail": "Copy failed — please copy manually.",
      "toast.themeDark": "Switched to Dark Console.",
      "toast.themeLight": "Switched to Light Console."
    }
  };

  /* --------------------------------------------------------------------------
     2. Project Catalog Data (Authentic Stack, URLs & Assets)
     -------------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: "wam",
      name: "WAM by NPMA",
      category: "web",
      status: "LIVE",
      statusVariant: "online",
      url: "https://wam.npma.my.id/",
      repoUrl: "https://github.com/NPMA7/wam_npma",
      img: "assets/projects/wam.png",
      stack: ["React", "TypeScript", "TailwindCSS", "Node.js", "WhatsApp API", "REST API", "Docker"],
      summaryId: "Gateway bot WhatsApp multi-perangkat terpadu melalui QR atau Pairing Code yang dilengkapi Store Manager, JPM Broadcast, AI Chatbot, konverter stiker media, dan REST API.",
      summaryEn: "Unified multi-device WhatsApp bot gateway via QR or Pairing Code featuring Store Manager, JPM Broadcast, AI Chatbot, media sticker converter, and REST API."
    },
    {
      id: "nocr",
      name: "NOCR",
      category: "web",
      status: "LIVE",
      statusVariant: "online",
      url: "https://nocr.npma.my.id/",
      img: "assets/projects/nocr.png",
      stack: ["Next.js", "Mikrotik API", "JavaScript", "PL/pgSQL", "TailwindCSS"],
      summaryId: "Dashboard operasional jaringan untuk pemantauan perangkat melalui Mikrotik API, penyimpanan data PostgreSQL (PL/pgSQL), dan antarmuka responsif Next.js.",
      summaryEn: "Network operations dashboard integrating Mikrotik API monitoring, PostgreSQL (PL/pgSQL) persistence, and a Next.js + TailwindCSS console."
    },
    {
      id: "anyapi",
      name: "AnyAPI",
      category: "web",
      status: "LIVE",
      statusVariant: "online",
      url: "https://anyapi.arnisekai.my.id/",
      img: "assets/projects/anyapi.png",
      stack: ["Express.js", "JavaScript", "HTML", "CSS", "PL/pgSQL"],
      summaryId: "Layanan REST API modular berbasis Express.js dan PostgreSQL (PL/pgSQL) dengan konsol dokumentasi serta pengujian endpoint langsung.",
      summaryEn: "Modular REST API platform powered by Express.js and PostgreSQL (PL/pgSQL) featuring an interactive endpoint console."
    },
    {
      id: "arnisekai",
      name: "Arnisekai",
      category: "web",
      status: "LIVE",
      statusVariant: "online",
      url: "https://arnisekai.my.id/",
      img: "assets/projects/arnisekai.png",
      stack: ["Next.js", "JavaScript", "PL/pgSQL", "TailwindCSS"],
      summaryId: "Platform web modern berbasis Next.js dan Tailwind CSS dengan backend basis data relasional PL/pgSQL.",
      summaryEn: "Modern web platform built with Next.js and TailwindCSS backed by relational PL/pgSQL data storage."
    },
    {
      id: "simoner",
      name: "SiMoner",
      category: "web",
      status: "LAB",
      statusVariant: "vip",
      url: "",
      img: "assets/projects/simoner.png",
      stack: ["Next.js", "Mikrotik API", "JavaScript", "TailwindCSS"],
      summaryId: "Sistem monitoring router dan trafik jaringan berbasis Next.js yang terhubung langsung ke Mikrotik API untuk inspeksi status real-time.",
      summaryEn: "Next.js router and network traffic monitoring console connected directly to Mikrotik API for real-time status inspection."
    },
    {
      id: "n8n-orbit",
      name: "Automation · n8n",
      category: "infra",
      status: "LAB",
      statusVariant: "vip",
      url: "",
      img: "assets/projects/n8n-orbit.png",
      stack: ["n8n", "Telegram", "Google Sheets", "Browserless", "WhatsApp API"],
      summaryId: "Alur kerja otomasi pemantauan dan notifikasi lintas layanan menggunakan n8n, Browserless, Google Sheets, Telegram, dan WhatsApp API.",
      summaryEn: "Automated monitoring and multi-channel notification pipeline connecting n8n, Browserless, Google Sheets, Telegram, and WhatsApp API."
    },
    {
      id: "proxmox",
      name: "Self-Hosted Infrastruktur · Proxmox",
      category: "infra",
      status: "LAB",
      statusVariant: "vip",
      url: "",
      img: "assets/projects/proxmox.png",
      stack: ["Proxmox VE", "Cloudflare", "Tailscale", "Linux Server", "Windows Server"],
      summaryId: "Lingkungan virtualisasi self-hosted di Proxmox VE untuk menjalankan server Linux dan Windows, mesh VPN Tailscale, dan tunnel Cloudflare.",
      summaryEn: "Self-hosted Proxmox VE virtualization cluster hosting Linux and Windows servers, Tailscale mesh networking, and Cloudflare tunnels."
    }
  ];

  let currentLang = document.documentElement.getAttribute("lang") === "en" ? "en" : "id";
  let currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  let activeProjectId = PROJECTS[0].id;
  let activeProjectFilter = "all";
  let projectSearchTerm = "";
  let activeExpFilter = "all";
  let expSearchTerm = "";

  /* --------------------------------------------------------------------------
     3. Dynamic Year, Experience Metric & Live Bandung Clock (WIB)
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const expYearsEl = document.getElementById("expYearsMetric");
  if (expYearsEl) {
    const years = Math.max(2, new Date().getFullYear() - 2024);
    expYearsEl.textContent = `${years}+`;
  }

  const liveClockEl = document.getElementById("liveClock");
  const navClockEl = document.getElementById("navClock");
  const updateClock = () => {
    if (!liveClockEl && !navClockEl) return;
    let timeStr = "";
    try {
      timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    } catch {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
    if (navClockEl) navClockEl.textContent = timeStr;
    if (liveClockEl) liveClockEl.textContent = `WIB ${timeStr}`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  /* --------------------------------------------------------------------------
     4. Floating Toast & Clipboard Helper (WAM Spec)
     -------------------------------------------------------------------------- */
  const toastRegion = document.getElementById("toastRegion");

  const showToast = (message, isError = false) => {
    if (!toastRegion) return;
    const toast = document.createElement("div");
    toast.className = `toast-item${isError ? " toast-item--error" : ""}`;
    toast.setAttribute("role", "status");

    const iconWrap = document.createElement("span");
    iconWrap.className = "toast-icon-circle";
    iconWrap.innerHTML = isError
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    const textSpan = document.createElement("span");
    textSpan.textContent = message;

    toast.appendChild(iconWrap);
    toast.appendChild(textSpan);
    toastRegion.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  };

  const handleCopy = async (text, label) => {
    const ok = await copyToClipboard(text);
    const dict = I18N[currentLang];
    if (ok) {
      showToast(`${label} ${dict["toast.copied"]}`);
    } else {
      showToast(dict["toast.copyFail"], true);
    }
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const value = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-copy-label") || "Data";
      handleCopy(value, label);
    });
  });

  /* --------------------------------------------------------------------------
     5. Theme Switcher + Circular View Transition Reveal
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeLabelEl = document.getElementById("themeLabel");

  const syncThemeUI = (theme) => {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (themeLabelEl) {
      themeLabelEl.textContent = currentTheme === "dark" ? "Dark" : "Light";
    }
    try {
      localStorage.setItem(THEME_KEY, currentTheme);
    } catch {}
  };

  const toggleTheme = (originEvent) => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    const x = originEvent && typeof originEvent.clientX === "number" && originEvent.clientX > 0
      ? originEvent.clientX
      : window.innerWidth / 2;
    const y = originEvent && typeof originEvent.clientY === "number" && originEvent.clientY > 0
      ? originEvent.clientY
      : window.innerHeight / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (typeof document.startViewTransition === "function" && !prefersReducedMotion.matches) {
      const transition = document.startViewTransition(() => {
        syncThemeUI(nextTheme);
      });
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      }).catch(() => {});
    } else {
      syncThemeUI(nextTheme);
    }

    const toastKey = nextTheme === "dark" ? "toast.themeDark" : "toast.themeLight";
    showToast(I18N[currentLang][toastKey]);
  };

  syncThemeUI(currentTheme);
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }

  /* --------------------------------------------------------------------------
     6. Bilingual Language Switcher (ID / EN)
     -------------------------------------------------------------------------- */
  const expSearchInput = document.getElementById("expSearchInput");
  const projectSearchInput = document.getElementById("projectSearchInput");

  const applyLanguage = (lang) => {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.setAttribute("lang", currentLang);
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch {}

    const dict = I18N[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in dict)) return;
      if (key === "about.p1" || key === "about.p2") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    if (expSearchInput) expSearchInput.placeholder = dict["exp.searchPlaceholder"];
    if (projectSearchInput) projectSearchInput.placeholder = dict["projects.searchPlaceholder"];

    document.querySelectorAll("#langToggle .lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderProjectCatalog();
    renderProjectInspector();
  };

  document.querySelectorAll("#langToggle .lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* --------------------------------------------------------------------------
     7. Navigation Drawer & Scroll Active Highlight
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  if (navToggle && mobileNavDrawer) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = !isOpen;
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });

    mobileNavDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNavDrawer.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-link[href^='#'], .mobile-nav-link[href^='#']");

  const updateActiveSectionNav = () => {
    const scrollPos = window.scrollY + 140;
    let activeId = "hero";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });
    navAnchors.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
    });
  };
  window.addEventListener("scroll", updateActiveSectionNav, { passive: true });
  updateActiveSectionNav();

  /* --------------------------------------------------------------------------
     8. Experience Filter & Search (9 / 3 Console)
     -------------------------------------------------------------------------- */
  const expEntries = Array.from(document.querySelectorAll("#expListStack .exp-entry"));
  const expEmptyState = document.getElementById("expEmptyState");

  const filterExperience = () => {
    let visibleCount = 0;
    const q = expSearchTerm.trim().toLowerCase();

    expEntries.forEach((entry) => {
      const cat = entry.getAttribute("data-exp-category") || "";
      const haystack = `${entry.getAttribute("data-exp-text") || ""} ${entry.textContent || ""}`.toLowerCase();
      const catMatch = activeExpFilter === "all" || cat === activeExpFilter;
      const textMatch = !q || haystack.includes(q);
      const show = catMatch && textMatch;
      entry.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (expEmptyState) {
      expEmptyState.hidden = visibleCount > 0;
    }
  };

  if (expSearchInput) {
    expSearchInput.addEventListener("input", () => {
      expSearchTerm = expSearchInput.value;
      filterExperience();
    });
  }

  document.querySelectorAll("#expFilterGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeExpFilter = btn.getAttribute("data-exp-filter") || "all";
      document.querySelectorAll("#expFilterGroup .seg-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      filterExperience();
    });
  });

  /* --------------------------------------------------------------------------
     9. Project Catalog & Live Inspector (4 / 8 Console)
     -------------------------------------------------------------------------- */
  const projectCatalogEl = document.getElementById("projectCatalog");
  const inspectorTitleEl = document.getElementById("inspectorTitle");
  const inspectorStatusEl = document.getElementById("inspectorStatus");
  const inspectorUrlEl = document.getElementById("inspectorUrl");
  const inspectorCopyUrlBtn = document.getElementById("inspectorCopyUrlBtn");
  const inspectorLiveBtn = document.getElementById("inspectorLiveBtn");
  const inspectorRepoBtn = document.getElementById("inspectorRepoBtn");
  const inspectorZoomBtn = document.getElementById("inspectorZoomBtn");
  const inspectorImgEl = document.getElementById("inspectorImg");
  const inspectorDescEl = document.getElementById("inspectorDesc");
  const inspectorStackEl = document.getElementById("inspectorStack");

  const getFilteredProjects = () => {
    const q = projectSearchTerm.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = activeProjectFilter === "all" || p.category === activeProjectFilter;
      const hay = `${p.name} ${p.stack.join(" ")} ${p.summaryId} ${p.summaryEn}`.toLowerCase();
      const qMatch = !q || hay.includes(q);
      return catMatch && qMatch;
    });
  };

  function renderProjectInspector() {
    const project = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
    if (!project) return;

    if (inspectorTitleEl) inspectorTitleEl.textContent = project.name;
    if (inspectorStatusEl) {
      inspectorStatusEl.textContent = project.status;
      inspectorStatusEl.className = `status-pill status-pill--${project.statusVariant === "online" ? "online" : "vip"}`;
    }
    if (inspectorUrlEl) {
      inspectorUrlEl.textContent = project.url || I18N[currentLang]["projects.internalUrl"];
    }
    if (inspectorCopyUrlBtn) {
      inspectorCopyUrlBtn.hidden = !project.url;
    }
    if (inspectorLiveBtn) {
      if (project.url) {
        inspectorLiveBtn.hidden = false;
        inspectorLiveBtn.href = project.url;
      } else {
        inspectorLiveBtn.hidden = true;
      }
    }
    if (inspectorRepoBtn) {
      if (project.repoUrl) {
        inspectorRepoBtn.hidden = false;
        inspectorRepoBtn.href = project.repoUrl;
      } else {
        inspectorRepoBtn.hidden = true;
      }
    }
    if (inspectorImgEl) {
      inspectorImgEl.src = project.img;
      inspectorImgEl.alt = `${project.name} preview`;
    }
    if (inspectorDescEl) {
      inspectorDescEl.textContent = currentLang === "en" ? project.summaryEn : project.summaryId;
    }
    if (inspectorStackEl) {
      inspectorStackEl.innerHTML = "";
      project.stack.forEach((tech) => {
        const span = document.createElement("span");
        span.className = "mono-chip font-mono-data";
        span.textContent = tech;
        inspectorStackEl.appendChild(span);
      });
    }
  }

  function renderProjectCatalog() {
    if (!projectCatalogEl) return;
    const filtered = getFilteredProjects();
    projectCatalogEl.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = I18N[currentLang]["projects.empty"];
      projectCatalogEl.appendChild(empty);
      return;
    }

    if (!filtered.some((p) => p.id === activeProjectId)) {
      activeProjectId = filtered[0].id;
    }

    filtered.forEach((project) => {
      const isSelected = project.id === activeProjectId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `project-item-btn${isSelected ? " z-sidebar-active" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(isSelected));

      const info = document.createElement("div");
      info.className = "project-item-info";

      const name = document.createElement("span");
      name.className = "project-item-name";
      name.textContent = project.name;

      const sub = document.createElement("span");
      sub.className = "project-item-sub font-mono-data";
      sub.textContent = project.stack.slice(0, 3).join(" · ");

      info.appendChild(name);
      info.appendChild(sub);

      const right = document.createElement("div");
      right.className = "project-item-right";

      const pill = document.createElement("span");
      pill.className = `status-pill status-pill--${project.statusVariant === "online" ? "online" : "vip"}`;
      pill.textContent = project.status;

      const check = document.createElement("span");
      check.className = "project-check";
      check.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

      right.appendChild(pill);
      right.appendChild(check);

      btn.appendChild(info);
      btn.appendChild(right);

      btn.addEventListener("click", () => {
        activeProjectId = project.id;
        renderProjectCatalog();
        renderProjectInspector();
      });

      projectCatalogEl.appendChild(btn);
    });
  }

  if (projectSearchInput) {
    projectSearchInput.addEventListener("input", () => {
      projectSearchTerm = projectSearchInput.value;
      renderProjectCatalog();
      renderProjectInspector();
    });
  }

  document.querySelectorAll("#projectFilterGroup .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjectFilter = btn.getAttribute("data-project-filter") || "all";
      document.querySelectorAll("#projectFilterGroup .seg-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderProjectCatalog();
      renderProjectInspector();
    });
  });

  if (inspectorCopyUrlBtn) {
    inspectorCopyUrlBtn.addEventListener("click", () => {
      const project = PROJECTS.find((p) => p.id === activeProjectId);
      if (project && project.url) {
        handleCopy(project.url, `${project.name} URL`);
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. Custom Media Lightbox Modal
     -------------------------------------------------------------------------- */
  const mediaModal = document.getElementById("mediaModal");
  const mediaModalTitle = document.getElementById("mediaModalTitle");
  const mediaModalImg = document.getElementById("mediaModalImg");
  const mediaModalClose = document.getElementById("mediaModalClose");

  let lastTriggerEl = null;

  const openMediaModal = (src, title) => {
    if (!mediaModal || !mediaModalImg) return;
    lastTriggerEl = document.activeElement;
    mediaModalImg.src = src;
    mediaModalImg.alt = title;
    if (mediaModalTitle) mediaModalTitle.textContent = title;

    mediaModal.hidden = false;
    mediaModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (mediaModalClose) mediaModalClose.focus();
  };

  const closeMediaModal = () => {
    if (!mediaModal) return;
    mediaModal.hidden = true;
    mediaModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  };

  if (inspectorZoomBtn) {
    inspectorZoomBtn.addEventListener("click", () => {
      const project = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
      openMediaModal(project.img, project.name);
    });
  }

  if (mediaModalClose) mediaModalClose.addEventListener("click", closeMediaModal);
  document.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeMediaModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mediaModal && !mediaModal.hidden) {
      closeMediaModal();
    }
  });

  /* --------------------------------------------------------------------------
     11. Speed-Dial Dock
     -------------------------------------------------------------------------- */

  const speedDialFab = document.getElementById("speedDialFab");
  const speedDialMenu = document.getElementById("speedDialMenu");
  const sdCopyEmail = document.getElementById("sdCopyEmail");
  const sdThemeBtn = document.getElementById("sdThemeBtn");
  const sdScrollTop = document.getElementById("sdScrollTop");

  const closeSpeedDial = () => {
    if (!speedDialFab || !speedDialMenu) return;
    speedDialMenu.hidden = true;
    speedDialFab.setAttribute("aria-expanded", "false");
  };

  if (speedDialFab && speedDialMenu) {
    speedDialFab.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = speedDialMenu.hidden;
      speedDialMenu.hidden = !willOpen;
      speedDialFab.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!speedDialMenu.hidden && !e.target.closest("#speedDial")) {
        closeSpeedDial();
      }
    });
  }

  if (sdCopyEmail) {
    sdCopyEmail.addEventListener("click", () => {
      handleCopy(EMAIL, "Email");
      closeSpeedDial();
    });
  }

  if (sdThemeBtn) {
    sdThemeBtn.addEventListener("click", (e) => {
      toggleTheme(e);
      closeSpeedDial();
    });
  }

  if (sdScrollTop) {
    sdScrollTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      closeSpeedDial();
    });
  }

  /* --------------------------------------------------------------------------
     12. Scroll-Triggered Language Meter Scale Animation (Transform Only)
     -------------------------------------------------------------------------- */
  const meterFills = document.querySelectorAll(".meter-fill");
  if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
    meterFills.forEach((el) => el.classList.add("is-pending"));
    const meterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            meterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    meterFills.forEach((el) => meterObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     13. Interactive Canvas: DotField (Hero, 26px grid, 130px cursor radius)
     -------------------------------------------------------------------------- */
  const initDotField = () => {
    const canvas = document.getElementById("dotFieldCanvas");
    const hero = document.getElementById("hero");
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SPACING = 26;
    const RADIUS = 130;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = currentTheme === "light";
      const rgb = isLight ? "15, 23, 42" : "255, 255, 255";
      const baseAlpha = isLight ? 0.14 : 0.12;

      for (let y = SPACING * 0.5; y < height; y += SPACING) {
        for (let x = SPACING * 0.5; x < width; x += SPACING) {
          let r = 1.1;
          let alpha = baseAlpha;
          if (pointer.active && !prefersReducedMotion.matches) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS) {
              const t = 1 - dist / RADIUS;
              r += t * 1.9;
              alpha += t * (isLight ? 0.42 : 0.48);
            }
          }
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = 0;
    };

    const scheduleDraw = () => {
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    hero.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      scheduleDraw();
    });

    hero.addEventListener("pointerleave", () => {
      pointer.active = false;
      scheduleDraw();
    });

    const observer = new MutationObserver(scheduleDraw);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("resize", resize);
    resize();
  };

  /* --------------------------------------------------------------------------
     14. Interactive Canvas: ElectricBorder (CTA 2D Value-Noise Perimeter)
     -------------------------------------------------------------------------- */
  const initElectricBorder = () => {
    const wrap = document.getElementById("electricWrap");
    const canvas = document.getElementById("electricCanvas");
    if (!wrap || !canvas || prefersReducedMotion.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hash = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    };

    const valueNoise = (x, y) => {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);
      const a = hash(ix, iy);
      const b = hash(ix + 1, iy);
      const c = hash(ix, iy + 1);
      const d = hash(ix + 1, iy + 1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    };

    const fbm = (x, y) => 0.65 * valueNoise(x, y) + 0.35 * valueNoise(x * 2.1, y * 2.1);

    let w = 0;
    let h = 0;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.offsetWidth + 8;
      h = wrap.offsetHeight + 8;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pointOnRoundedRect = (t, pad, rw, rh, rad) => {
      const straightW = Math.max(0, rw - 2 * rad);
      const straightH = Math.max(0, rh - 2 * rad);
      const arcLen = (Math.PI * rad) / 2;
      const total = 2 * straightW + 2 * straightH + 4 * arcLen;
      let d = (t % 1) * total;

      if (d < straightW) return { x: pad + rad + d, y: pad, nx: 0, ny: -1 };
      d -= straightW;
      if (d < arcLen) {
        const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
        return { x: pad + rw - rad + Math.cos(a) * rad, y: pad + rad + Math.sin(a) * rad, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      if (d < straightH) return { x: pad + rw, y: pad + rad + d, nx: 1, ny: 0 };
      d -= straightH;
      if (d < arcLen) {
        const a = (d / arcLen) * (Math.PI / 2);
        return { x: pad + rw - rad + Math.cos(a) * rad, y: pad + rh - rad + Math.sin(a) * rad, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      if (d < straightW) return { x: pad + rw - rad - d, y: pad + rh, nx: 0, ny: 1 };
      d -= straightW;
      if (d < arcLen) {
        const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
        return { x: pad + rad + Math.cos(a) * rad, y: pad + rh - rad + Math.sin(a) * rad, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      if (d < straightH) return { x: pad, y: pad + rh - rad - d, nx: -1, ny: 0 };
      d -= straightH;
      const a = Math.PI + (d / arcLen) * (Math.PI / 2);
      return { x: pad + rad + Math.cos(a) * rad, y: pad + rad + Math.sin(a) * rad, nx: Math.cos(a), ny: Math.sin(a) };
    };

    const tick = (now) => {
      if (prefersReducedMotion.matches) {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      const time = (now - start) * 0.0014;
      ctx.clearRect(0, 0, w, h);

      const pad = 4;
      const rw = Math.max(10, w - pad * 2);
      const rh = Math.max(10, h - pad * 2);
      const steps = 68;

      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const pt = pointOnRoundedRect(t, pad, rw, rh, 6);
        const jitter = (fbm(t * 7 + time, time * 0.8) - 0.5) * 3.2;
        const px = pt.x + pt.nx * jitter;
        const py = pt.y + pt.ny * jitter;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = currentTheme === "light" ? "rgba(9, 9, 11, 0.55)" : "rgba(31, 223, 128, 0.72)";
      ctx.stroke();

      requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(tick);
  };

  /* --------------------------------------------------------------------------
     15. Interactive Canvas: ClickSpark (Global 8-Line Radial Burst)
     -------------------------------------------------------------------------- */
  const initClickSpark = () => {
    const canvas = document.getElementById("clickSparkCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sparks = [];
    const DURATION = 400;
    const RADIUS = 22;
    const COUNT = 8;
    let animating = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const strokeColor = currentTheme === "light" ? "#09090b" : "#ffffff";

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        const elapsed = now - s.start;
        if (elapsed >= DURATION) {
          sparks.splice(i, 1);
          continue;
        }
        const progress = elapsed / DURATION;
        const easeOutQuad = progress * (2 - progress);
        const startDist = easeOutQuad * RADIUS;
        const lineLen = (1 - progress) * 7;

        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = 1 - progress;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";

        for (let k = 0; k < COUNT; k += 1) {
          const angle = (Math.PI * 2 * k) / COUNT;
          const x1 = s.x + Math.cos(angle) * startDist;
          const y1 = s.y + Math.sin(angle) * startDist;
          const x2 = s.x + Math.cos(angle) * (startDist + lineLen);
          const y2 = s.y + Math.sin(angle) * (startDist + lineLen);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      if (sparks.length > 0) {
        requestAnimationFrame(render);
      } else {
        animating = false;
      }
    };

    document.addEventListener("pointerdown", (e) => {
      if (prefersReducedMotion.matches || e.button !== 0) return;
      sparks.push({ x: e.clientX, y: e.clientY, start: performance.now() });
      if (!animating) {
        animating = true;
        requestAnimationFrame(render);
      }
    });

    window.addEventListener("resize", resize);
    resize();
  };

  /* --------------------------------------------------------------------------
     16. Initialize UI & Interactive Systems
     -------------------------------------------------------------------------- */
  applyLanguage(currentLang);
  initDotField();
  initElectricBorder();
  initClickSpark();
})();
