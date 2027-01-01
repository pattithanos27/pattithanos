import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Patti Thanos's career journey, leadership philosophy, and professional values.",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <PageIntro
        description="A career that began close to customers and grew through people leadership, systems responsibility, application development, and public service."
        eyebrow="ABOUT PATTI"
        title="A practical path from customer needs to technology leadership."
      />

      <section className="profile-feature">
        <Image
          alt="Patti Thanos in a blue blazer against a light gray background"
          className="profile-feature-image"
          height={792}
          loading="eager"
          src="/images/thanos_grayBG.png"
          unoptimized
          width={792}
        />
        <div className="profile-feature-copy">
          <p className="eyebrow">EXPERIENCE FROM EVERY SIDE OF THE WORK</p>
          <h2>A career shaped by people, systems, and delivery.</h2>
          <p>
            Patti&apos;s professional journey at AT&T has moved through customer
            service, call-center supervision, systems administration, and
            full-stack application development. That progression informs how she
            approaches technology: understand the people doing the work, clarify
            the business need, and build a solution that can be used and supported.
          </p>
          <p>
            In her current role as Lead Applications Developer in Finance, she
            works with clients to translate requirements into application
            designs, data access, and delivery across the software development
            lifecycle. Her experience includes developing more than 50
            applications and an enterprise solution used by more than 14,000
            people.
          </p>
        </div>
      </section>

      <section className="story-grid content-section" aria-label="Professional approach">
        <article className="story-card">
          <h2>Lead by connecting the dots</h2>
          <p>
            Effective technology leadership brings people, business priorities,
            and implementation into the same conversation. Patti values
            collaboration and clear communication to help teams move toward a
            shared objective.
          </p>
        </article>
        <article className="story-card">
          <h2>Stay hands-on and adaptable</h2>
          <p>
            A career spanning customer operations, systems, and application
            development has required continuous learning. Patti combines
            practical problem-solving with an openness to new tools and ways of
            working.
          </p>
        </article>
      </section>

      <section className="content-section">
        <h2>Values that shape the work</h2>
        <p>
          Perseverance, collaboration, adaptability, innovation, and
          problem-solving are central to Patti&apos;s approach. She is at her best
          when bringing people together to work through complexity and deliver
          a common goal.
        </p>
        <ul className="value-list" aria-label="Professional values">
          <li>Perseverance</li>
          <li>Collaboration</li>
          <li>Adaptability</li>
          <li>Innovation</li>
          <li>Problem-solving</li>
          <li>Shared ownership</li>
        </ul>
      </section>

      <section className="content-section">
        <h2>Service beyond technology</h2>
        <p>
          Since April 2023, Patti has served as an elected member of the Orland
          School District 135 Board. Her board work includes policy, district
          goals, budget oversight, superintendent evaluation, and decisions
          representing students and the wider community.
        </p>
      </section>
    </main>
  );
}
