import ProjectGrid from "./ProjectGrid";
import RevealImage from "./RevealImage";
const tags = [
  "Go",
  "React",
  "JavaScript",
  "SQLite",
  "Concurrency",
  "REST APIs",
];
export default function ProjectsSection() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="content-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2 className="section-title">
              Selected
              <br />
              <span className="text-muted">projects.</span>
            </h2>
          </div>
          <p className="section-intro">
            A selection of software and games I built.
          </p>
        </div>
        <ProjectGrid>
          <article className="storm-card" data-project="storm">
            <div className="storm-copy">
              <div className="flex flex-wrap gap-3 items-center">
                <span className="eyebrow mb-0">DEVELOPER TOOL</span>
                <span className="release-label">
                  Windows beta
                </span>
              </div>
              <h3>Storm</h3>
              <p className="storm-subtitle">
                HTTP Load Testing &amp;
                <br />
                Performance Analysis
              </p>
              <p className="text-muted leading-relaxed mt-5">
                Storm runs HTTP load tests locally. It generates concurrent traffic, charts latency and throughput, and helps find a service breaking point. Saved test history makes it easy to compare runs.
              </p>
              <ul aria-label="Storm technologies" className="tags mt-6">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  className="button-primary"
                  href="https://github.com/asralov/storm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source Code <span className="sr-only">for Storm</span>
                </a>
                <a
                  className="button-secondary"
                  href="https://github.com/asralov/storm/releases/tag/v0.1.0-beta.1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Beta
                </a>
              </div>
            </div>
            <figure className="storm-visual">
              <RevealImage />
              <figcaption>Storm dashboard. Open the full image.</figcaption>
            </figure>
          </article>
        </ProjectGrid>
      </div>
    </section>
  );
}
