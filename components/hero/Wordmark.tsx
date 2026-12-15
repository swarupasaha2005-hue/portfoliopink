export function WordmarkGlyph({ color }: { color: string }) {
  return (
    <h1
      className="font-signature text-[clamp(2.5rem,8vw,5.5rem)] leading-none"
      style={{
        color,
        filter: color === "#FFFFFF" ? undefined : "drop-shadow(0 3px 0 rgba(169,95,123,0.35))",
      }}
    >
      swarupa
    </h1>
  );
}

export default function Wordmark() {
  return (
    <div className="pointer-events-none relative inline-block">
      <WordmarkGlyph color="#A95F7B" />
      <span className="absolute -right-10 top-1 inline-flex h-5 w-8 items-center justify-center rounded-full border border-[#A95F7B]/50 text-[9px] text-[#A95F7B]/80">
        TM
      </span>
    </div>
  );
}
