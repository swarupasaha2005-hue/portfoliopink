import Link from "next/link";

const NAV_LINKS = [
  { label: "Projects", href: "/projects", active: true },
  { label: "About", href: "/#about", active: false },
  { label: "Contact", href: "/#contact", active: false },
];

export default function ProjectsNav() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B98599] sm:px-9">
      <Link href="/">
        SWARUPA<sup className="text-[8px]">™</sup>
      </Link>
      <ul className="hidden items-center gap-8 sm:flex">
        {NAV_LINKS.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className={item.active ? "text-[#A95F7B]" : "transition-colors hover:text-[#A95F7B]"}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <span className="opacity-80">© 2026</span>
    </nav>
  );
}
