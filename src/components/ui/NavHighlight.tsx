"use client";
import { useEffect } from "react";

export default function NavHighlight() {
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

  return null;
}
