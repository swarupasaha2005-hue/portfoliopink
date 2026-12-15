"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, useMotionValue } from "framer-motion";
import { heroTiles } from "@/lib/heroImages";
import MosaicTile, { type TrailEntry } from "./MosaicTile";
import CursorDot from "./CursorDot";
import { WordmarkGlyph } from "./Wordmark";

const SPAWN_DISTANCE = 90; // px between successive image spawns along the cursor path
const MAX_TRAIL = heroTiles.length;
const IDLE_CLEAR_DELAY = 1000; // ms of no pointer movement before the trail starts disappearing
const STAGGER_DELAY = 90; // ms between each tile disappearing, newest first

export default function FloatingMosaic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [trail, setTrail] = useState<TrailEntry[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  const lastSpawnRef = useRef<{ x: number; y: number } | null>(null);
  const indexRef = useRef(0);
  const uidRef = useRef(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const staggerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (staggerIntervalRef.current) clearInterval(staggerIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setContainerSize({ width: rect.width, height: rect.height });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Builds a luminance mask from the currently visible tiles so the white wordmark
  // overlay only shows through wherever a photo is actually covering the letters.
  const wordmarkMask = useMemo(() => {
    if (!containerSize.width || !containerSize.height || trail.length === 0) return null;
    const rects = trail
      .map((entry) => {
        const cx = entry.x;
        const cy = entry.y;
        return `<rect x="${(-entry.width / 2).toFixed(1)}" y="${(-entry.height / 2).toFixed(1)}" width="${entry.width.toFixed(1)}" height="${entry.height.toFixed(1)}" fill="#fff" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${entry.rotate.toFixed(1)})" />`;
      })
      .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${containerSize.width}" height="${containerSize.height}">${rects}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }, [trail, containerSize]);

  function stopPendingClears() {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (staggerIntervalRef.current) {
      clearInterval(staggerIntervalRef.current);
      staggerIntervalRef.current = null;
    }
  }

  function clearTrailImmediately() {
    stopPendingClears();
    setCursorVisible(false);
    lastSpawnRef.current = null;
    setTrail([]);
  }

  function startStaggeredClear() {
    setCursorVisible(false);
    staggerIntervalRef.current = setInterval(() => {
      setTrail((prev) => {
        if (prev.length <= 1) {
          if (staggerIntervalRef.current) {
            clearInterval(staggerIntervalRef.current);
            staggerIntervalRef.current = null;
          }
          return [];
        }
        // Drop the most recently spawned tile (end of the trail) first.
        return prev.slice(0, -1);
      });
    }, STAGGER_DELAY);
  }

  function scheduleIdleClear() {
    stopPendingClears();
    idleTimerRef.current = setTimeout(startStaggeredClear, IDLE_CLEAR_DELAY);
  }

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
    scheduleIdleClear();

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
      onMouseLeave={clearTrailImmediately}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) handlePoint(touch.clientX, touch.clientY);
      }}
      onTouchEnd={() => {
        lastSpawnRef.current = null;
        scheduleIdleClear();
      }}
    >
      <AnimatePresence>
        {trail.map((entry) => (
          <MosaicTile key={entry.uid} entry={entry} />
        ))}
      </AnimatePresence>
      {wordmarkMask && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{
            WebkitMaskImage: wordmarkMask,
            maskImage: wordmarkMask,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        >
          <WordmarkGlyph color="#FFFFFF" />
        </div>
      )}
      <CursorDot x={cursorX} y={cursorY} visible={cursorVisible} />
    </div>
  );
}
