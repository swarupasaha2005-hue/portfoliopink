"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/content";

export default function Education() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <h2 className="mb-10 font-display text-sm uppercase tracking-widest text-muted">
        Education
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
      >
        <div>
          <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
            {education.school}
          </h3>
          <p className="mt-1 text-muted">
            {education.degree} · {education.detail}
          </p>
        </div>
        <span className="text-sm uppercase tracking-wide text-muted">{education.period}</span>
      </motion.div>
    </section>
  );
}
