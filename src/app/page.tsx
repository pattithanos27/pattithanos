import Image from "next/image";
import Link from "next/link";
import { careerHighlights } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">TECHNOLOGY LEADERSHIP / AI INNOVATION</p>
          <h1>Turning ideas into solutions. Turning solutions into impact.</h1>
          <p className="hero-description">
            Technology leader and hands-on application developer connecting
            business strategy, enterprise technology, and people.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/portfolio/">
              Explore my work <span aria-hidden="true">&#8599;</span>
            </Link>
            <Link className="button button-secondary" href="/resume/">
              View resume
            </Link>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-frame">
            <Image
              alt="Patti Thanos"
              className="hero-portrait"
              height={768}
              priority
              src="/images/patti-thanos.jpg"
              unoptimized
              width={768}
            />
          </div>
          <div className="portrait-caption">
            <span className="caption-mark" aria-hidden="true" />
            <p>Leadership grounded in hands-on experience</p>
          </div>
        </div>
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      </section>

      <section className="highlights" aria-label="Career highlights">
        {careerHighlights.map((highlight) => (
          <article className="highlight-item" key={highlight.label}>
            <p className="highlight-value">{highlight.value}</p>
            <p className="highlight-label">{highlight.label}</p>
          </article>
        ))}
      </section>

      <section className="featured-innovation">
        <div className="featured-copy">
          <p className="eyebrow">FEATURED INNOVATION</p>
          <h2>Agentic AI &amp; Finance Transformation</h2>
          <p>
            Exploring how coordinated agents can support finance workflows -
            with clear validation, human oversight, and an email preview instead
            of an automated send.
          </p>
          <Link className="text-link" href="/ai-innovation/">
            Explore the simulated workflow <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="featured-flow" aria-label="Illustrative agent workflow">
          <span>Coordinate</span>
          <i aria-hidden="true" />
          <span>Analyze</span>
          <i aria-hidden="true" />
          <span>Validate</span>
          <i aria-hidden="true" />
          <span>Preview</span>
        </div>
        <p className="featured-disclaimer">
          Public demonstration uses synthetic data and does not execute AI.
        </p>
      </section>

      <section className="home-next-step">
        <div>
          <p className="eyebrow">BUILT THROUGH PARTNERSHIP</p>
          <h2>Business goals first. Practical technology, together.</h2>
        </div>
        <Link className="button button-dark" href="/about/">
          Get to know Patti <span aria-hidden="true">&#8599;</span>
        </Link>
      </section>
    </main>
  );
}
