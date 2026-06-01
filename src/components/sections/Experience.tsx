"use client";
import { motion } from "framer-motion";

type Experience = {
  period: string;
  role: string;
  company: string;
  type: string;
  description: string;
  bullets: string[];
  tech: string[];
  apps?: string[];
};

const experiences: Experience[] = [
  {
    period: "2022 — Present",
    role: "Full Stack Web & Mobile Developer",
    company: "PT Pegadaian",
    type: "BUMN · Contract",
    description:
      "Mengembangkan, memelihara, dan meng-upgrade berbagai support apps internal untuk salah satu BUMN terbesar di Indonesia. Membangun aplikasi mulai dari risk loan management hingga learning management.",
    bullets: [
      "Memetakan 600.000+ kontrak kredit berdasarkan kolektabilitas se-Indonesia di atas Maps (Promise)",
      "Inventaris tracking laptop seluruh karyawan dengan barcode generator + email notification SMTP (Dearis)",
      "Learning Management System terintegrasi Qubisa untuk pencapaian KPI karyawan (iLeads)",
      "Tunggalisasi data + auditrail untuk mitigasi risiko fraud / duplikasi (Perisai)",
      "Service Operation tools dengan koneksi multi-DB (MySQL, DB2, PostgreSQL) + Micro Frontend (Prima)",
    ],
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "DB2",
      "Micro Frontend",
      "Maps API",
      "SSO",
    ],
    apps: ["Prima", "Dearis", "Promise", "iLeads", "Perisai"],
  },
  {
    period: "2021 — 2022",
    role: "Full Stack Developer",
    company: "Prodigium",
    type: "Start-Up",
    description:
      "Membangun produk mobile dan web untuk startup di bidang layanan & logistik. Fokus pada realtime tracking, payment integration, dan komunikasi customer ↔ mitra.",
    bullets: [
      "Membangun Kilapin (customer) & Kilapartner (mitra) cleaning service app dari nol hingga production",
      "Realtime tracking cleaner di maps via Gmaps API + Pusher",
      "Payment integration dengan Midtrans + sistem voucher",
      "Realtime chat customer ↔ cleaner via Firebase",
      "Visit North Sulawesi — government tourism app, live di Google Play Store",
    ],
    tech: [
      "React Native",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Pusher",
      "Midtrans",
      "Gmaps API",
    ],
    apps: ["Kilapin", "Kilapartner", "Visit North Sulawesi"],
  },
  {
    period: "2020 — 2021",
    role: "Intern — Technology and Innovation",
    company: "Pertamina Upstream Research",
    type: "Internship",
    description:
      "Penelitian dan pengembangan seismic data processing menggunakan cloud-based web processing dengan Python.",
    bullets: [
      "Meningkatkan resolusi seismic image dengan teknik bandwidth widening",
      "Web-based seismic data processing dengan Python di cloud computing",
    ],
    tech: ["Python", "Cloud Computing", "Seismic Processing"],
  },
];

export default function Experience() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-16"
    >
      <h2 className="text-xs font-mono uppercase tracking-widest text-text-tertiary mb-6 lg:hidden">
        Experience
      </h2>

      <ol className="group/list flex flex-col gap-6">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="group relative grid gap-3 pb-1 transition-all sm:grid-cols-8 sm:gap-4"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition lg:block lg:group-hover:bg-surface/40 lg:group-hover:border lg:group-hover:border-surface-border lg:group-hover:shadow-card" />

            <header className="z-10 mb-1 mt-1 text-[11px] font-mono uppercase tracking-wide text-text-tertiary sm:col-span-2">
              {exp.period}
            </header>

            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-text-primary">
                {exp.role}
                <span className="text-text-tertiary"> · </span>
                <span className="text-accent">{exp.company}</span>
              </h3>
              <p className="mt-0.5 text-[11px] font-mono uppercase tracking-wide text-text-tertiary">
                {exp.type}
              </p>

              <p className="mt-3 text-sm leading-normal text-text-secondary">
                {exp.description}
              </p>

              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-text-secondary">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-2 leading-relaxed">
                    <span className="mt-2 text-accent text-[8px]">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {exp.apps && exp.apps.length > 0 && (
                <p className="mt-3 text-xs font-mono text-text-tertiary">
                  Applications:{" "}
                  <span className="text-text-secondary">{exp.apps.join(", ")}</span>
                </p>
              )}

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <li key={t}>
                    <span className="tech-tag">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <a
          href="/cv-revanda.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-text-primary hover:text-accent transition-colors"
        >
          <span className="border-b border-text-tertiary group-hover:border-accent transition-colors">
            View Full Resume
          </span>
          <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </motion.section>
  );
}
