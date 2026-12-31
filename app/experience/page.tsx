import ExperienceCard from "@/components/ExperienceCard";
import PageShell from "@/components/PageShell";
import React from "react";

export default function Experience() {
  return (
    <PageShell title="Work Experience">
      <div className="space-y-6">
        <ExperienceCard
          role="Software Engineer Intern"
          company="Xometry"
          location="Bethesda, MD"
          dateRange="June 2025 - August 2026"
          highlights={[
            "Built a feature-flagged data abstraction layer in Python that decoupled core manufacturing workflows from legacy MongoDB models, supporting a migration to a PostgreSQL-backed GraphQL microservice.",
            "Built event-driven infrastructure for a new outsourcing microservice with AWS EventBridge, SQS, and Terraform, supporting a system that now processes up to 10,000 daily events.",
            "Extended an internal manufacturing rules engine with TypeScript interfaces and backend APIs that map customer requirements to supplier capabilities across a network of 10,000 partners.",
          ]}
        />
        <ExperienceCard
          role="Substitute Teacher"
          company="Montgomery County Public Schools"
          location="Rockville, MD"
          dateRange="February 2025 - Present"
          highlights={[
            "Deliver classroom instruction using MCPS lesson plans to keep learning on track across assigned classes.",
            "Work with administrators and support staff to adapt lessons and manage classroom operations.",
          ]}
        />
      </div>
    </PageShell>
  );
}
