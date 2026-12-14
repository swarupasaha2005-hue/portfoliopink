"use client";

import { motion } from "framer-motion";
import Mascot from "@/components/Mascot";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 className="mb-6 font-display text-sm uppercase tracking-widest text-muted">
            About
          </h2>
          <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
            {about.body}
          </p>
        </motion.div>
        <Mascot pose="point" className="h-24 w-24 shrink-0 sm:h-32 sm:w-32" />
      </div>
    </section>
  );
}
