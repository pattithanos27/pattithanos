import type { Metadata } from "next";
import { AgenticWorkflowDemo } from "@/components/agentic-workflow-demo";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "AI & Innovation",
  description:
    "Explore Patti Thanos's AI Finance Transformation collaboration and a clearly labeled synthetic multi-agent workflow simulation.",
};

export default function AiInnovationPage() {
  return (
    <main>
      <PageIntro
        description="A responsible view of agentic AI: coordinate specialized steps, validate outputs, and keep people accountable for decisions."
        eyebrow="AI & INNOVATION"
        title="Explore what coordinated AI workflows could make possible."
      />

      <section className="content-section">
        <h2>Collaboration in Finance Transformation</h2>
        <p>
          Patti is working in AI Finance Transformation and has collaborated
          with data scientists on an agentic workflow involving multiple
          agents, including an email agent. This public page describes that
          experience at a high level and does not reproduce employer
          architecture, source code, internal prompts, customer information,
          or financial data.
        </p>
      </section>

      <section className="content-section">
        <h2>A safe, synthetic illustration</h2>
        <p>
          The walkthrough below uses invented figures to show a possible
          coordinator, analysis, validation, and email-preview sequence. It is
          a fixed software simulation - not live AI execution.
        </p>
        <AgenticWorkflowDemo />
      </section>

      <section className="content-section">
        <h2>Principles for useful AI</h2>
        <div className="story-grid">
          <article className="story-card">
            <h2>Human accountability</h2>
            <p>
              Agents can organize and prepare work; people remain responsible
              for reviewing evidence and deciding what happens next.
            </p>
          </article>
          <article className="story-card">
            <h2>Clear boundaries</h2>
            <p>
              Demonstrations should make their data sources, limitations, and
              simulated behavior visible rather than implying production
              capability.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
