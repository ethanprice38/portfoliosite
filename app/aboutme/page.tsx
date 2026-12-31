import PageShell from "@/components/PageShell";
import Image from "next/image";
import React from "react";

export default function AboutMe() {
  return (
    <PageShell title="About Me">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <Image
          src="/PriceEthan_headshot.jpg"
          width={320}
          height={240}
          priority
          className="w-full max-w-xs shrink-0 rounded-xl border border-white/10 sm:w-64"
          alt="Photo of Ethan"
        />
        <div className="space-y-6 font-mono text-sm leading-relaxed text-gray-300 sm:text-base">
          <p>
            I&#39;m a software engineer and University of Maryland computer
            science graduate, passionate about solving real-world problems
            through technology and entrepreneurship.
          </p>

          <p>
            Outside of software, I enjoy playing guitar, strength training,
            reading philosophy, and practicing meditation. I&#39;m particularly
            interested in questions about human experience, consciousness, and
            what it means to live a good life.
          </p>

          <p>
            Currently, I&#39;m building <b>Keepfire</b>, a software business
            that helps home service companies generate more revenue and build
            stronger customer relationships.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
