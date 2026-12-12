"use client";

import Link from "next/link";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const lowerPath = pathname?.toLowerCase();
  if (lowerPath?.startsWith("/matrix") || lowerPath?.startsWith("/batonignite")) {
    return null;
  }

  return (
    <header className="py-3 md:py-3.5 bg-bgPrimary/95 backdrop-blur-sm sticky top-0 z-50 border-b border-primary/10">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 flex justify-between items-center gap-4">
        <Link href="/" className="shrink-0 flex items-center">
          <div className="flex items-center">
            <Image
              src="/assests/ideator_plane.png"
              alt=""
              width={48}
              height={48}
              priority
              className="h-11 md:h-12 w-auto object-contain shrink-0"
            />
            <Image
              src="/assests/ideator.png"
              alt="IDEATOR"
              width={130}
              height={42}
              priority
              className="h-6 md:h-7 w-auto object-contain -ml-3 shrink-0"
              style={{ filter: "brightness(0)" }}
            />
          </div>
        </Link>

        <div className="hidden xl:flex items-center justify-center flex-1 min-w-0">
          <Nav />
        </div>

        <div className="hidden xl:block shrink-0">
          <a
            href="https://chat.whatsapp.com/I2rhnqfn3W26f3y0CMqY4a"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block whitespace-nowrap shrink-0 bg-accent hover:bg-accent-hover text-white font-semibold text-xs tracking-wide px-4 py-2.5 rounded-full transition-all duration-300 hover:scale-105"
          >
            JOIN OUR COMMUNITY
          </a>
        </div>

        <div className="xl:hidden shrink-0">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
