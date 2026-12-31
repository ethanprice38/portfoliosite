import React from "react";

export default function PageShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 bg-gradient-to-b from-[#260f29] to-[#0f0514] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 font-mono text-3xl font-semibold tracking-tight text-white sm:mb-10 sm:text-5xl">
          {title}
        </h1>
        {children}
      </div>
    </main>
  );
}
