"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import HeroNav from "@/components/hero/HeroNav";
import Wordmark from "@/components/hero/Wordmark";
import FloatingMosaic from "@/components/hero/FloatingMosaic";
import BottomCaption from "@/components/hero/BottomCaption";
import GrainOverlay from "@/components/hero/GrainOverlay";
import AboutContent from "@/components/sections/AboutContent";

const HERO_BG = "#F4DCE5";
const SPRING = { stiffness: 220, damping: 26, mass: 0.6 };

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

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // The live, interactive hero fades into a static copy right as scrolling begins...
  const liveHeroOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);
  const doorsOpacity = useTransform(scrollYProgress, [0, 0.04, 0.55, 0.6], [0, 1, 1, 0]);

  // ...then that copy splits in half with a bouncy little swing and slides apart,
  // revealing About behind it.
  const rawLeftX = useTransform(scrollYProgress, [0.04, 0.6], ["0%", "-100%"]);
  const rawRightX = useTransform(scrollYProgress, [0.04, 0.6], ["0%", "100%"]);
  const leftDoorX = useSpring(rawLeftX, SPRING);
  const rightDoorX = useSpring(rawRightX, SPRING);

  const rawLeftRotate = useTransform(scrollYProgress, [0.04, 0.22, 0.6], [0, -5, 0]);
  const rawRightRotate = useTransform(scrollYProgress, [0.04, 0.22, 0.6], [0, 5, 0]);
  const leftDoorRotate = useSpring(rawLeftRotate, SPRING);
  const rightDoorRotate = useSpring(rawRightRotate, SPRING);

  const rawDoorScale = useTransform(scrollYProgress, [0.04, 0.12, 0.6], [1, 1.05, 1]);
  const doorScale = useSpring(rawDoorScale, SPRING);

  const sparkleScale = useTransform(scrollYProgress, [0.02, 0.1, 0.22], [0, 1.3, 0]);
  const sparkleRotate = useTransform(scrollYProgress, [0.02, 0.3], [0, 180]);

  const aboutScale = useTransform(scrollYProgress, [0.04, 0.6], [0.94, 1]);
  const aboutRotate = useTransform(scrollYProgress, [0.04, 0.6], [-1.5, 0]);

  return (
    <section ref={wrapperRef} id="about" className="relative h-[220vh] w-full shrink-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ backgroundColor: HERO_BG }}>
        <motion.div style={{ scale: aboutScale, rotate: aboutRotate }} className="absolute inset-0">
          <AboutContent />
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
