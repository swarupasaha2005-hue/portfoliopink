export default function HeroNav() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B98599] sm:px-10">
      <span>
        SWARUPA<sup className="text-[8px]">™</sup>
      </span>
      <ul className="hidden items-center gap-8 sm:flex">
        {["Projects", "About", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="transition-colors hover:text-[#A95F7B]">
              {item}
            </a>
          </li>
        ))}
      </ul>
      <span className="opacity-80">© 2026</span>
    </nav>
  );
}
