"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useMotionValue } from "framer-motion";
import { heroTiles } from "@/lib/heroImages";
import MosaicTile, { type TrailEntry } from "./MosaicTile";
import CursorDot from "./CursorDot";

const SPAWN_DISTANCE = 90; // px between successive image spawns along the cursor path
const MAX_TRAIL = heroTiles.length;

export default function FloatingMosaic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [trail, setTrail] = useState<TrailEntry[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lastSpawnRef = useRef<{ x: number; y: number } | null>(null);
  const indexRef = useRef(0);
  const uidRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  function spawnAt(x: number, y: number) {
    const tile = heroTiles[indexRef.current % heroTiles.length];
    indexRef.current += 1;

    const jitter = () => (Math.random() - 0.5) * 2;
    const entry: TrailEntry = {
      uid: uidRef.current++,
      src: tile.src,
      alt: tile.alt,
      x,
      y,
      width: tile.width * (0.9 + Math.random() * 0.2),
      height: tile.height * (0.9 + Math.random() * 0.2),
      rotate: tile.rotate + jitter() * 6,
    };

    setTrail((prev) => [...prev, entry].slice(-MAX_TRAIL));
  }

  function handlePoint(clientX: number, clientY: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    cursorX.set(x);
    cursorY.set(y);
    setCursorVisible(true);

    if (reducedMotion) return;

    const last = lastSpawnRef.current;
    if (!last || Math.hypot(x - last.x, y - last.y) > SPAWN_DISTANCE) {
      spawnAt(x, y);
      lastSpawnRef.current = { x, y };
    }
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 cursor-none"
      onMouseMove={(e) => handlePoint(e.clientX, e.clientY)}
      onMouseLeave={() => {
        setCursorVisible(false);
        lastSpawnRef.current = null;
        setTrail([]);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) handlePoint(touch.clientX, touch.clientY);
      }}
      onTouchEnd={() => {
        lastSpawnRef.current = null;
      }}
    >
      <AnimatePresence>
        {trail.map((entry) => (
          <MosaicTile key={entry.uid} entry={entry} />
        ))}
      </AnimatePresence>
      <CursorDot x={cursorX} y={cursorY} visible={cursorVisible} />
    </div>
  );
}
