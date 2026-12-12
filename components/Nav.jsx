"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Shared navigation links used by both desktop Nav and MobileNav.
export const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/About" },
  { name: "PROJECTS", path: "/Projects" },
  { name: "GALLERY", path: "/Gallery" },
  { name: "EVENTS", path: "/Events" },
  { name: "BATON IGNITE", path: "/BatonIgnite", isHighlight: true },
  { name: "TEAM", path: "/Team" },
  { name: "CONTACT", path: "/Contact" },
  { name: "ALUMNI", path: "/Alumni" },
  {
    name: "MILESTONES",
    path: "/Milestones",
    activePaths: ["/Milestones", "/Matrix", "/shrishti"],
  },
];

export function isNavLinkActive(link, pathname) {
  if (!pathname) return false;
  const normalized = pathname.toLowerCase();
  if (link.activePaths) {
    return link.activePaths.some(
      (p) => normalized === p.toLowerCase() || normalized.startsWith(`${p.toLowerCase()}/`)
    );
  }
  return normalized === link.path.toLowerCase();
}

const Nav = () => {
  const pathname = usePathname();
  return (
    <nav className="flex items-center justify-center gap-3.5 2xl:gap-5">
      {navLinks.map((link, index) => {
        const isActive = isNavLinkActive(link, pathname);
        return (
          <Link
            href={link.path}
            key={index}
            className={`capitalize whitespace-nowrap text-[12px] tracking-wide font-bold pb-1 border-b-2 transition-all inline-flex items-center gap-1.5 ${
              isActive
                ? "text-accent border-accent"
                : "text-primary border-transparent hover:text-accent hover:border-accent/50"
            }`}
          >
            {link.isHighlight && (
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            )}
            <span>{link.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
