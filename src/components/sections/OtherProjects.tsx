"use client";
import { motion } from "framer-motion";

type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
};

const projects: Project[] = [
  {
    title: "Prima",
    description:
      "Service Operation tool internal Pegadaian — patching data DB, authorization request, user/role management. Koneksi multi-DB (MySQL, DB2, PostgreSQL) via Micro Frontend.",
    tech: ["React", "Node.js", "Micro Frontend"],
  },
  {
    title: "Dearis",
    description:
      "Inventory tracking laptop seluruh karyawan Pegadaian dengan barcode generator, notifikasi email SMTP berdasarkan masa sewa, dan input data via Excel.",
    tech: ["React", "Node.js", "PostgreSQL", "SMTP"],
  },
  {
    title: "Promise",
    description:
      "Risk Loan Management System — pemetaan 600.000+ kontrak kredit base on kolektabilitas di Maps se-Indonesia, pencarian kredit, dan klaim asuransi.",
    tech: ["React", "Node.js", "Maps API", "SSO"],
  },
  {
    title: "iLeads",
    description:
      "Learning Management System Pegadaian untuk pencapaian KPI karyawan. Kuis & learning, integrasi G-Cash/E-Money, terhubung dengan Qubisa, media library, dan report.",
    tech: ["React", "Node.js"],
  },
  {
    title: "Perisai",
    description:
      "Tunggalisasi data Pegadaian dengan auditrail untuk mitigasi fraud / penggandaan data. Suspect detection, role & user management.",
    tech: ["React", "Node.js"],
  },
  {
    title: "Telegram Apps",
    description:
      "Realtime chat clone Telegram dengan Socket.IO push messaging + user authentication.",
    tech: ["React", "Redux", "Socket.IO", "Express.js"],
  },
  {
    title: "Blanja Apps",
    description:
      "E-commerce pakaian dengan dua role (customer & seller), pagination, upload gambar via Multer, cart, dan order flow.",
    tech: ["React", "Redux", "Express.js", "Bootstrap"],
    href: "https://react-rizrev.vercel.app",
  },
  {
    title: "Book Finder",
    description:
      "Web search book judul via Google Books public API, dengan fitur favorite yang persist ke backend Express + PostgreSQL.",
    tech: ["React", "Express.js", "PostgreSQL"],
    href: "https://dreamy-mermaid-f50f65.netlify.app",
  },
];

export default function OtherProjects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-16"
    >
      <h3 className="text-xs font-mono uppercase tracking-widest text-text-tertiary mb-6">
        Other Noteworthy Projects
      </h3>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.title}>
            <ProjectCard {...p} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProjectCard({ title, description, tech, href }: Project) {
  const isLink = Boolean(href);
  const Wrapper: React.ElementType = isLink ? "a" : "div";
  const linkProps = isLink
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className="card group flex h-full flex-col gap-2 p-4 transition-all hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-text-primary group-hover:text-accent transition-colors">
          {title}
        </h4>
        {isLink && (
          <span className="text-text-tertiary group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all">
            ↗
          </span>
        )}
      </div>
      <p className="text-xs leading-relaxed text-text-secondary">{description}</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <li key={t}>
            <span className="text-[10px] font-mono text-text-tertiary">{t}</span>
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}
