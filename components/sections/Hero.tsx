"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";
import HeroNav from "@/components/hero/HeroNav";
import Wordmark from "@/components/hero/Wordmark";
import FloatingMosaic from "@/components/hero/FloatingMosaic";
import BottomCaption from "@/components/hero/BottomCaption";
import GrainOverlay from "@/components/hero/GrainOverlay";
import AboutContent from "@/components/sections/AboutContent";

const HERO_BG = "#F4DCE5";
const SPRING = { stiffness: 220, damping: 26, mass: 0.6 };

// Each frame zooms in from a point sitting inside the previous one (the heatbureau.com
// "peach" mechanic) — not a flat scatter of cards. exitAnchor is where the NEXT frame
// grows out from, as a percentage of this frame's own box.
const ZOOM_FRAMES = [
  { src: "/zoom/04-cat.jpeg", alt: "Halftone cat", exitAnchor: { x: 50, y: 50 } },
  { src: "/zoom/02-memories.png", alt: "Some memories exist outside of time", exitAnchor: { x: 50, y: 55 } },
  { src: "/zoom/03-lily.png", alt: "Pink lily", exitAnchor: { x: 48, y: 48 } },
  { src: "/zoom/06-hands-circle-v2.png", alt: "Circle of pointing pink hands", exitAnchor: { x: 50, y: 50 } },
];
const DANCER_EXIT_ANCHOR = { x: 50, y: 55 };
const FOLDER_SRC = "/zoom/07-folder-pink-transparent.png";

function HeroChrome() {
  return (
    <div className="relative h-full w-screen" style={{ backgroundColor: HERO_BG }}>
      <HeroNav />
      <div className="flex h-full w-full items-center justify-center">
        <Wordmark />
      </div>
      <BottomCaption />
    </div>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#A95F7B">
      <path d="M12 0l1.8 8.2L22 10l-8.2 1.8L12 20l-1.8-8.2L2 10l8.2-1.8L12 0z" />
    </svg>
  );
}

function ZoomInFrame({
  src,
  alt,
  entryAnchor,
  start,
  growDuration,
  scrollYProgress,
  zIndex,
}: {
  src: string;
  alt: string;
  entryAnchor: { x: number; y: number };
  start: number;
  growDuration: number;
  scrollYProgress: MotionValue<number>;
  zIndex: number;
}) {
  const growEnd = start + growDuration;

  // Grows from a tiny point — sitting at the previous frame's anchor — up to fullscreen.
  const scale = useTransform(scrollYProgress, [start, growEnd], [0.03, 1]);
  const opacity = useTransform(scrollYProgress, [start, start + growDuration * 0.08], [0, 1]);

  return (
    <motion.div
      style={{
        opacity,
        scale,
        transformOrigin: `${entryAnchor.x}% ${entryAnchor.y}%`,
        zIndex,
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
    </motion.div>
  );
}

function ProjectsFolderCue({ start, scrollYProgress }: { start: number; scrollYProgress: MotionValue<number> }) {
  const scale = useTransform(scrollYProgress, [start, start + 0.025], [0, 1]);
  const opacity = useTransform(scrollYProgress, [start, start + 0.015], [0, 1]);

  return (
    <motion.a
      href="#projects"
      style={{ scale, opacity }}
      className="absolute left-1/2 top-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
    >
      <span className="relative h-24 w-24 drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28">
        <Image src={FOLDER_SRC} alt="Open Projects" fill sizes="7rem" className="object-contain" />
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        Projects
      </span>
    </motion.a>
  );
}

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // The live, interactive hero fades into a static copy right as scrolling begins...
  const liveHeroOpacity = useTransform(scrollYProgress, [0, 0.0147], [1, 0]);
  const doorsOpacity = useTransform(scrollYProgress, [0, 0.0147, 0.2016, 0.22], [0, 1, 1, 0]);

  // ...then that copy splits in half with a bouncy little swing and slides apart,
  // revealing About behind it.
  const rawLeftX = useTransform(scrollYProgress, [0.0147, 0.22], ["0%", "-100%"]);
  const rawRightX = useTransform(scrollYProgress, [0.0147, 0.22], ["0%", "100%"]);
  const leftDoorX = useSpring(rawLeftX, SPRING);
  const rightDoorX = useSpring(rawRightX, SPRING);

  const rawLeftRotate = useTransform(scrollYProgress, [0.0147, 0.0807, 0.22], [0, -5, 0]);
  const rawRightRotate = useTransform(scrollYProgress, [0.0147, 0.0807, 0.22], [0, 5, 0]);
  const leftDoorRotate = useSpring(rawLeftRotate, SPRING);
  const rightDoorRotate = useSpring(rawRightRotate, SPRING);

  const rawDoorScale = useTransform(scrollYProgress, [0.0147, 0.044, 0.22], [1, 1.05, 1]);
  const doorScale = useSpring(rawDoorScale, SPRING);

  const sparkleScale = useTransform(scrollYProgress, [0.0074, 0.0367, 0.0807], [0, 1.3, 0]);
  const sparkleRotate = useTransform(scrollYProgress, [0.0074, 0.11], [0, 180]);

  // About settles into place as the doors finish opening...
  const aboutScale = useTransform(scrollYProgress, [0.0147, 0.22], [0.94, 1]);
  const aboutRotate = useTransform(scrollYProgress, [0.0147, 0.22], [-1.5, 0]);

  // ...then, still within this same pinned section (no normal scrolling in between),
  // About slides off to the left while the next screen slides in from the right.
  const aboutX = useTransform(scrollYProgress, [0.22, 0.5333], ["0%", "-100%"]);
  const nextPanelX = useTransform(scrollYProgress, [0.22, 0.5333], ["100%", "0%"]);

  // ...and once that's fully in place, the next four photos zoom in one after another —
  // each one growing from a point inside the previous, Russian-doll style — still
  // within this same pin. Each frame starts once the previous one is OVERLAP_FRACTION
  // of the way through its own growth, so they overlap instead of queuing end-to-end.
  const OVERLAP_FRACTION = 0.35;
  const zoomRangeStart = 0.5333;
  const zoomBudget = 1 - zoomRangeStart;
  const n = ZOOM_FRAMES.length;
  // total timeline = growDuration * (1 + (n - 1) * OVERLAP_FRACTION)
  const growDuration = zoomBudget / (1 + (n - 1) * OVERLAP_FRACTION);
  const stagger = growDuration * OVERLAP_FRACTION;

  // ...and once the last frame (the circle of hands) is most of the way grown in, a
  // folder icon pops up at the center — click it to jump to Projects. Pulled in a
  // little before the frame's own growEnd (which lands exactly at progress 1) so the
  // pop-in actually has room to finish before scrolling hits the bottom of the pin.
  const lastFrameGrowEnd = zoomRangeStart + (n - 1) * stagger + growDuration;
  const folderStart = lastFrameGrowEnd - 0.06;

  return (
    <section ref={wrapperRef} id="about" className="relative h-[600vh] w-full shrink-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ backgroundColor: HERO_BG }}>
        <motion.div
          style={{ scale: aboutScale, rotate: aboutRotate, x: aboutX }}
          className="absolute inset-0"
        >
          <AboutContent />
        </motion.div>

        <motion.div style={{ x: nextPanelX }} className="absolute inset-0 z-30">
          <Image src="/next-section/dancer.png" alt="Blurred dancer silhouette" fill priority className="object-cover" />
          {ZOOM_FRAMES.map((frame, i) => {
            const entryAnchor = i === 0 ? DANCER_EXIT_ANCHOR : ZOOM_FRAMES[i - 1].exitAnchor;
            return (
              <ZoomInFrame
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                entryAnchor={entryAnchor}
                start={zoomRangeStart + i * stagger}
                growDuration={growDuration}
                zIndex={40 + i}
                scrollYProgress={scrollYProgress}
              />
            );
          })}
          <ProjectsFolderCue start={folderStart} scrollYProgress={scrollYProgress} />
        </motion.div>

        <motion.div
          style={{ opacity: liveHeroOpacity, backgroundColor: HERO_BG }}
          className="absolute inset-0 z-10"
        >
          <HeroNav />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Wordmark />
          </div>
          <FloatingMosaic />
          <BottomCaption />
          <GrainOverlay />
        </motion.div>

        <motion.div
          style={{ scale: sparkleScale, rotate: sparkleRotate }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        >
          <Sparkle className="h-full w-full drop-shadow-[0_2px_6px_rgba(169,95,123,0.35)]" />
        </motion.div>

        <motion.div
          style={{ x: leftDoorX, rotate: leftDoorRotate, scale: doorScale, opacity: doorsOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 origin-right overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0">
            <HeroChrome />
          </div>
        </motion.div>
        <motion.div
          style={{ x: rightDoorX, rotate: rightDoorRotate, scale: doorScale, opacity: doorsOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 origin-left overflow-hidden"
        >
          <div className="absolute inset-y-0 right-0">
            <HeroChrome />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
