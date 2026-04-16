import Link from "next/link";
import { SiteHeader } from "../../components/site-header";

export const metadata = {
  title: "Blog",
  description:
    "Engineering blog by Kiran Kannur on secure systems, backend architecture, applied AI, and production lessons."
};

export default function BlogPage() {
  return (
    <div className="site-shell">
      <SiteHeader
        currentPath="/blog"
        links={[
          { href: "/", label: "Home" },
          { href: "/#experience", label: "Experience" },
          { href: "/#projects", label: "Projects" },
          { href: "/blog", label: "Blog" },
          { href: "/#contact", label: "Contact" }
        ]}
      />

      <main className="blog-index">
        <section className="section-heading hero-heading">
          <p className="eyebrow">Blog</p>
          <h1>
            Notes on building secure systems, shipping backend products, and
            making infrastructure less fragile.
          </h1>
        </section>

        <section className="feature-story">
          <div className="feature-story-copy">
            <span className="card-tag">Featured essay</span>
            <h2>
              Designing for trust in backend systems means optimizing more than
              latency.
            </h2>
            <p>
              A long-form piece on how secure-by-default engineering changes
              service boundaries, deployment strategy, and product design once
              the system is handling keys, secrets, and sensitive records.
            </p>
            <Link
              className="button button-primary"
              href="/posts/fortanix-platform-systems"
            >
              Read article
            </Link>
          </div>
          <div className="feature-story-panel">
            <span>7 min read</span>
            <span>Security</span>
            <span>Systems design</span>
            <span>Fortanix lessons</span>
          </div>
        </section>

        <section className="blog-grid">
          <article className="blog-card">
            <span className="card-tag">Architecture</span>
            <h3>
              <Link href="/posts/fortanix-platform-systems">
                Designing for trust in backend systems means optimizing more
                than latency
              </Link>
            </h3>
            <p>
              What multi-tenant tokenization, manufacturing services, and
              enterprise integrations teach you about building software that has
              to be both fast and defensible.
            </p>
          </article>

          <article className="blog-card">
            <span className="card-tag">Applied AI</span>
            <h3>
              What changes when a self-hosted RAG product must satisfy
              enterprise security constraints
            </h3>
            <p>
              A future post on architecture choices, isolation boundaries,
              model support, and the uncomfortable parts of shipping AI inside
              regulated environments.
            </p>
          </article>

          <article className="blog-card">
            <span className="card-tag">Platform</span>
            <h3>
              Why open-sourcing infrastructure components sharpens product
              engineering
            </h3>
            <p>
              Notes from building and exposing platform components like CSI
              drivers and migration layers to the outside world.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
