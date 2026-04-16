import Link from "next/link";
import { SiteHeader } from "../../../components/site-header";

export const metadata = {
  title: "Designing for trust in backend systems",
  description:
    "An engineering essay by Kiran Kannur on building secure backend systems, tokenization platforms, and enterprise-grade services."
};

export default function ArticlePage() {
  return (
    <div className="site-shell article-shell">
      <SiteHeader
        links={[
          { href: "/", label: "Home" },
          { href: "/blog", label: "Blog" },
          { href: "/#projects", label: "Projects" },
          { href: "/#contact", label: "Contact" }
        ]}
      />

      <main className="article-layout">
        <article className="article">
          <div className="article-meta">
            <span>March 2026</span>
            <span>7 min read</span>
            <span>Systems design</span>
          </div>
          <h1>
            Designing for trust in backend systems means optimizing more than
            latency.
          </h1>
          <p className="article-lead">
            Once a service starts handling secrets, sensitive records, or
            enterprise migrations, “fast” stops being a sufficient bar. The
            real job is to make the system understandable, auditable,
            resilient, and hard to misuse.
          </p>

          <p>
            A lot of backend engineering advice is written as if the shape of
            the problem is universal: reduce latency, reduce cost, improve
            throughput, keep the API clean. Those things matter. But once the
            product sits inside a security-sensitive environment, the center of
            gravity changes. The system is no longer judged only by how quickly
            it responds. It is judged by whether people can trust it.
          </p>

          <p>
            That trust is not a soft product concept. It cashes out in
            technical details. Can an operator explain where data went? Can a
            customer migrate without rewriting their world? Can you deploy
            without downtime? Can concurrency stay predictable under load? Can
            a compliance review follow the architecture without heroic effort?
          </p>

          <blockquote>
            In secure systems, engineering quality is often the distance
            between “works in staging” and “can be adopted by a serious
            customer.”
          </blockquote>

          <h2>Security changes system boundaries</h2>
          <p>
            In a normal internal service, it is easy to blur concerns.
            Authentication might be “good enough.” Caching might be aggressively
            opportunistic. Operational shortcuts often survive because the blast
            radius is limited. In a platform dealing with tokenization,
            encryption, or secret management, those shortcuts become
            architectural debt immediately.
          </p>

          <p>
            You start designing boundaries differently. Data paths need sharper
            separation. Failure modes need to be explicit. Integrations stop
            being convenience features and start becoming trust contracts. A
            multi-tenant service cannot just be correct; it needs to stay
            correct in ways that are observable to teams who did not build it.
          </p>

          <h2>Compatibility is part of product design</h2>
          <p>
            One of the underappreciated parts of backend work is migration
            design. Teams do not adopt a new platform in a vacuum. They arrive
            with existing APIs, workflows, and assumptions. If the migration
            path is clumsy, the platform may be technically better and still
            fail.
          </p>

          <p>
            That is why compatibility layers matter. A Vault-compatible
            interface or automation that reduces migration time is not “extra
            polish.” It is part of the system architecture. It lowers adoption
            cost, reduces operator anxiety, and narrows the gap between
            interest and production rollout.
          </p>

          <h2>Performance still matters, but in context</h2>
          <p>
            Throughput and latency continue to matter in security-sensitive
            products, just with different constraints. A tokenization system
            processing millions of records per day cannot be careless about
            concurrency. A caching layer cannot quietly leak assumptions across
            tenants. A deployment pipeline cannot improve speed by introducing
            uncertainty.
          </p>

          <p>
            The useful question becomes: performance for what operating model?
            If the answer includes audits, migrations, enterprise integrations,
            and zero-downtime expectations, then performance work has to
            support reliability and clarity rather than compete with them.
          </p>

          <h2>What I keep coming back to</h2>
          <p>
            The systems I respect most are not impressive because they look
            complex. They are impressive because they make difficult guarantees
            feel boring. They let teams move without fear. They make debugging
            tractable. They expose the right abstractions. They earn confidence
            over time.
          </p>

          <p>
            That is the kind of backend engineering I want to keep doing:
            software that handles hard constraints without turning into
            ceremony, and systems that feel deliberate from API boundary to
            deployment pipeline.
          </p>
        </article>

        <aside className="article-rail">
          <div className="rail-card">
            <p className="eyebrow">From the portfolio</p>
            <h3>Related work</h3>
            <p>
              Secure manufacturing services, tokenization systems,
              cross-platform encryption, self-hosted AI, and enterprise secret
              management.
            </p>
            <Link className="text-link" href="/#experience">
              Back to experience
            </Link>
          </div>
        </aside>
      </main>
    </div>
  );
}
