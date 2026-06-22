"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "amgadelmougy@gmail.com",
    href: "mailto:amgadelmougy@gmail.com",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: "01279255304",
    href: "tel:+201279255304",
  },
  {
    icon: <LinkedinIcon className="w-5 h-5" />,
    label: "LinkedIn",
    value: "amgad-elmogy",
    href: "https://www.linkedin.com/in/amgad-elmogy",
  },
  {
    icon: <GithubIcon className="w-5 h-5" />,
    label: "GitHub",
    value: "AmgadElmogyy",
    href: "https://github.com/AmgadElmogyy",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <span className="font-mono text-sm tracking-widest" style={{ color: "var(--primary)" }}>
              04. GET IN TOUCH
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Let&apos;s Connect</h2>
            <p className="max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
              Whether you have a question, a project proposal, or just want to say hi — I&apos;ll try my best to get back to you!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info, idx) => (
              <motion.a
                key={idx}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-5 p-5 rounded-2xl transition-all group glass-card"
              >
                <div
                  className="p-3 rounded-xl transition-colors shrink-0"
                  style={{ background: "var(--surface-raised)", color: "var(--primary)" }}
                >
                  {info.icon}
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-xs mb-0.5 font-mono" style={{ color: "var(--muted)" }}>{info.label}</p>
                  <p className="font-semibold text-sm truncate">{info.value}</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--primary)" }}
                />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
