"use client";
import { motion } from "framer-motion";
import ProjectImage from "@/components/ui/ProjectImage";

type ProjectLink = { label: string; href: string };

type Project = {
  title: string;
  category: string;
  image: string;
  icon?: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    title: "Visit North Sulawesi",
    category: "Government · Mobile",
    image: "/projects/visit-north-sulawesi.png",
    icon: "🏝️",
    description:
      "Government tourism app untuk memperkenalkan Sulawesi Utara — khususnya Bunaken — ke dunia. Menghubungkan traveler dengan tour guide & paket wisata, lengkap dengan Tinder-style swipe untuk rekomendasi lokasi.",
    tech: ["React Native", "Node.js", "PostgreSQL", "Firebase", "Midtrans", "Maps API"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.visit.northsulawesi",
      },
    ],
  },
  {
    title: "Kilapin",
    category: "Startup · Mobile",
    image: "/projects/kilapin.png",
    icon: "🧹",
    description:
      "Customer-facing app untuk pemesanan layanan cleaning. Pilih package, bayar via Midtrans, dan tracking cleaner realtime di maps. Fitur voucher, profile upload, order detail, dan chat ke cleaner via Firebase.",
    tech: ["React Native", "Node.js", "PostgreSQL", "MongoDB", "Firebase", "Midtrans"],
    links: [],
  },
  {
    title: "Kilapartner",
    category: "Startup · Mobile",
    image: "/projects/kilapartner.png",
    icon: "👷",
    description:
      "Partner-side app untuk cleaner Kilapin. Notifikasi orderan realtime via Pusher, absen via GPS, upload bukti pengerjaan, dan chat ke customer via Firebase.",
    tech: ["React Native", "Node.js", "Pusher", "Firebase", "Maps API"],
    links: [
      {
        label: "Download APK",
        href: "https://drive.google.com/file/d/1pmrl7gwZ47zM23NGBrWDEu-k9bdbpF2M/view",
      },
    ],
  },
  {
    title: "Angkasa Ticketing",
    category: "Web App",
    image: "/projects/angkasa.png",
    icon: "✈️",
    description:
      "Flight ticket booking web app dengan sistem admin untuk input ticket, pembatasan kuota, sorting, dan input data diri penumpang.",
    tech: ["React", "Redux", "Express.js", "Node.js", "Bootstrap"],
    links: [
      { label: "Demo", href: "https://caffeine-ankasa-ticketing.netlify.app" },
      { label: "Frontend", href: "https://github.com/Rdhwnzaki/FrontEnd-Ticketing-App" },
      { label: "Backend", href: "https://github.com/Rdhwnzaki/BackEnd-Ticketing-App" },
    ],
  },
  {
    title: "PeWorld",
    category: "Web App",
    image: "/projects/peworld.png",
    icon: "💼",
    description:
      "Job marketplace mempertemukan pencari kerja dengan perusahaan berdasarkan skill, pengalaman, dan portfolio. Dua role: recruiter & job seeker, dengan CV submission flow.",
    tech: ["React", "Redux", "Express.js", "Node.js", "Bootstrap"],
    links: [
      {
        label: "Demo",
        href: "https://hire-app-front-end-exploding60.vercel.app/landingPage",
      },
      { label: "Frontend", href: "https://github.com/rizkysyp/HireApp---FrontEnd" },
      { label: "Backend", href: "https://github.com/rizkysyp/hireapp-be" },
    ],
  },
  {
    title: "Recipe Apps",
    category: "Web App",
    image: "/projects/recipe.png",
    icon: "🍳",
    description:
      "Platform berbagi resep masakan — user bisa upload recipe, search resep dari sesama pengguna, dan dapat referensi memasak. Dibangun dengan Next.js dan REST backend custom.",
    tech: ["Next.js", "Redux", "Express.js", "Node.js"],
    links: [
      { label: "Demo", href: "https://magical-meringue-f7f79e.netlify.app" },
      { label: "Frontend", href: "https://github.com/RizRev/recipeApp/tree/baru" },
      { label: "Backend", href: "https://github.com/RizRev/recipeApp-Backend" },
    ],
  },
];

export default function FeaturedProjects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-16"
    >
      <h2 className="text-xs font-mono uppercase tracking-widest text-text-tertiary mb-6 lg:hidden">
        Projects
      </h2>

      <ol className="group/list flex flex-col gap-8">
        {projects.map((p) => (
          <li
            key={p.title}
            className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-4"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition lg:block lg:group-hover:bg-surface/40 lg:group-hover:border lg:group-hover:border-surface-border lg:group-hover:shadow-card" />

            <div className="z-10 sm:col-span-2">
              <ProjectImage src={p.image} alt={p.title} icon={p.icon} />
            </div>

            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-text-primary group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className="mt-0.5 text-[11px] font-mono uppercase tracking-wide text-text-tertiary">
                {p.category}
              </p>

              <p className="mt-2 text-sm leading-normal text-text-secondary">
                {p.description}
              </p>

              {p.links.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-text-tertiary hover:text-accent transition-colors"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li key={t}>
                    <span className="tech-tag">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </motion.section>
  );
}
