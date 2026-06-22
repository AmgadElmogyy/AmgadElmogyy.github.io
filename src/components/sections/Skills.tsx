"use client";

import { motion } from "framer-motion";
import { Database, Code2, Layers } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Data & AI",
      icon: <Database className="w-6 h-6" />,
      skills: ["Python", "SQL", "Excel", "Machine Learning", "Deep Learning", "Pandas", "NumPy"],
    },
    {
      title: "Development",
      icon: <Code2 className="w-6 h-6" />,
      skills: ["HTML / CSS / JS", "Java (OOP)", "Dart", "TypeScript"],
    },
    {
      title: "Frameworks & Tools",
      icon: <Layers className="w-6 h-6" />,
      skills: ["Flask", "Flutter", "Firebase", "Git", "scikit-learn", "TensorFlow"],
    },
  ];

  return (
    <section id="skills" className="py-24" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm tracking-widest" style={{ color: "var(--primary)" }}>
            02. TECHNICAL ARSENAL
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Tools That Power My Work</h2>
          <p className="max-w-2xl mx-auto" style={{ color: "var(--muted)" }}>
            Technologies I use to analyze data, build models, and ship products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="p-8 rounded-2xl transition-all hover:scale-[1.02] glass-card neon-glow group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                style={{ background: "var(--surface-raised)", color: "var(--primary)" }}
              >
                {category.icon}
              </div>
              <h3 className="text-lg font-bold mb-5">{category.title}</h3>
              <ul className="space-y-2.5">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--muted)" }}>
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--primary)" }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
