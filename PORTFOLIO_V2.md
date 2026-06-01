# Portfolio V2 — Revanda
> Inspired by brittanychiang.com · Dark + Purple/Violet accent · Next.js + Tailwind + Framer Motion

---

## 🗺️ Roadmap Overview

| Phase | Fokus | Est. Total |
|-------|-------|------------|
| ✅ 1 | Setup & Fondasi | ~2.5 jam |
| 🔄 2 | Hero & About | ~3 jam |
| ⏳ 3 | Experience & Skills | ~2 jam |
| ⏳ 4 | Projects & Polish | ~5 jam |

---

## ✅ PHASE 1 — Setup & Fondasi

### Task 1.1 — Install dependencies
```bash
npm install framer-motion react-type-animation
```

### Task 1.2 — Replace tailwind.config.ts
Ganti seluruh isi `tailwind.config.ts` di root project dengan ini:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f172a",
          light: "#1e293b",
          lighter: "#2d3748",
        },
        accent: {
          DEFAULT: "#a78bfa",
          dim: "#7c3aed",
          bright: "#c4b5fd",
          glow: "#6366f1",
        },
        teal: {
          DEFAULT: "#2dd4bf",
          dim: "#0f766e",
          bright: "#99f6e4",
        },
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          tertiary: "#475569",
          accent: "#a78bfa",
        },
        surface: {
          DEFAULT: "#1e293b",
          hover: "#263348",
          border: "#2d3748",
          "border-hover": "#a78bfa",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "shimmer": "linear-gradient(90deg, #6366f1, #a78bfa, #60a5fa, #34d399, #a78bfa, #6366f1)",
        "card-gradient": "linear-gradient(135deg, rgba(167,139,250,0.05), rgba(96,165,250,0.03))",
      },
      backgroundSize: {
        "200": "200% auto",
        "300": "300% auto",
      },
      boxShadow: {
        "glow-sm": "0 0 12px 2px rgba(99, 66, 245, 0.25)",
        "glow-md": "0 0 24px 4px rgba(99, 66, 245, 0.35)",
        "glow-lg": "0 0 40px 8px rgba(99, 66, 245, 0.45)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6)",
      },
      animation: {
        "shimmer": "shimmer-move 3s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "spin-reverse": "spin-reverse 6s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "blink": "blink 1s step-end infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
      keyframes: {
        "shimmer-move": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "spin-reverse": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(-360deg)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.5" },
          "50%": { transform: "scale(1.08)", opacity: "1" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 12px 2px rgba(99, 66, 245, 0.3)" },
          "50%": { boxShadow: "0 0 28px 8px rgba(99, 66, 245, 0.6)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

### Task 1.3 — Replace globals.css
Ganti seluruh isi `src/app/globals.css` dengan ini:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-primary: #0f172a;
  --bg-surface: #1e293b;
  --bg-surface-hover: #263348;
  --bg-border: #2d3748;
  --bg-border-hover: #a78bfa;
  --text-primary: #e2e8f0;
  --text-secondary: #94a3b8;
  --text-tertiary: #475569;
  --accent: #a78bfa;
  --accent-dim: #7c3aed;
  --accent-bright: #c4b5fd;
  --accent-glow: #6366f1;
  --teal: #2dd4bf;
  --gradient-shimmer: linear-gradient(90deg, #6366f1, #a78bfa, #60a5fa, #34d399, #a78bfa, #6366f1);
  --shadow-glow-sm: 0 0 12px 2px rgba(99, 66, 245, 0.25);
  --shadow-glow-md: 0 0 24px 4px rgba(99, 66, 245, 0.35);
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 600ms cubic-bezier(0.4, 0, 0.2, 1);
}

* { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--bg-border) var(--bg-primary);
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-primary); }
::-webkit-scrollbar-thumb { background: var(--bg-border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent-dim); }

body {
  background-color: var(--bg-primary);
  color: var(--text-secondary);
  font-family: "Inter", system-ui, sans-serif;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

::selection {
  background: rgba(167, 139, 250, 0.3);
  color: var(--text-primary);
}

h1, h2, h3, h4, h5, h6 {
  color: var(--text-primary);
  font-weight: 500;
  line-height: 1.2;
}

a {
  color: var(--accent);
  text-decoration: none;
  transition: color var(--transition-fast);
}
a:hover { color: var(--accent-bright); }

@layer utilities {
  .text-shimmer {
    background: var(--gradient-shimmer);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer-move 3s linear infinite;
  }
  .shimmer-bar {
    background: var(--gradient-shimmer);
    background-size: 200% auto;
    animation: shimmer-move 2.5s linear infinite;
  }
  .card {
    background: var(--bg-surface);
    border: 0.5px solid var(--bg-border);
    border-radius: 14px;
    transition: all var(--transition-base);
  }
  .card:hover {
    border-color: var(--bg-border-hover);
    background: var(--bg-surface-hover);
  }
  .tech-tag {
    font-size: 0.7rem;
    font-family: "JetBrains Mono", monospace;
    color: var(--accent);
    background: rgba(167, 139, 250, 0.1);
    border: 0.5px solid rgba(167, 139, 250, 0.25);
    border-radius: 9999px;
    padding: 3px 10px;
    transition: all var(--transition-fast);
  }
  .text-balance { text-wrap: balance; }
}

@keyframes shimmer-move {
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
@keyframes pulse-ring {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50%       { transform: scale(1.08); opacity: 1; }
}
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 12px 2px rgba(99, 66, 245, 0.3); }
  50%       { box-shadow: 0 0 28px 8px rgba(99, 66, 245, 0.6); }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes orbit {
  from { transform: rotate(0deg) translateX(52px) rotate(0deg); }
  to   { transform: rotate(360deg) translateX(52px) rotate(-360deg); }
}
```

### Task 1.4 — Update layout.tsx (tambah font)
Di `src/app/layout.tsx`, update import font:

```tsx
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

### ✅ Verifikasi Phase 1
Jalankan dev server dan test:
```bash
npm run dev
```
Tambah `className="text-shimmer text-4xl font-medium"` ke elemen apapun di `page.tsx`. Kalau gradient bergerak = setup berhasil ✅

---

## 🔄 PHASE 2 — Hero & About

### Task 2.1 — Buat struktur folder components
```bash
mkdir -p src/components/sections
mkdir -p src/components/ui
mkdir -p src/components/layout
```

### Task 2.2 — Spotlight cursor effect
Buat file `src/components/ui/Spotlight.tsx`:

```tsx
"use client";
import { useEffect } from "react";

export default function Spotlight() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 66, 245, 0.06), transparent 40%)`,
      }}
    />
  );
}
```

### Task 2.3 — Layout dua kolom (signature brittany)
Buat file `src/components/layout/MainLayout.tsx`:

```tsx
"use client";
import { ReactNode } from "react";

interface Props {
  left: ReactNode;
  right: ReactNode;
}

export default function MainLayout({ left, right }: Props) {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24">
      <div className="lg:flex lg:gap-4">
        {/* LEFT — sticky panel */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          {left}
        </header>

        {/* RIGHT — scrollable content */}
        <main className="pt-24 lg:w-1/2 lg:py-24">
          {right}
        </main>
      </div>
    </div>
  );
}
```

### Task 2.4 — Hero section (left panel)
Buat file `src/components/sections/Hero.tsx`:

```tsx
"use client";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col gap-6">
      {/* Avatar dengan spinning ring */}
      <div className="relative w-24 h-24">
        {/* Spinning gradient ring */}
        <div
          className="absolute inset-[-4px] rounded-full animate-spin-slow"
          style={{
            background: "linear-gradient(90deg, #6366f1, #a78bfa, #60a5fa, #34d399, #6366f1)",
            backgroundSize: "200% auto",
            animation: "shimmer-move 3s linear infinite, spin 6s linear infinite",
          }}
        />
        {/* Inner mask */}
        <div className="absolute inset-[-4px] rounded-full"
          style={{ background: "var(--bg-primary)", padding: "3px", borderRadius: "50%" }}
        />
        {/* Photo / placeholder */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-accent-dim to-accent-glow flex items-center justify-center text-white text-2xl font-medium z-10">
          {/* Ganti dengan: <Image src="/foto.jpg" alt="Revanda" fill className="object-cover" /> */}
          RR
        </div>
      </div>

      {/* Available badge */}
      <div className="flex items-center gap-2 w-fit">
        <span className="w-2 h-2 rounded-full bg-teal animate-pulse-ring" />
        <span className="text-xs text-teal font-mono">available for work</span>
      </div>

      {/* Nama */}
      <div>
        <h1 className="text-4xl font-semibold text-text-primary mb-1">
          Revanda
        </h1>
        {/* Typewriter role */}
        <h2 className="text-lg text-text-secondary font-medium">
          Building{" "}
          <TypeAnimation
            sequence={[
              "Web Apps", 2000,
              "Mobile Apps", 2000,
              "REST APIs", 2000,
              "CI/CD Pipelines", 2000,
              "Full Stack Solutions", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-accent"
          />
        </h2>
      </div>

      {/* Tagline */}
      <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
        Full Stack Developer dengan 3+ tahun pengalaman membangun web & mobile app
        yang scalable — dari PT Pegadaian hingga startup Prodigium.
      </p>

      {/* Nav links (scroll highlight di Task 2.6) */}
      <nav className="flex flex-col gap-1 mt-4" id="main-nav">
        {["About", "Experience", "Projects"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="group flex items-center gap-3 py-1 text-xs font-mono uppercase tracking-widest text-text-tertiary hover:text-text-primary transition-all duration-300"
          >
            <span className="h-px w-8 bg-text-tertiary group-hover:w-16 group-hover:bg-text-primary transition-all duration-300" />
            {item}
          </a>
        ))}
      </nav>

      {/* Social links */}
      <div className="flex gap-4 mt-4">
        {[
          { label: "GitHub", href: "https://github.com/RizRev" },
          { label: "LinkedIn", href: "#" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-tertiary hover:text-accent transition-colors duration-200 font-mono"
          >
            {label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
```

### Task 2.5 — About section (right panel)
Buat file `src/components/sections/About.tsx`:

```tsx
"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-16"
    >
      <h2 className="text-xs font-mono uppercase tracking-widest text-text-tertiary mb-6 lg:hidden">
        About
      </h2>
      <div className="flex flex-col gap-4 text-text-secondary text-sm leading-relaxed">
        <p>
          Saya seorang Full Stack Developer dengan pengalaman lebih dari 3 tahun dalam
          membangun produk digital yang scalable dan user-friendly. Saya percaya bahwa
          kode yang baik bukan hanya yang bekerja, tapi yang mudah dibaca dan dirawat.
        </p>
        <p>
          Sebelumnya saya berkontribusi di{" "}
          <span className="text-accent">PT Pegadaian</span>, membangun solusi digital
          untuk salah satu BUMN terbesar di Indonesia. Pengalaman itu mengajarkan saya
          pentingnya reliability, security, dan performance di skala besar.
        </p>
        <p>
          Saya juga pernah menjadi bagian dari tim engineering di{" "}
          <span className="text-accent">Prodigium</span>, startup yang bergerak di bidang
          logistik — mengerjakan Kilapin dan Kilapartner dari awal hingga production.
        </p>
        <p>
          Di luar pekerjaan, saya aktif mengembangkan side project dan terus belajar
          teknologi baru. Saat ini saya terbuka untuk peran{" "}
          <span className="text-text-primary font-medium">Senior Full Stack Developer</span>{" "}
          di perusahaan yang menghargai kualitas dan pertumbuhan.
        </p>
      </div>
    </motion.section>
  );
}
```

### Task 2.6 — Nav highlight on scroll
Tambahkan ke `src/app/page.tsx` atau layout:

```tsx
"use client";
import { useEffect } from "react";

// Pasang di dalam component
useEffect(() => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("#main-nav a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("text-text-primary", isActive);
            link.classList.toggle("text-text-tertiary", !isActive);
          });
        }
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
  return () => observer.disconnect();
}, []);
```

### Task 2.7 — Sambungkan semua di page.tsx
Ganti `src/app/page.tsx` dengan:

```tsx
import Spotlight from "@/components/ui/Spotlight";
import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <>
      <Spotlight />
      <MainLayout
        left={<Hero />}
        right={
          <>
            <About />
            {/* Phase 3 & 4: tambah Experience, Projects, dll di sini */}
          </>
        }
      />
    </>
  );
}
```

### ✅ Verifikasi Phase 2
- [ ] Spotlight ikutin cursor saat mouse digerakin
- [ ] Layout dua kolom muncul di desktop, single di mobile
- [ ] Typewriter berjalan di hero
- [ ] Nav links highlight saat scroll

---

## ⏳ PHASE 3 — Experience & Skills

> Akan diupdate setelah Phase 2 selesai.
> Fokus: Experience timeline (Pegadaian + Prodigium) + Tech stack tags + Download CV button

---

## ⏳ PHASE 4 — Projects & Polish

> Akan diupdate setelah Phase 3 selesai.
> Fokus: Featured project cards + Scroll animations global + Mobile responsive + SEO + Deploy

---

## 📝 Catatan

- **Foto**: taruh di `public/foto.jpg` lalu uncomment baris Image di Hero.tsx
- **CV**: taruh di `public/cv-revanda.pdf` untuk link download CV
- **LinkedIn URL**: update di Hero.tsx bagian social links
- **Warna accent**: semua pakai `var(--accent)` atau class `text-accent` — gampang diganti global
- **Font**: Inter (body) + JetBrains Mono (code/tag/nav) — sudah include via Google Fonts

## 🔗 Referensi
- Inspirasi: [brittanychiang.com](https://brittanychiang.com)
- Framer Motion docs: [framer.com/motion](https://www.framer.com/motion/)
- React Type Animation: [npmjs.com/package/react-type-animation](https://www.npmjs.com/package/react-type-animation)
