import Image from "next/image";
import React from "react";

interface ExperienceCardProps {
  role: string;
  company: string;
  location?: string;
  dateRange: string;
  highlights: string[];
  logoSrc?: string;
  logoAlt?: string;
  link?: string;
}

export default function ExperienceCard({
  role,
  company,
  location,
  dateRange,
  highlights,
  logoSrc,
  logoAlt,
  link,
}: ExperienceCardProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-5 font-mono sm:p-7">
      <div className="flex items-center gap-4">
        {logoSrc && (
          <Image
            src={logoSrc}
            alt={logoAlt ?? company}
            width={56}
            height={56}
            className="h-12 w-12 shrink-0 rounded-lg object-contain sm:h-14 sm:w-14"
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h2 className="text-lg font-bold text-white sm:text-xl">{role}</h2>
            <p className="shrink-0 text-sm text-gray-300">{dateRange}</p>
          </div>
          <p className="mt-1 text-sm text-[#6db8ff]">
            {location ? `${company} | ${location}` : company}
          </p>
        </div>
      </div>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-300 sm:text-base">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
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
