"use client";
import { motion } from "framer-motion";

type SkillGroup = {
  title: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "PHP"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vue", "Redux", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Flutter"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "NestJS", "Laravel"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "Supabase"],
  },
  {
    title: "Tools & DevOps",
    items: ["Git", "Docker", "Kafka", "Pusher", "Midtrans", "Agile", "Jira"],
  },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-16"
    >
      <h2 className="text-xs font-mono uppercase tracking-widest text-text-tertiary mb-6 lg:hidden">
        Skills
      </h2>

      <div className="flex flex-col gap-5">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid grid-cols-1 gap-2 sm:grid-cols-8 sm:gap-4"
          >
            <h3 className="text-[11px] font-mono uppercase tracking-wide text-text-tertiary sm:col-span-2 sm:mt-1">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-1.5 sm:col-span-6">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="tech-tag">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
