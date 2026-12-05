import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { careerTimeline, skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Patti Thanos's career timeline, education, technical competencies, and leadership experience.",
};

export default function ResumePage() {
  return (
    <main>
      <PageIntro
        description="More than three decades of professional experience at AT&T, progressing from customer operations to enterprise application development, alongside elected school-board service."
        eyebrow="EXPERIENCE & CAPABILITIES"
        title="A career built across people, platforms, and delivery."
      />

      <section className="content-section">
        <h2>Career timeline</h2>
        <div className="timeline">
          {careerTimeline.map((item) => (
            <article
              className="timeline-item"
              key={`${item.organization}-${item.title}`}
            >
              <div className="timeline-meta">
                <strong>{item.dates}</strong>
                <span>{item.location}</span>
              </div>
              <h2>{item.title}</h2>
              <h3>{item.organization}</h3>
              <p>{item.description}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2>Education</h2>
        <div className="education-card">
          <strong>Master of Science, Information Technology</strong>
          <p>Southern New Hampshire University | 2008-2011</p>
        </div>
      </section>

      <section className="content-section">
        <h2>Technical competencies</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <p className="resume-notice">
        A refreshed, approved PDF resume can be added here when ready. The
        attached resume is being used as a content source and is not published
        for download.
      </p>
    </main>
  );
}
