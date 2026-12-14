"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ProjectCard({
  name,
  description,
  tag,
  index,
}: {
  name: string;
  description: string;
  tag: string;
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-baseline justify-between gap-6 border-b border-line/15 py-8 cursor-pointer"
    >
      <div>
        <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">
          {name}
        </h3>
        <p className="mt-2 text-muted">{description}</p>
      </div>
      <span className="shrink-0 text-sm uppercase tracking-wide text-muted">{tag}</span>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          style={{ left: coords.x, top: coords.y }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 flex h-28 w-40 items-center justify-center rounded-xl bg-accent text-background text-sm font-medium shadow-lg"
        >
          View project
        </motion.div>
      )}
    </motion.div>
  );
}
