export interface MosaicTileConfig {
  id: string;
  /** Path under /public. Swap this later to replace a photo without touching layout/animation code. */
  src: string;
  alt: string;
  width: number;
  height: number;
  rotate: number;
  /** Home position as percentage of the hero container, used for both layout and reveal-distance math. */
  top: number;
  left: number;
  /** How strongly this tile reacts to cursor proximity (1 = normal, >1 = more eager to appear). */
  sensitivity: number;
}

export const heroTiles: MosaicTileConfig[] = [
  { id: "p1", src: "/hero/p1.jpeg", alt: "", width: 150, height: 190, rotate: -6, top: 24, left: 18, sensitivity: 1.1 },
  { id: "p2", src: "/hero/p2.jpeg", alt: "", width: 130, height: 160, rotate: 4, top: 40, left: 28, sensitivity: 1 },
  { id: "p3", src: "/hero/p3.jpeg", alt: "", width: 160, height: 160, rotate: -3, top: 62, left: 20, sensitivity: 1.2 },
  { id: "p4", src: "/hero/p4.jpeg", alt: "", width: 140, height: 175, rotate: 7, top: 74, left: 34, sensitivity: 0.9 },
  { id: "p5", src: "/hero/p5.jpeg", alt: "", width: 150, height: 180, rotate: -8, top: 22, left: 70, sensitivity: 1 },
  { id: "p6", src: "/hero/p6.jpeg", alt: "", width: 150, height: 150, rotate: 5, top: 38, left: 80, sensitivity: 1.15 },
  { id: "p7", src: "/hero/p7.jpeg", alt: "", width: 165, height: 135, rotate: -4, top: 60, left: 72, sensitivity: 0.95 },
  { id: "p8", src: "/hero/p8.jpeg", alt: "", width: 135, height: 170, rotate: 8, top: 74, left: 84, sensitivity: 1.05 },
  { id: "p9", src: "/hero/p9.jpeg", alt: "", width: 140, height: 140, rotate: -5, top: 12, left: 46, sensitivity: 0.9 },
  { id: "p10", src: "/hero/p10.jpeg", alt: "", width: 150, height: 120, rotate: 6, top: 82, left: 54, sensitivity: 1 },
];
