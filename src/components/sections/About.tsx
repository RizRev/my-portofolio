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
