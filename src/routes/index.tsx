import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloadButtons, CTASection, features, PLAY_URL, STORE_URL } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mero Biz — Offline-First ERP & POS for Windows" },
      {
        name: "description",
        content:
          "Enterprise-grade, 100% offline-first ERP and POS for retail, restaurants, hotels, salons, wholesale and cooperatives.",
      },
      { property: "og:title", content: "Mero Biz — Offline-First ERP & POS" },
      {
        property: "og:description",
        content: "Run your whole business offline with zero cloud fees.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://merobiz.online/" },
    ],
    links: [{ rel: "canonical", href: "https://merobiz.online/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Mero Biz",
          alternateName: ["मेरो बिज", "Karobar Ghar"],
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows, Android",
          description:
            "Offline-first ERP and POS for retail, restaurant, hotel, salon, wholesale and cooperative businesses.",
          downloadUrl: [STORE_URL, PLAY_URL],
          sameAs: [STORE_URL, PLAY_URL],
          author: { "@type": "Person", name: "Sadiksha Rana" },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    animate(page.querySelectorAll("[data-hero-motion]"), {
      opacity: [0, 1],
      y: [24, 0],
      duration: 760,
      delay: stagger(100, { start: 80 }),
      ease: "out(3)",
    });

    const revealItems = page.querySelectorAll<HTMLElement>("[data-scroll-motion]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          animate(entry.target, {
            opacity: [0, 1],
            y: [22, 0],
            duration: 680,
            ease: "out(3)",
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef}>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-eyebrow" data-hero-motion>
              <span className="home-eyebrow-dot" />
              मेरो बिज <span aria-hidden="true">·</span> KAROBAR GHAR
            </p>
            <h1 data-hero-motion>
              Your business,
              <br />
              <span>without limits.</span>
            </h1>
            <p className="home-hero-description" data-hero-motion>
              A complete business system that keeps selling, tracking, and growing — even when the
              internet doesn&apos;t.
            </p>
            <div className="home-hero-actions" data-hero-motion>
              <DownloadButtons light />
              <Link to="/features" className="home-text-link">
                Explore the platform <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="home-hero-promises" data-hero-motion>
              <span>
                <i aria-hidden="true">✓</i> Works offline
              </span>
              <span>
                <i aria-hidden="true">✓</i> No cloud fees
              </span>
            </div>
          </div>

          <div className="home-hero-art" data-hero-motion aria-hidden="true">
            <div className="home-art-glow" />
            <div className="home-dashboard">
              <div className="home-dashboard-top">
                <div className="home-dashboard-brand">
                  <span className="home-dashboard-mark">M</span>
                  <span>Mero Biz</span>
                </div>
                <span className="home-live-status">
                  <i /> All systems ready
                </span>
              </div>
              <div className="home-dashboard-content">
                <div className="home-dashboard-greeting">
                  <div>
                    <span className="home-dashboard-kicker">TUESDAY, 8 DEC</span>
                    <h2>Good morning, Maya</h2>
                  </div>
                  <span className="home-dashboard-avatar">M</span>
                </div>
                <div className="home-dashboard-stats">
                  <div>
                    <span>Today&apos;s sales</span>
                    <strong>₨ 48,250</strong>
                    <small>↑ 18.4% this week</small>
                  </div>
                  <div>
                    <span>Transactions</span>
                    <strong>126</strong>
                    <small>Across 3 counters</small>
                  </div>
                </div>
                <div className="home-dashboard-chart">
                  <div className="home-chart-heading">
                    <span>Sales overview</span>
                    <span>This week⌄</span>
                  </div>
                  <svg viewBox="0 0 520 132" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="sales-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity=".24" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      className="home-chart-area"
                      d="M0 104 C35 94 48 78 82 85 S135 100 170 63 S220 62 258 72 S314 39 350 49 S405 28 438 40 S482 11 520 16 V132 H0Z"
                    />
                    <path
                      className="home-chart-line"
                      d="M0 104 C35 94 48 78 82 85 S135 100 170 63 S220 62 258 72 S314 39 350 49 S405 28 438 40 S482 11 520 16"
                    />
                  </svg>
                  <div className="home-chart-days">
                    <span>MON</span>
                    <span>TUE</span>
                    <span>WED</span>
                    <span>THU</span>
                    <span>FRI</span>
                    <span>SAT</span>
                    <span>SUN</span>
                  </div>
                </div>
                <div className="home-dashboard-footer">
                  <span>
                    <i className="home-stock-dot" /> Stock looking good
                  </span>
                  <span>Last synced just now</span>
                </div>
              </div>
            </div>
            <div className="home-float-card home-float-offline">
              <span className="home-float-icon">⌁</span>
              <span>
                <strong>Still working</strong>
                <small>Even without Wi-Fi</small>
              </span>
            </div>
            <div className="home-float-card home-float-growth">
              <span className="home-growth-icon">↗</span>
              <span>
                <small>Weekly sales</small>
                <strong>+18.4%</strong>
              </span>
            </div>
          </div>
        </div>
        <div className="home-hero-bottom" aria-hidden="true">
          <span>BUILT FOR THE WAY YOU WORK</span>
          <span className="home-bottom-line" />
          <span>RETAIL · FOOD · HOSPITALITY · MORE</span>
        </div>
      </section>

      <section className="home-proof" aria-label="Mero Biz benefits">
        <div className="home-proof-inner">
          <div data-scroll-motion>
            <strong>
              100<span>%</span>
            </strong>
            <p>Offline-first by design</p>
          </div>
          <div data-scroll-motion>
            <strong>
              6<span>-in-1</span>
            </strong>
            <p>Built for your industry</p>
          </div>
          <div data-scroll-motion>
            <strong>
              ₨<span>0</span>
            </strong>
            <p>Monthly cloud charges</p>
          </div>
          <p className="home-proof-note" data-scroll-motion>
            Your data stays yours.
            <br />
            Right on your device.
          </p>
        </div>
      </section>

      <section className="home-industries">
        <div className="home-industries-heading" data-scroll-motion>
          <div>
            <p className="home-section-kicker">ONE SYSTEM. YOUR KIND OF BUSINESS.</p>
            <h2>
              Made for the
              <br />
              <span>work you do.</span>
            </h2>
          </div>
          <div>
            <p>
              From the first sale of the day to the last report at night, Mero Biz brings the tools
              your team needs into one calm, clear workspace.
            </p>
            <Link to="/features" className="home-section-link">
              See all six industries <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="home-industry-grid">
          {features.slice(0, 3).map(([image, title, description], index) => (
            <article key={title} className="home-industry-card" data-scroll-motion>
              <div className="home-industry-image">
                <img src={image} alt={`${title} business using Mero Biz`} loading="lazy" />
                <span>0{index + 1}</span>
              </div>
              <div className="home-industry-copy">
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="home-industry-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="home-industry-bottom">
          <span>AND MORE, ALL IN ONE APP</span>
          <span>WHOLESALE · SALON · COOPERATIVES</span>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
