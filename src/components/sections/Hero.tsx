"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

const roles = [
  "Data Analyst",
  "AI/ML Enthusiast",
  "Flutter Developer",
  "Problem Solver",
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // New preloader: signature 1.1s + stays 0.7s + evaporates 0.8s
    // Start typewriter right as it starts evaporating (1.8s)
    const startDelay = setTimeout(() => setHasStarted(true), 1800);
    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const timeout = setTimeout(() => {
      const fullText = roles[currentRole];

      if (!isDeleting) {
        setDisplayed(fullText.slice(0, displayed.length + 1));
        if (displayed.length === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayed(fullText.slice(0, displayed.length - 1));
        if (displayed.length === 0) {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : 80);


    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentRole, hasStarted]);

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Gradient blob */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--primary) 0%, var(--accent) 100%)" }}
      />

      <div className="container mx-auto px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          {/* Left – Text */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold mb-6 tracking-widest"
                style={{ background: "var(--surface)", border: "1px solid var(--card-border)", color: "var(--primary)" }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                AVAILABLE FOR HIRE
              </motion.span>

              <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight mb-4">
                Hi, I&apos;m{" "}
                <span style={{ color: "var(--primary)" }}>Amgad</span>
                <br />
                <span className="text-3xl md:text-4xl xl:text-5xl font-normal mt-1 block" style={{ color: "var(--muted)" }}>
                  Elmogy
                </span>
              </h1>

              {/* Typewriter */}
              <div
                className="text-xl md:text-2xl font-mono mb-8 h-10 flex items-center gap-2"
                style={{ color: "var(--foreground)" }}
              >
                <span style={{ color: "var(--accent)" }}>{">"}</span>
                <span>{displayed}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-0.5 h-6 inline-block"
                  style={{ background: "var(--primary)" }}
                />
              </div>

              <p className="text-base md:text-lg leading-relaxed mb-10 max-w-lg" style={{ color: "var(--muted)" }}>
                CS graduate from Arab Open University building intelligent systems that turn raw data into real-world impact — from X-ray AI diagnostics to interactive dashboards.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                  style={{ background: "var(--primary)", color: "#fff", boxShadow: "0 0 25px rgba(79,142,247,0.35)" }}
                >
                  View My Work
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--foreground)" }}
                >
                  <Download className="w-4 h-4" />
                  Contact Me
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                {[
                  { number: "87%", label: "Best AUC Score" },
                  { number: "5+", label: "Projects Built" },
                  { number: "3+", label: "Years Learning" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{stat.number}</div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right – Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.9, duration: 0.9, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Animated ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="absolute -inset-4 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, var(--primary), var(--accent), transparent, var(--primary))",
                  padding: "2px",
                }}
              >
                <div className="w-full h-full rounded-full" style={{ background: "var(--background)" }} />
              </motion.div>

              {/* Photo */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden neon-glow" style={{ border: "3px solid var(--card-border)" }}>
                <Image
                  src="/profile.png?v=2"
                  alt="Amgad Elmogy"
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover"
                  style={{ objectPosition: "center 20%" }}
                  priority
                  unoptimized
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.3 }}
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-xs font-mono"
                style={{ background: "var(--surface)", border: "1px solid var(--card-border)" }}
              >
                <span style={{ color: "var(--accent)" }}>📊</span> Data Analyst
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
