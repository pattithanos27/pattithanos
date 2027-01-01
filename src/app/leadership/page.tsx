import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Leadership & Community",
  description:
    "Patti Thanos's experience in people leadership, technology collaboration, and school-district governance.",
};

export default function LeadershipPage() {
  return (
    <main className="leadership-page">
      <PageIntro
        description="Leadership shaped by employee supervision, cross-functional delivery, public governance, and a commitment to serving others."
        eyebrow="LEADERSHIP & COMMUNITY"
        title="Bring people together. Make thoughtful decisions. Serve the mission."
      />

      <section className="leadership-grid content-section">
        <article className="leadership-card">
          <p className="eyebrow">PEOPLE LEADERSHIP</p>
          <h2>Build clarity and shared accountability</h2>
          <p>
            As a Call Center Supervisor at AT&T, Patti provided direction and
            supervision to 24 IBEW employees, managed daily workloads, handled
            escalations, and supported employee performance.
          </p>
        </article>
        <article className="leadership-card">
          <p className="eyebrow">TECHNOLOGY LEADERSHIP</p>
          <h2>Connect stakeholders to delivery</h2>
          <p>
            Her application development work involves partnering with clients
            to define requirements, understand data access, shape designs, and
            coordinate delivery across the software development lifecycle.
          </p>
        </article>
        <article className="leadership-card">
          <p className="eyebrow">GOVERNANCE</p>
          <h2>Serve the community with care</h2>
          <p>
            As an elected member of the Orland School District 135 Board since
            April 2023, Patti contributes to policy, district goals, budget
            oversight, and superintendent evaluation.
          </p>
        </article>
        <article className="leadership-card">
          <p className="eyebrow">STRATEGIC JUDGMENT</p>
          <h2>Balance competing needs</h2>
          <p>
            Board service calls for listening to stakeholders, understanding
            student and community needs, considering recommendations, and
            participating in decisions within a public governance framework.
          </p>
        </article>
      </section>

      <section className="leadership-philosophy content-section">
        <div>
          <h2>A collaborative leadership philosophy</h2>
          <p>
            Patti&apos;s approach is grounded in perseverance, adaptability,
            innovation, and practical problem-solving. She works to bring people
            together around common objectives and to connect decisions with the
            needs of the teams and communities they affect.
          </p>
        </div>
        <Image
          alt="Patti Thanos presenting an idea"
          className="leadership-philosophy-image"
          height={1084}
          src="/images/patti-leadership.png"
          unoptimized
          width={1448}
        />
      </section>
    </main>
  );
}
