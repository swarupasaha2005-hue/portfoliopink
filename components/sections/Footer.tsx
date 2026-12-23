"use client";

import { motion } from "framer-motion";
import Mascot from "@/components/Mascot";
import { contact } from "@/lib/content";

const links = [
  { label: "Email", href: `mailto:${contact.email}` },
  { label: "Calendly", href: contact.calendly },
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "X", href: contact.x },
];

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            Let&apos;s build something.
          </h2>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
        <Mascot pose="idle" className="h-20 w-20 shrink-0" />
      </div>
      <p className="mt-16 text-sm text-muted">
        © 2026 {contact.email}
      </p>
    </footer>
  );
}
