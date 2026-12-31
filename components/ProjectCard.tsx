import Image from "next/image";
import React from "react";

interface ProjectCardProps {
  title: string;
  dateRange: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  lightLogoBackground?: boolean;
  link?: string;
}

export default function ProjectCard({
  title,
  dateRange,
  description,
  logoSrc,
  logoAlt,
  lightLogoBackground = false,
  link,
}: ProjectCardProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-5 font-mono sm:p-7">
      <div className="flex items-center gap-4">
        {logoSrc && (
          <Image
            src={logoSrc}
            alt={logoAlt ?? title}
            width={72}
            height={72}
            className={`h-16 w-16 shrink-0 rounded-lg object-contain sm:h-[72px] sm:w-[72px] ${
              lightLogoBackground ? "bg-[#f4f1ea]" : ""
            }`}
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
          <p className="text-sm text-gray-300 sm:text-right">{dateRange}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
        {description}
      </p>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block break-all text-sm text-[#6db8ff] underline underline-offset-4 hover:text-white"
        >
          {link.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </a>
      )}
    </section>
  );
}
