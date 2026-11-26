"use client";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import useMotionPreference from "./useMotionPreference";
import { projects, type Project } from "../data/projects";

const categories = [
  { key: "all", label: "All projects" },
  { key: "web", label: "Web & systems" },
  { key: "algo", label: "Algorithms" },
  { key: "game", label: "Games" },
] as const;
const order = [2, 7, 4, 3, 11, 6, 5, 1, 8, 9, 10];
const subscribe = (callback: () => void) => {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const getDesktop = () => window.matchMedia("(min-width: 768px)").matches;
const getServerDesktop = () => false;

function ProjectRow({
  project,
  index,
  reduceMotion,
}: {
  project: Project;
  index: number;
  reduceMotion: boolean;
}) {
  const category =
    project.category === "game"
      ? "Game"
      : project.category === "algo"
        ? "Algorithms"
        : "Web & systems";

  return (
    <motion.article
      className="project-card"
      data-project={project.id}
      whileHover={reduceMotion ? undefined : { x: 2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-content">
        <div className="project-heading-row">
          <span className="project-number" aria-hidden="true">
            {String(index).padStart(2, "0")}
          </span>
          <div>
            <p className="project-category">{category}</p>
            <h4>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            </h4>
          </div>
        </div>
        <p className="text-muted leading-relaxed mt-3">{project.description}</p>
        <ul className="tags mt-5" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.download && (
          <div className="mt-5">
            <a
              href={project.download.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-download"
            >
              {project.download.label}
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectGrid({ children }: { children: ReactNode }) {
  const desktop = useSyncExternalStore(subscribe, getDesktop, getServerDesktop);
  const reduceMotion = useMotionPreference();
  const [filter, setFilter] =
    useState<(typeof categories)[number]["key"]>("all");
  const [extra, setExtra] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const less = useRef<HTMLButtonElement>(null);
  const filtered = order
    .map((id) => projects.find((project) => project.id === id)!)
    .filter((project) => filter === "all" || project.category === filter);
  const initial = desktop ? 4 : 2;
  const count = Math.min(initial + extra, filtered.length);
  const total = filtered.length + 1;
  const more = count < filtered.length;

  function expand() {
    flushSync(() => setExtra(extra + 2));
    if (count + 2 >= filtered.length)
      less.current?.focus({ preventScroll: true });
  }

  function collapse() {
    flushSync(() => setExtra(0));
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ behavior: "auto", block: "start" });
  }

  return (
    <>
      {children}
      <div className="gallery-heading">
        <h3 ref={heading} tabIndex={-1}>
          Project index
          <span className="text-muted"> / {projects.length + 1}</span>
        </h3>
        <div className="filter-list" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              type="button"
              key={category.key}
              aria-pressed={filter === category.key}
              onClick={() => {
                setFilter(category.key);
                setExtra(0);
              }}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
      <div id="project-gallery" className="project-grid">
        {filtered.slice(0, count).map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index + 1}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
      <div className="gallery-controls">
        <p role="status" aria-live="polite">
          Showing <strong>{count + 1}</strong> of <strong>{total}</strong>{" "}
          projects{filter !== "all" ? " (including Storm)" : ""}
        </p>
        <div className="flex flex-wrap gap-3">
          {more && (
            <button
              type="button"
              className="button-secondary"
              aria-controls="project-gallery"
              aria-label="View more projects"
              onClick={expand}
            >
              View more
            </button>
          )}
          {extra > 0 && (
            <button
              ref={less}
              type="button"
              className="button-quiet"
              aria-controls="project-gallery"
              onClick={collapse}
            >
              Show less
            </button>
          )}
        </div>
      </div>
    </>
  );
}
