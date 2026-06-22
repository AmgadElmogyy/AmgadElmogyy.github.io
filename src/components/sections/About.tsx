"use client";

import { motion } from "framer-motion";
import { GraduationCap, Cpu, HeartPulse, Code2 } from "lucide-react";

const highlights = [
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: "CS Graduate",
    desc: "Arab Open University — specializing in software engineering and AI.",
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "AI / ML Focus",
    desc: "Building models with Python, scikit-learn, and TensorFlow for real-world problems.",
  },
  {
    icon: <HeartPulse className="w-5 h-5" />,
    title: "Healthcare AI",
    desc: "Creator of Chest Insight — AI diagnostic system achieving 76–87% AUC on chest X-rays.",
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Full-Stack Vision",
    desc: "Turning models into products with Flutter, Flask APIs, and Firebase backends.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono text-sm tracking-widest" style={{ color: "var(--primary)" }}>
              01. ABOUT ME
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
              Turning Data Into<br />
              <span style={{ color: "var(--primary)" }}>Impact</span>
            </h2>
            <p className="leading-relaxed mb-5 text-base" style={{ color: "var(--muted)" }}>
              I&apos;m a Computer Science graduate from Arab Open University, deeply passionate about bridging the gap between raw data and meaningful real-world solutions.
            </p>
            <p className="leading-relaxed text-base" style={{ color: "var(--muted)" }}>
              I built <span style={{ color: "var(--primary)", fontWeight: 600 }}>Chest Insight</span>, an AI-powered X-ray diagnostic assistant that combines a DenseNet121 model with a Flutter mobile app — achieving up to 87% AUC and reducing diagnostic time for doctors.
            </p>
          </motion.div>

          {/* Right – Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-5 rounded-2xl transition-all hover:scale-[1.02]"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: "var(--surface)", color: "var(--primary)" }}
                >
                  {item.icon}
                </div>
                <h3 className="font-semibold mb-1 text-sm">{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
