"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export interface TrailEntry {
  uid: number;
  src: string;
  alt: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
}

export default function MosaicTile({ entry }: { entry: TrailEntry }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75 }}
      animate={{ opacity: 0.95, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.5, ease: "easeOut" } }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{
        position: "absolute",
        top: entry.y,
        left: entry.x,
        width: entry.width,
        height: entry.height,
        rotate: entry.rotate,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none select-none overflow-hidden rounded-[2px] shadow-[0_8px_24px_rgba(58,31,41,0.18)]"
    >
      <div className="relative h-full w-full">
        <Image
          src={entry.src}
          alt={entry.alt}
          fill
          sizes="200px"
          className="object-cover"
          style={{ filter: "grayscale(1) contrast(1.15) brightness(1.08)" }}
        />
        {/* Pink duotone wash */}
        <div className="absolute inset-0" style={{ backgroundColor: "#A95F7B", mixBlendMode: "color" }} />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "#F4DCE5", mixBlendMode: "soft-light", opacity: 0.5 }}
        />
        {/* Halftone dot-matrix overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-radial-gradient(circle at center, rgba(58,31,41,0.65) 0 1px, transparent 1.1px 3.4px)",
            backgroundSize: "4px 4px",
            mixBlendMode: "multiply",
          }}
        />
        {/* Faint grain */}
        <div className="absolute inset-0 opacity-25" style={{ mixBlendMode: "overlay" }}>
          <svg width="100%" height="100%">
            <filter id={`grain-${entry.uid}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#grain-${entry.uid})`} />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
