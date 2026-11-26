import Image from "next/image";

export default function RevealImage() {
  return (
    <a
      href="/storm-dashboard.png"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open full Storm dashboard screenshot"
      className="storm-screen"
    >
      <div className="storm-image-inner">
        <Image
          src="/storm-dashboard.png"
          alt="Real Storm dashboard with test configuration, throughput and latency charts"
          fill
          sizes="(max-width: 767px) 95vw, 660px"
          loading="eager"
        />
      </div>
    </a>
  );
}
