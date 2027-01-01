import Image from "next/image";
import Link from "next/link";
import { careerHighlights } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-banner">
          <Image
            alt="Patti Thanos in a blue blazer on her portfolio banner"
            fill
            priority
            sizes="100vw"
            src="/images/patti-banner.png"
            unoptimized
          />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            TECHNOLOGY LEADERSHIP / APPLICATION DEVELOPMENT
          </p>
          <h1>Turning ideas into solutions. Turning solutions into impact.</h1>
          <p className="hero-description">
            Technology leader and hands-on application developer connecting
            business strategy, enterprise technology, and people.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/leadership/">
              Explore my leadership <span aria-hidden="true">&#8599;</span>
            </Link>
            <Link className="button button-secondary" href="/resume/">
              View resume
            </Link>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="Career highlights">
        {careerHighlights.map((highlight) => (
          <article className="highlight-item" key={highlight.label}>
            <p className="highlight-value">{highlight.value}</p>
            <p className="highlight-label">{highlight.label}</p>
          </article>
        ))}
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
