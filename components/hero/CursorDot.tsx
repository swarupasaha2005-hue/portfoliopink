"use client";

import { motion, MotionValue, useSpring } from "framer-motion";

export default function CursorDot({
  x,
  y,
  visible,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  visible: boolean;
}) {
  const springConfig = { stiffness: 500, damping: 40, mass: 0.4 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  return (
    <motion.div
      style={{
        position: "absolute",
        top: springY,
        left: springX,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none z-40 h-3 w-3 rounded-full bg-[#2a1118] transition-opacity duration-200"
    />
  );
}
