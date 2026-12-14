"use client";

import { motion } from "framer-motion";

type Pose = "wave" | "point" | "idle";

export default function Mascot({
  pose = "idle",
  className = "",
}: {
  pose?: Pose;
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 200 220"
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* head */}
      <circle cx="100" cy="70" r="46" fill="#ffd9a8" stroke="#141414" strokeWidth="3" />
      {/* hair */}
      <path
        d="M56 60 C56 24 144 24 144 60 C144 40 120 28 100 28 C80 28 56 40 56 60 Z"
        fill="#141414"
      />
      {/* eyes */}
      <circle cx="84" cy="72" r="4" fill="#141414" />
      <circle cx="116" cy="72" r="4" fill="#141414" />
      {/* smile */}
      <path d="M86 88 Q100 100 114 88" stroke="#141414" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* body */}
      <rect x="62" y="116" width="76" height="80" rx="18" fill="#ff5a1f" stroke="#141414" strokeWidth="3" />

      {pose === "wave" && (
        <motion.g
          animate={{ rotate: [0, 20, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
          style={{ originX: "148px", originY: "126px" }}
        >
          <rect
            x="138"
            y="110"
            width="18"
            height="54"
            rx="9"
            fill="#ffd9a8"
            stroke="#141414"
            strokeWidth="3"
          />
        </motion.g>
      )}

      {pose === "point" && (
        <rect
          x="138"
          y="130"
          width="56"
          height="16"
          rx="8"
          fill="#ffd9a8"
          stroke="#141414"
          strokeWidth="3"
        />
      )}

      {pose === "idle" && (
        <>
          <rect x="44" y="130" width="18" height="48" rx="9" fill="#ffd9a8" stroke="#141414" strokeWidth="3" />
          <rect x="138" y="130" width="18" height="48" rx="9" fill="#ffd9a8" stroke="#141414" strokeWidth="3" />
        </>
      )}
    </motion.svg>
  );
}
