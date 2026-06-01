export default function Footer() {
  return (
    <footer className="mt-8 pb-8 text-[11px] font-mono text-text-tertiary leading-relaxed">
      <p>
        Built with{" "}
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          Next.js
        </a>
        {" · "}
        <a
          href="https://tailwindcss.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          Tailwind CSS
        </a>
        {" · "}
        <a
          href="https://www.framer.com/motion/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          Framer Motion
        </a>
      </p>
      <p className="mt-1">
        Design inspired by{" "}
        <a
          href="https://brittanychiang.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          brittanychiang.com
        </a>
        {" · © "}
        {new Date().getFullYear()} Achmad Rizky Revanda
      </p>
    </footer>
  );
}
