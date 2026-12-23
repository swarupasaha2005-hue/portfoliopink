"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const GRAIN_SEEDS = [1, 7, 23, 41];

export default function ProjectCardLarge({
  name,
  tag,
  image,
  repoUrl,
  index,
}: {
  name: string;
  tag: string;
  image: string;
  repoUrl: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
    >
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-sm bg-black"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-[filter] duration-500 ease-out group-hover:[filter:grayscale(1)_contrast(1.7)_brightness(1.2)]"
        />

        {/* Rolling scanlines, fade in + drift on hover */}
        <div
          className="animate-scanline-scroll pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0 1px, transparent 1px 3px)",
            mixBlendMode: "multiply",
          }}
        />

        {/* Flickering static — four noise layers cycling in sequence */}
        <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 ease-out group-hover:opacity-80">
          {GRAIN_SEEDS.map((seed, i) => (
            <svg
              key={seed}
              className="animate-grain-flicker absolute inset-0 h-full w-full"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <filter id={`project-grain-${name}-${seed}`}>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="1.1"
                  numOctaves="2"
                  seed={seed}
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter={`url(#project-grain-${name}-${seed})`} />
            </svg>
          ))}
        </div>

        {/* Vignette, fades in on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-90"
          style={{
            background: "radial-gradient(circle, transparent 35%, rgba(0,0,0,0.65) 100%)",
          }}
        />
      </a>
      <div className="mt-4 flex items-baseline gap-3">
        <h3 className="font-display text-2xl tracking-tight text-[#3a1f29] sm:text-3xl">
          {name}
        </h3>
        <span className="text-[10px] uppercase tracking-[0.18em] text-[#A95F7B]">{tag}</span>
      </div>
    </motion.div>
  );
}
