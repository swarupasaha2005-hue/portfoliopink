export default function BottomCaption() {
  return (
    <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-4 text-center text-[#B98599]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">
        <span className="opacity-70">I am a</span>{" "}
        <span className="font-bold">Computer Engineering Student</span>
      </p>
      <a
        href="#about"
        className="flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors hover:text-[#A95F7B]"
      >
        Explore
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="animate-bounce">
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
