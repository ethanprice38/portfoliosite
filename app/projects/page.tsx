import PageShell from "@/components/PageShell";
import ProjectCard from "@/components/ProjectCard";
import React from "react";

export default function Projects() {
  return (
    <PageShell title="Projects">
      <div className="space-y-6">
        <ProjectCard
          title="Stretch With Donna"
          dateRange="January 2025"
          description={`
          Stretch with Donna is a frontend, single page application for a Maryland In-Home Assisted Stretching business. It’s built with TypeScript, TailwindCSS, NextJS. 
          I built this app to help Donna, the owner of the business, have a more professional online presence and to help her get more clients.
          The code is available on my GitHub for those interested.
        `}
          logoSrc="/logo.png"
          logoAlt="Stretch With Donna Logo"
          lightLogoBackground
          link="https://www.stretchwithdonna.com"
        />
        <ProjectCard
          title="Guitar Chord Analyzer"
          dateRange="June 2024 - July 2024, December 2024"
          description={`
          Guitar Chord Analyzer is a full-stack web application that helps 
          users learn guitar and write songs through automated chord recognition. 
          It’s built with ReactJS and Flask.
        `}
          link="https://guitarchordanalyzer-lq9h.onrender.com/"
        />
      </div>
    </PageShell>
  );
}
