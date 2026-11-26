"use client";
import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
export default function ContactSection() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const email = "asrolovabror@gmail.com";
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(""), 2500);
    } catch {
      setStatus(
        "Could not copy. Select the email address or open the email link.",
      );
    }
  }
  return (
    <section id="contact" className="section-shell contact-section">
      <div className="content-shell">
        <p className="eyebrow">03 / Contact</p>
        <div className="contact-layout">
          <div>
            <h2 className="section-title">
              Get in touch.
            </h2>
            <p className="text-muted mt-6 max-w-lg leading-relaxed">
              I’m looking for full-time software engineering roles. If you’re
              hiring or want to talk about a project, email me.
            </p>
          </div>
          <div className="contact-links">
            <span className="eyebrow">EMAIL</span>
            <a className="email-link" href={`mailto:${email}`}>
              {email}
            </a>
            <button
              type="button"
              className="button-quiet"
              onClick={copy}
              aria-label="Copy email address"
            >
              {status === "Email copied." ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}{" "}
              Copy email
            </button>
            <p role="status" className="copy-status">
              {status}
            </p>
            <div className="social-links">
              <a
                href="https://github.com/asralov"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/abrorjon-asralov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <span>© 2026 Abror Asralov</span>
          <span>Designed and built by Abror Asralov.</span>
          <a href="#home">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
