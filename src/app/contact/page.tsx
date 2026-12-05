import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { contactDetails } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Patti Thanos by email, phone, or LinkedIn for professional conversations.",
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        description="For conversations about technology leadership, application delivery, AI transformation, or community service, please use one of the direct contact options below."
        eyebrow="CONTACT"
        title="Let's start a conversation."
      />

      <section className="contact-card" aria-labelledby="contact-options-title">
        <h2 id="contact-options-title">Connect with Patti</h2>
        <p>
          This is an informational contact page. It does not collect or store
          submissions.
        </p>
        <dl className="contact-list">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${contactDetails.phoneLink}`}>
                {contactDetails.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a
                href={contactDetails.linkedIn}
                rel="noreferrer"
                target="_blank"
              >
                View Patti&apos;s LinkedIn profile{" "}
                <span aria-hidden="true">&#8599;</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{contactDetails.location}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
