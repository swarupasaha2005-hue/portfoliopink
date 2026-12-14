export default function Wordmark() {
  return (
    <div className="pointer-events-none relative z-10 flex items-center justify-center gap-2">
      <h1
        className="font-signature text-[clamp(3.5rem,13vw,9rem)] leading-none text-[#FFF9F5]"
        style={{ textShadow: "0 1px 24px rgba(58,31,41,0.25)" }}
      >
        swarupa
      </h1>
      <span className="mt-[-2em] inline-flex h-5 w-8 items-center justify-center rounded-full border border-[#FFF9F5]/50 text-[9px] text-[#FFF9F5]/70">
        TM
      </span>
    </div>
  );
}
