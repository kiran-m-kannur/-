import Link from "next/link";
import { SiteHeader } from "../components/site-header";

export default function HomePage() {
  return (
    <div className="site-shell">
      <SiteHeader
        links={[
          { href: "/#about", label: "About" },
          { href: "/#experience", label: "Experience" },
          { href: "/#projects", label: "Projects" },
          { href: "/blog", label: "Blog" },
          { href: "/#contact", label: "Contact" }
        ]}
      />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer · Bengaluru, India</p>
            <h1>
              I build secure backend systems, developer platforms, and AI-native
              products that are meant to survive real production load.
            </h1>
            <p className="hero-text">
              I’m Kiran Kannur. My work spans secure manufacturing services,
              encryption systems, tokenization pipelines, self-hosted AI
              products, and infrastructure-heavy backend development.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/blog">
                Read the blog
              </Link>
              <a className="button button-secondary" href="#experience">
                View experience
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="metric-card">
              <span className="metric-label">Current role</span>
              <strong>Software Engineer 2</strong>
              <span className="metric-detail">Fortanix · Jan 2025 to present</span>
            </div>
            <div className="metric-grid">
              <div className="metric-card">
                <span className="metric-label">Data systems</span>
                <strong>10M+</strong>
                <span className="metric-detail">
                  Sensitive records protected daily
                </span>
              </div>
              <div className="metric-card">
                <span className="metric-label">Latency target</span>
                <strong>100ms</strong>
                <span className="metric-detail">PII tokenization platform</span>
              </div>
              <div className="metric-card">
                <span className="metric-label">Manufacturing impact</span>
                <strong>40%</strong>
                <span className="metric-detail">
                  Faster secure platform registration
                </span>
              </div>
              <div className="metric-card">
                <span className="metric-label">Education</span>
                <strong>PES University</strong>
                <span className="metric-detail">
                  B.Tech, Computer Science · 8.2/10
                </span>
              </div>
            </div>
          </aside>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Security, systems, and product-minded engineering.</h2>
          </div>
          <div className="about-grid">
            <p>
              I work at the intersection of backend architecture, distributed
              systems, and secure computing. Over the last few years I’ve built
              systems for confidential workloads, file-system encryption,
              enterprise secret management, privacy-preserving AI, and data
              protection products.
            </p>
            <p>
              My toolkit is strongest in Rust, Python, and Go, with production
              experience across PostgreSQL, MongoDB, Cassandra, Elasticsearch,
              Redis, Kafka, Docker, Kubernetes, Terraform, RabbitMQ, and AWS.
            </p>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>
              All past work experience, organized as the systems I helped move
              forward.
            </h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-meta">
                <span>Jan 2025 - Present</span>
                <span>Fortanix</span>
              </div>
              <div className="timeline-content">
                <h3>Software Engineer 2</h3>
                <p>
                  Architected a multi-package platform registration service for
                  DCAP-based secure manufacturing, reducing process overhead by
                  40% across Fortanix appliances through microservices and
                  automated deployment workflows.
                </p>
                <p>
                  Built an enterprise PII tokenization platform handling 10M+
                  sensitive records per day with 100ms latency, integrating
                  BigID and Cyera DSPM across five multi-tenant databases using
                  concurrency-safe processing and Redis caching.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-meta">
                <span>Jul 2023 - Jan 2025</span>
                <span>Fortanix</span>
              </div>
              <div className="timeline-content">
                <h3>Software Engineer 1</h3>
                <p>
                  Engineered a secure cross-platform file-system encryption
                  agent for Linux and Windows with 99.9% uptime, preserving
                  write performance while supporting zero-downtime rollout
                  strategies.
                </p>
                <p>
                  Built backend infrastructure for Armet AI, a self-hosted RAG
                  chat product with enterprise-grade compliance,
                  authentication, privacy controls, and support for multiple
                  open-source LLMs.
                </p>
                <p>
                  Shipped and open-sourced a Secret Store CSI Driver for
                  Fortanix DSM, then added dynamic secrets support with
                  HashiCorp Vault-compatible APIs and migration tooling for
                  enterprise adoption.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-meta">
                <span>Jun 2022 - Jul 2023</span>
                <span>Fortanix</span>
              </div>
              <div className="timeline-content">
                <h3>Software Engineer Intern</h3>
                <p>
                  Contributed to Fortanix DSM and Hyperledger Fabric
                  integration for secure blockchain key management, with a
                  focus on data integrity and production-ready security
                  workflows.
                </p>
                <p>
                  Designed a secure federated machine learning system with
                  flexible privacy controls, improving the scalability and
                  safety of distributed AI models.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Work I’ve shipped, explored, or published around.</h2>
          </div>
          <div className="cards">
            <article className="card">
              <span className="card-tag">Resume project</span>
              <h3>Autonomous Driving Using Swarm Learning</h3>
              <p>
                Built in collaboration with HP. Implemented HP’s swarm-learning
                framework with a custom model that identifies, projects, and
                estimates distances between Indian vehicles using 3D point
                clouds for autonomous driving workflows.
              </p>
              <span className="card-meta">Feb 2022 - Aug 2023</span>
            </article>

            <article className="card">
              <span className="card-tag">Featured build</span>
              <h3>OpenSRE</h3>
              <p>
                A codebase in this workspace focused on AI SRE agents,
                investigation workflows, and cloud-native operations. It
                reflects the kind of systems-heavy engineering I enjoy:
                observability, diagnosis, automation, and operator UX.
              </p>
              <Link className="text-link" href="/blog">
                See how I write about systems work
              </Link>
            </article>

            <article className="card">
              <span className="card-tag">Featured build</span>
              <h3>Dodo Payments Service</h3>
              <p>
                A Rust backend service in this workspace built around
                transactions, webhooks, middleware, and persistence. It
                demonstrates API design discipline, typed services, and
                pragmatic production architecture.
              </p>
              <a
                className="text-link"
                href="https://github.com/kiran-m-kannur"
                target="_blank"
                rel="noreferrer"
              >
                GitHub profile
              </a>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Publications</p>
            <h2>
              Research-backed work in secure AI and privacy-preserving systems.
            </h2>
          </div>
          <div className="publication-list">
            <article className="publication-item">
              <h3>
                Secure Implementation of Artificial Intelligence Applications
                for Anti-Money Laundering using Confidential Computing
              </h3>
              <p>IEEE</p>
            </article>
            <article className="publication-item">
              <h3>
                Secure federated machine learning for distributed spectrum
                sensing in communication networks
              </h3>
              <p>SPIE</p>
            </article>
            <article className="publication-item">
              <h3>
                Secure federated machine learning with flexible topology and
                distributed privacy controls
              </h3>
              <p>SPIE</p>
            </article>
          </div>
        </section>

        <section className="section blog-preview">
          <div className="section-heading">
            <p className="eyebrow">Blog</p>
            <h2>
              A cleaner, editorial reading experience modeled after modern
              X-style product blogs.
            </h2>
          </div>
          <div className="blog-teaser">
            <div>
              <p>
                The blog side of this site is built as a separate reading
                surface: larger typography, narrow measure, spacious rhythm,
                strong sectioning, and quiet metadata.
              </p>
              <p>
                It is designed for engineering writing, project retrospectives,
                architecture notes, and lessons from production.
              </p>
            </div>
            <Link className="button button-primary" href="/blog">
              Open blog
            </Link>
          </div>
        </section>

        <section className="section contact-strip" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>
              Open to thoughtful work around backend systems, security, and
              applied AI.
            </h2>
          </div>
          <div className="contact-links">
            <a href="mailto:kiran.kannur72@gmail.com">kiran.kannur72@gmail.com</a>
            <a href="tel:+919036065010">+91 9036065010</a>
            <a
              href="https://github.com/kiran-m-kannur"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/kiran-kannur"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
