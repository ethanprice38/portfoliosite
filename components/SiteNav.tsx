"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { RESUME_FILENAME } from "@/app/constants";

const links = [
  { href: "/", label: "Home" },
  { href: "/aboutme", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0f0514]/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-4xl items-center justify-between px-4 font-mono text-xs sm:justify-center sm:gap-10 sm:px-6 sm:text-sm"
      >
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`border-b-2 py-4 transition-colors hover:text-white ${
                active
                  ? "border-[#1E90FF] text-white"
                  : "border-transparent text-gray-300"
              }`}
            >
              {label}
            </Link>
          );
        })}
        <a
          href={`/${RESUME_FILENAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b-2 border-transparent py-4 text-gray-300 transition-colors hover:text-white"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
