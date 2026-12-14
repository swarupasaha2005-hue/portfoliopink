import HeroNav from "@/components/hero/HeroNav";
import Wordmark from "@/components/hero/Wordmark";
import FloatingMosaic from "@/components/hero/FloatingMosaic";
import BottomCaption from "@/components/hero/BottomCaption";
import GrainOverlay from "@/components/hero/GrainOverlay";

export default function Hero() {
  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: "#F4DCE5" }}
    >
      <HeroNav />
      <FloatingMosaic />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Wordmark />
      </div>
      <BottomCaption />
      <GrainOverlay />
    </section>
  );
}
