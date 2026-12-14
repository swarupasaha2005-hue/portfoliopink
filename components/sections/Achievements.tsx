"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/content";

export default function Achievements() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <h2 className="mb-10 font-display text-sm uppercase tracking-widest text-muted">
        Achievements
      </h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="flex items-start gap-3 border-b border-line/15 pb-4"
          >
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="font-display text-lg tracking-tight">{item}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
