"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <h2 className="mb-10 font-display text-sm uppercase tracking-widest text-muted">
        Experience
      </h2>
      <div>
        {experience.map((item, i) => (
          <motion.div
            key={item.org}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col gap-1 border-b border-line/15 py-6 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <div>
              <h3 className="font-display text-2xl tracking-tight">{item.org}</h3>
              <p className="text-muted">{item.role}</p>
            </div>
            <span className="text-sm uppercase tracking-wide text-muted">{item.period}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
