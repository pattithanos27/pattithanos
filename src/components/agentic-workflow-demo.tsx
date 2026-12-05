"use client";

import { useState } from "react";
import {
  analyzeSpendScenario,
  syntheticSpendScenario,
} from "@/data/ai-demo";

const analysis = analyzeSpendScenario(syntheticSpendScenario);
const formatDollars = new Intl.NumberFormat("en-US", {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
});

const workflow = [
  {
    name: "Coordinator",
    role: "Routes the request",
    result: `Receives a synthetic monthly spend packet for ${syntheticSpendScenario.businessUnit}.`,
  },
  {
    name: "Analysis",
    role: "Calculates the variance",
    result: `Compares ${formatDollars.format(syntheticSpendScenario.actualSpend)} actual spend with a ${formatDollars.format(syntheticSpendScenario.plannedSpend)} plan: a ${formatDollars.format(analysis.variance)} (${analysis.percentage?.toFixed(1)}%) variance. ${syntheticSpendScenario.categories.map((category) => `${category.name} accounts for ${formatDollars.format(category.variance)}`).join(" and ")}.`,
  },
  {
    name: "Validation",
    role: "Checks the result",
    result: analysis.categoriesMatch
      ? `Confirms the component variances total ${formatDollars.format(analysis.categoryVariance)} and flags the figures as synthetic for human review.`
      : "Finds a mismatch between the total and component variances. Human review is required.",
  },
  {
    name: "Email preview",
    role: "Drafts, never sends",
    result:
      "Prepares a review message. No email service is connected and nothing is sent.",
  },
];

export function AgenticWorkflowDemo() {
  const [hasRun, setHasRun] = useState(false);

  return (
    <section className="demo-panel" aria-labelledby="demo-title">
      <div className="demo-heading">
        <div>
          <p className="eyebrow">INTERACTIVE WALKTHROUGH</p>
          <h2 id="demo-title">A coordinated workflow, with human review</h2>
        </div>
        <span className="simulation-badge">SIMULATION | SYNTHETIC DATA</span>
      </div>

      <p className="demo-intro">
        This fixed demonstration illustrates a possible multi-agent handoff. It
        does not call an AI model, connect to employer systems, or send email.
      </p>

      <button
        className="button button-primary demo-button"
        onClick={() => setHasRun(true)}
        type="button"
      >
        {hasRun ? "Replay the simulation" : "Run the simulated workflow"}
      </button>

      <ol className={`agent-flow${hasRun ? " has-run" : ""}`}>
        {workflow.map((agent, index) => (
          <li className="agent-step" key={agent.name}>
            <div className="agent-step-heading">
              <span className="agent-number" aria-hidden="true">
                {hasRun ? <>&#10003;</> : `0${index + 1}`}
              </span>
              <div>
                <h3>{agent.name}</h3>
                <p>{agent.role}</p>
              </div>
            </div>
            <p className="agent-result">
              {hasRun
                ? agent.result
                : "This stage is part of the illustrative workflow."}
            </p>
          </li>
        ))}
      </ol>

      {hasRun && (
        <div className="email-preview" role="status" aria-live="polite">
          <p className="eyebrow">EMAIL AGENT | PREVIEW ONLY</p>
          <h3>Review requested: synthetic monthly spend variance</h3>
          <p>
            {syntheticSpendScenario.businessUnit} is{" "}
            {formatDollars.format(analysis.variance)} (
            {analysis.percentage?.toFixed(1)}%) above its{" "}
            {formatDollars.format(syntheticSpendScenario.plannedSpend)} plan in
            this synthetic example. Please review the figures before taking
            action.
          </p>
          <span className="preview-notice">
            Preview only - no message is sent.
          </span>
        </div>
      )}
    </section>
  );
}
