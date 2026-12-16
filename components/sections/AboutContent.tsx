import { about, profile } from "@/lib/content";

export default function AboutContent() {
  return (
    <div
      className="absolute inset-0 flex items-center bg-white"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(169,95,123,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(169,95,123,0.14) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 sm:px-10 md:grid-cols-2 md:gap-6">
        <div className="flex flex-col justify-center md:border-r md:border-[#A95F7B]/15 md:pr-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A95F7B]">About Me</p>
          <h2
            className="mt-4 font-signature text-3xl leading-snug text-[#A95F7B] sm:text-4xl"
            style={{ filter: "drop-shadow(0 2px 0 rgba(169,95,123,0.25))" }}
          >
            {profile.name}
          </h2>
          <p className="font-cute mt-4 max-w-sm text-base leading-relaxed text-[#3a1f29]/70 sm:text-lg">
            {about.greeting}
          </p>
        </div>

        <div className="font-cute flex flex-col justify-center gap-4 text-sm leading-relaxed text-[#3a1f29]/80 sm:text-base">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
