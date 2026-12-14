"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/content";

export default function Skills() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <h2 className="mb-10 font-display text-sm uppercase tracking-widest text-muted">
        Skills
      </h2>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3">
        {skills.map((group, i) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <h3 className="mb-3 font-display text-lg tracking-tight">{group.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line/20 px-3 py-1 text-sm text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
