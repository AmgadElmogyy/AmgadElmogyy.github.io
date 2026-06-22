"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2, Activity, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

function MobileCarousel({ screens, title }: { screens: string[], title: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (!scrollRef.current) return;
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If reached the end, scroll back to start, else scroll to next
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: 240, behavior: "smooth" });
        }
      }
    }, 3000); // 3 seconds per slide

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden group">
      {/* Swipeable Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pt-8 px-4 hide-scrollbar scroll-smooth"
      >
        {screens.map((screen, sIdx) => (
          <div 
            key={sIdx} 
            className="relative shrink-0 w-[220px] aspect-[9/19] rounded-[2rem] overflow-hidden snap-center neon-glow cursor-grab active:cursor-grabbing transition-transform hover:-translate-y-2"
            style={{ 
              border: "6px solid var(--surface-raised)", 
              background: "var(--surface)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.1), inset 0 0 0 2px var(--border)" // Inner phone bezel
            }}
          >
            {/* Front Camera Notch (Dynamic Island / Notch illusion) */}
            <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20 pointer-events-none">
              <div className="w-1/3 h-4 bg-[var(--surface-raised)] rounded-b-xl" />
            </div>

            <Image
              src={screen}
              alt={`${title} screen ${sIdx + 1}`}
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      {/* Fade Edges for Scroll Indication */}
      <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[var(--background)] to-transparent pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[var(--background)] to-transparent pointer-events-none" />
    </div>
  );
}

const projects = [
  {
    title: "Chest Insight",
    subtitle: "AI X-Ray Diagnostic System",
    description:
      "An intelligent X-ray diagnostic system combining DenseNet121 deep learning with a Flutter mobile app. Provides doctor feedback integration, heatmap visualization, and bilingual reports.",
    tags: ["Flutter", "Flask", "Python", "Firebase", "DenseNet121", "AI/ML"],
    metrics: [
      { label: "Best AUC Score", value: "87%" },
      { label: "Model", value: "DenseNet121" },
      { label: "Platform", value: "Android + iOS" },
    ],
    status: "Completed",
    image: null,
    mobileScreens: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=800",
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=400&h=800",
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=400&h=800",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=800",
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=400&h=800",
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=400&h=800"
    ],
    github: "https://github.com/AmgadElmogyy",
    highlight: true,
  },
  {
    title: "Frontend Portfolios",
    subtitle: "Creative Web Experiences",
    description:
      "A collection of 3 modern frontend websites showcasing creative animations, UI/UX principles, smooth page transitions, and fully responsive design.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Framer Motion"],
    metrics: [
      { label: "Sites", value: "3" },
      { label: "Stack", value: "React" },
      { label: "Focus", value: "UI/UX" },
    ],
    status: "In Progress",
    image: null,
    mobileScreens: [],
    github: "https://github.com/AmgadElmogyy",
    highlight: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm tracking-widest" style={{ color: "var(--primary)" }}>
            03. FEATURED WORK
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Projects That Matter</h2>
        </motion.div>

        {/* Projects */}
        <div className="flex flex-col gap-16">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Image / Screens Panel */}
              <div className={`${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"} w-full`}>
                {project.mobileScreens && project.mobileScreens.length > 0 ? (
                  <div className="relative w-full">
                    {/* Highlight tag */}
                    {project.highlight && (
                      <div
                        className="absolute top-0 left-4 z-10 text-xs font-mono px-3 py-1 rounded-full shadow-lg"
                        style={{ background: "var(--primary)", color: "#fff" }}
                      >
                        ★ Featured App
                      </div>
                    )}
                    <MobileCarousel screens={project.mobileScreens} title={project.title} />
                  </div>
                ) : (
                  <div
                    className="relative rounded-2xl overflow-hidden aspect-video neon-glow"
                    style={{ background: "var(--surface)", border: "1px solid var(--card-border)" }}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                        <Code2 className="w-16 h-16 opacity-20" />
                        <p className="text-sm font-mono" style={{ color: "var(--muted)" }}>Screens Coming Soon</p>
                      </div>
                    )}
                    {/* Highlight tag */}
                    {project.highlight && (
                      <div
                        className="absolute top-4 left-4 text-xs font-mono px-3 py-1 rounded-full"
                        style={{ background: "var(--primary)", color: "#fff" }}
                      >
                        ★ Featured Project
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Text Panel */}
              <div className={`${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                {/* Status */}
                <div className="flex items-center gap-2 mb-3">
                  {project.status === "Completed" ? (
                    <CheckCircle2 className="w-4 h-4" style={{ color: "var(--accent)" }} />
                  ) : (
                    <Clock className="w-4 h-4" style={{ color: "var(--primary)" }} />
                  )}
                  <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>
                    {project.status}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-1">{project.title}</h3>
                <p className="font-mono text-sm mb-4" style={{ color: "var(--primary)" }}>
                  {project.subtitle}
                </p>

                <p className="leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex gap-6 mb-6">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-bold text-lg" style={{ color: "var(--primary)" }}>{m.value}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full"
                      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                  >
                    <Code2 className="w-4 h-4" /> View Code
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
                    style={{ background: "var(--primary)", color: "#fff" }}
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
