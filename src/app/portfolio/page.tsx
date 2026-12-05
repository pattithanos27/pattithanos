import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectExplorer } from "@/components/project-explorer";

export const metadata: Metadata = {
  title: "Application Portfolio",
  description:
    "Selected, generalized examples of Patti Thanos's enterprise application, data, and AI workflow experience.",
};

export default function PortfolioPage() {
  return (
    <main>
      <PageIntro
        description="Selected experience in enterprise applications, operations, data workflows, and AI innovation. Details are intentionally generalized where work relates to a private employer."
        eyebrow="SELECTED EXPERIENCE"
        title="Technology built around real business needs."
      />
      <ProjectExplorer />
      <p className="disclaimer-card">
        <strong>About these examples:</strong> The summaries are based on
        resume-supported experience. No proprietary source code, customer data,
        internal architecture, or unapproved project outcomes are included.
      </p>
    </main>
  );
}
