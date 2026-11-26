"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { MouseEvent } from "react";
import { Github } from "lucide-react";
import useMotionPreference from "./useMotionPreference";

const motionEase = [0.22, 1, 0.36, 1] as const;

function moveMagnet(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.currentTarget.ownerDocument.defaultView?.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left - bounds.width / 2) * 0.08;
  const y = (event.clientY - bounds.top - bounds.height / 2) * 0.08;
  event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

function resetMagnet(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.style.transform = "translate3d(0, 0, 0)";
}

export default function HeroSection() {
  const reduced = useMotionPreference();
  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { y: 12, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.8, delay, ease: motionEase },
        };

  return (
    <section id="home" className="hero section-shell">
      <div className="content-shell hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...reveal(0)}>
            Available for software engineering roles
          </motion.p>
          <h1 className="hero-name" aria-label="Abror Asralov">
            <span className="hero-line-mask" aria-hidden="true">
              <motion.span
                className="hero-line-content"
                initial={reduced ? false : { y: "110%" }}
                animate={reduced ? undefined : { y: "0%" }}
                transition={{ duration: 0.9, delay: 0.06, ease: motionEase }}
              >
                Abror
              </motion.span>
            </span>
            <span className="hero-line-mask" aria-hidden="true">
              <motion.span
                className="hero-line-content hero-name-accent"
                initial={reduced ? false : { y: "110%" }}
                animate={reduced ? undefined : { y: "0%" }}
                transition={{ duration: 0.9, delay: 0.13, ease: motionEase }}
              >
                Asralov<span className="accent-dot">.</span>
              </motion.span>
            </span>
          </h1>
          <motion.p className="hero-role" {...reveal(0.22)}>
            Software engineer.
            <br />
            <span className="text-muted">Web applications and developer tools.</span>
          </motion.p>
          <motion.p className="hero-description" {...reveal(0.3)}>
            I build web applications and developer tools, including interactive
            algorithm visualizations and software for testing system performance.
          </motion.p>
          <motion.div className="flex flex-wrap gap-3 mt-8" {...reveal(0.38)}>
            <a
              href="#projects"
              className="button-primary"
              onMouseMove={reduced ? undefined : moveMagnet}
              onMouseLeave={reduced ? undefined : resetMagnet}
            >
              View projects
            </a>
            <a
              href="/my_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              View resume
            </a>
            <a
              href="https://github.com/asralov"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-button"
              aria-label="GitHub profile"
            >
              <Github size={21} />
            </a>
          </motion.div>
        </div>
        <motion.figure
          initial={false}
          whileHover={reduced ? undefined : { y: -4 }}
          transition={{ duration: 0.25 }}
          className="portrait-card"
        >
          <div className="portrait-topline">
            <span>COMPUTER SCIENCE / UNIVERSITY OF ARIZONA</span>
            <span aria-hidden="true">AB / 2026</span>
          </div>
          <div className="portrait-image">
            <Image
              src="/me.jpg"
              alt="Abror Asralov outdoors"
              fill
              sizes="(max-width: 767px) 85vw, 400px"
              className="object-cover"
              loading="eager"
            />
          </div>
          <figcaption>
            <span>
              Computer Science
              <br />
              <strong>University of Arizona</strong>
            </span>
            <span className="portrait-year">&apos;26</span>
          </figcaption>
        </motion.figure>
        <div className="hero-bottom">
          <span>
            WEB APPLICATIONS <span aria-hidden="true">/</span> ENGINEERING TOOLS
          </span>
          <a href="#projects">
            Projects
          </a>
        </div>
      </div>
    </section>
  );
}
