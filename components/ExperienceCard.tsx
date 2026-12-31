import React from "react";

interface ExperienceCardProps {
  role: string;
  company: string;
  location: string;
  dateRange: string;
  highlights: string[];
}

export default function ExperienceCard({
  role,
  company,
  location,
  dateRange,
  highlights,
}: ExperienceCardProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-5 font-mono sm:p-7">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">{role}</h2>
        <p className="shrink-0 text-sm text-gray-300">{dateRange}</p>
      </div>
      <p className="mt-1 text-sm text-[#6db8ff]">
        {company} | {location}
      </p>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-300 sm:text-base">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </section>
  );
}
