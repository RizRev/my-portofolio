"use client";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <div className="flex flex-col gap-6">
      <div className="relative w-24 h-24">
        <div
          className="absolute inset-[-4px] rounded-full"
          style={{
            background: "linear-gradient(90deg, #6366f1, #a78bfa, #60a5fa, #34d399, #6366f1)",
            backgroundSize: "200% auto",
            animation: "shimmer-move 3s linear infinite, spin 6s linear infinite",
          }}
        />
        <div
          className="absolute inset-[-4px] rounded-full"
          style={{ background: "var(--bg-primary)", padding: "3px", borderRadius: "50%" }}
        />
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-accent-dim to-accent-glow flex items-center justify-center text-white text-2xl font-medium z-10">
          {/* Ganti dengan: <Image src="/foto.jpg" alt="Revanda" fill className="object-cover" /> */}
          RR
        </div>
      </div>

      <div className="flex items-center gap-2 w-fit">
        <span className="w-2 h-2 rounded-full bg-teal animate-pulse-ring" />
        <span className="text-xs text-teal font-mono">available for work</span>
      </div>

      <div>
        <h1 className="text-4xl font-semibold text-text-primary mb-1">
          Revanda
        </h1>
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

      <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
        Full Stack Developer dengan 3+ tahun pengalaman membangun web & mobile app
        yang scalable — dari PT Pegadaian hingga startup Prodigium.
      </p>

      <nav className="flex flex-col gap-1 mt-4" id="main-nav">
        {["About", "Experience", "Skills", "Projects"].map((item) => (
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

      <div className="flex flex-wrap gap-4 mt-4">
        {[
          { label: "GitHub", href: "https://github.com/RizRev" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/achmad-rizky-revanda" },
          { label: "Resume", href: "/cv-revanda.pdf" },
          { label: "Email", href: "mailto:rizkyrevanda@gmail.com" },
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
