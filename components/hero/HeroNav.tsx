import Link from "next/link";

const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function HeroNav() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B98599] sm:px-10">
      <Link href="/">
        SWARUPA<sup className="text-[8px]">™</sup>
      </Link>
      <ul className="hidden items-center gap-8 sm:flex">
        {NAV_LINKS.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="transition-colors hover:text-[#A95F7B]">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <span className="opacity-80">© 2026</span>
    </nav>
  );
}
