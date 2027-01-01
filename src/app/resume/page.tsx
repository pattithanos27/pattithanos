import type { Metadata } from "next";
import {
  contactDetails,
  careerTimeline,
  resumeSkillSummary,
  skillGroups,
} from "@/data/portfolio";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Patti Thanos's experience, education, technical competencies, and contact information.",
};

const professionalExperience = careerTimeline.filter(
  (item) => item.organization === "AT&T",
);
const volunteerExperience = careerTimeline.find(
  (item) => item.title === "School Board Member",
);

function ResumeContactIcon({
  name,
}: {
  name: "phone" | "email" | "location" | "linkedin";
}) {
  return (
    <span className="resume-contact-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      >
        {name === "phone" && (
          <path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.9 2.6Z" />
        )}
        {name === "email" && (
          <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-10 6L2 7" />
          </>
        )}
        {name === "location" && (
          <>
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </>
        )}
        {name === "linkedin" && (
          <>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M8 10v7M8 7v.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function ResumePage() {
  return (
    <main className="resume-page">
      <PageIntro
        eyebrow="Technology · Innovation · Leadership"
        title="Resume"
        description="Transformational strategist positioned for a technology leadership role, with 18+ years of experience translating business priorities into scalable enterprise solutions, guiding full-lifecycle application delivery, and partnering across functions to modernize operations. Combines hands-on technical expertise with governance and executive oversight to set strategy, develop teams, strengthen stakeholder alignment, and deliver measurable improvements in efficiency, customer experience, and organizational performance."
        titleFirst
        titleClassName="resume-page-title"
        eyebrowClassName="resume-page-tagline"
      />

      <div className="resume-columns">
        <div className="resume-main">
          <section
            className="resume-section"
            aria-labelledby="professional-experience"
          >
            <h2 id="professional-experience">Professional Experience</h2>
            <div className="resume-jobs">
              {professionalExperience.map((item) => (
                <article
                  className="resume-job"
                  key={`${item.organization}-${item.title}`}
                >
                  <h3>
                    {item.organization} <span aria-hidden="true">-</span>{" "}
                    {item.title}
                  </h3>
                  <p className="resume-job-meta">
                    {item.location} <span aria-hidden="true">|</span>{" "}
                    {item.dates}
                  </p>
                  <ul className="resume-list">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              ))}
              {volunteerExperience && (
                <article
                  className="resume-job"
                  key={`${volunteerExperience.organization}-${volunteerExperience.title}`}
                >
                  <h3>
                    {volunteerExperience.organization}{" "}
                    <span aria-hidden="true">-</span>{" "}
                    {volunteerExperience.title}
                  </h3>
                  <p className="resume-job-meta">
                    {volunteerExperience.location}{" "}
                    <span aria-hidden="true">|</span>{" "}
                    {volunteerExperience.dates}{" "}
                    <span aria-hidden="true">|</span> Volunteer, Board Secretary
                  </p>
                  <ul className="resume-list">
                    {volunteerExperience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </section>

          <section
            className="resume-section"
            aria-labelledby="resume-detailed-skills"
          >
            <h2 id="resume-detailed-skills">Technical Skills</h2>
            <div className="resume-detailed-skills">
              {skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="resume-skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="resume-sidebar" aria-label="Resume details">
          <section className="resume-section" aria-labelledby="resume-contact">
            <h2 id="resume-contact">Contact</h2>
            <address className="resume-contact">
              <div className="resume-contact-item">
                <ResumeContactIcon name="phone" />
                <div className="resume-contact-info">
                  <span className="resume-contact-label">Phone</span>
                  <a href={`tel:${contactDetails.phoneLink}`}>
                    {contactDetails.phone}
                  </a>
                </div>
              </div>
              <div className="resume-contact-item">
                <ResumeContactIcon name="email" />
                <div className="resume-contact-info">
                  <span className="resume-contact-label">Email</span>
                  <a href={`mailto:${contactDetails.email}`}>
                    {contactDetails.email}
                  </a>
                </div>
              </div>
              <div className="resume-contact-item">
                <ResumeContactIcon name="location" />
                <div className="resume-contact-info">
                  <span className="resume-contact-label">Location</span>
                  <p>{contactDetails.location}</p>
                </div>
              </div>
              <div className="resume-contact-item">
                <ResumeContactIcon name="linkedin" />
                <div className="resume-contact-info">
                  <span className="resume-contact-label">LinkedIn</span>
                  <a
                    href={contactDetails.linkedIn}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Patti Thanos <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
            </address>
          </section>

          <section className="resume-section" aria-labelledby="resume-education">
            <h2 id="resume-education">Education</h2>
            <h3>M.S., Information Technology</h3>
            <p>Southern New Hampshire University</p>
            <p>2011</p>
          </section>

          <section className="resume-section" aria-labelledby="resume-skills">
            <h2 id="resume-skills">Skills</h2>
            <ul className="resume-skill-summary">
              {resumeSkillSummary.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>

          {volunteerExperience && (
            <section
              className="resume-section"
              aria-labelledby="volunteer-experience"
            >
              <h2 id="volunteer-experience">Volunteer Experience</h2>
              <h3>{volunteerExperience.organization}</h3>
              <p>{volunteerExperience.title}; Board Secretary</p>
              <p className="resume-job-meta">
                {volunteerExperience.location}{" "}
                <span aria-hidden="true">|</span> {volunteerExperience.dates}
              </p>
            </section>
          )}
        </aside>
      </div>

      <div className="resume-notice">
        <p>Download the full resume for more detail on Patti&apos;s experience.</p>
        <a
          className="button button-dark"
          download
          href="/downloads/patti-thanos-resume.pdf"
        >
          Download resume <span aria-hidden="true">&#8595;</span>
        </a>
      </div>
    </main>
  );
}
