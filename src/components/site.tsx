import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Menu,
  Music2,
  X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.elevenleaves.mero_biz&pcampaignid=web_share";
export const STORE_URL = "https://apps.microsoft.com/detail/9P5QGP9P0R6T?hl=en-us&gl=AE&ocid=pdpshare";

const navigationLinks = [
  { label: "Features", to: "/features", reloadDocument: false },
  { label: "Pricing", to: "/pricing", reloadDocument: true },
  { label: "Blog", to: "/blog", reloadDocument: false },
  { label: "FAQ", to: "/faq", reloadDocument: false },
  { label: "About", to: "/about", reloadDocument: false },
  { label: "Contact", to: "/contact", reloadDocument: false },
] as const;

const socialPlatforms = [
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "TikTok", Icon: Music2 },
] as const;

export function CTAButton({ children = "Get it on Microsoft Store", light = false }: { children?: ReactNode; light?: boolean }) {
  return (
    <a href={STORE_URL} target="_blank" rel="noreferrer"
      className={`inline-flex items-center rounded-full px-6 py-3 font-semibold transition hover:scale-105 ${light ? "bg-background text-primary" : "bg-accent text-accent-foreground"}`}>
      {children} →
    </a>
  );
}

export function DownloadButtons({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <CTAButton light={light} />
      {PLAY_URL ? (
        <a href={PLAY_URL} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-foreground px-6 py-3 font-semibold text-background transition hover:scale-105">Get it on Google Play →</a>
      ) : (
        <span className="inline-flex items-center rounded-full border border-current px-6 py-3 font-semibold opacity-70">Android (Google Play) — coming soon</span>
      )}
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const l = "text-sm font-medium text-muted-foreground hover:text-foreground [&.active]:text-foreground";
  const mobileLink =
    "block rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground [&.active]:text-foreground";

  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="shrink-0">
            <img src="/images/mero-biz-logo.svg" alt="Mero Biz" className="h-10 w-40" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-4 md:flex">
            {navigationLinks.map(({ label, to, reloadDocument }) => (
              <Link key={to} to={to} reloadDocument={reloadDocument} className={l}>
                {label}
              </Link>
            ))}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Download
            </a>
          </nav>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`border-t py-3 md:hidden ${mobileMenuOpen ? "block" : "hidden"}`}
        >
          <div className="flex flex-col gap-1">
            {navigationLinks.map(({ label, to, reloadDocument }) => (
              <Link
                key={to}
                to={to}
                reloadDocument={reloadDocument}
                className={mobileLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Download
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="hero-gradient rounded-3xl p-10 text-center text-primary-foreground md:p-16">
        <h2 className="font-display text-4xl font-bold md:text-5xl">Run your whole business — offline.</h2>
        <p className="mx-auto mt-4 max-w-xl opacity-85">No mandatory internet. No recurring cloud fees. Install Mero Biz on Windows or Android today.</p>
        <div className="mt-8 flex justify-center"><DownloadButtons /></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t py-8 text-center text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5">
        <p>© 2026 Mero Biz (मेरो बिज) · Offline-first ERP &amp; POS</p>
        <div>
          <p className="mb-2 font-medium text-foreground">Connect with us soon</p>
          <ul className="flex flex-wrap justify-center gap-5">
            {socialPlatforms.map(({ label, Icon }) => (
              <li
                key={label}
                title={`${label} link coming soon`}
                className="inline-flex items-center gap-2"
              >
                <Icon aria-hidden="true" size={16} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export const features = [
  ["/images/feature-retail.jpg", "Retail & Grocery", "Barcode scanning, GRN purchases, FEFO batch tracking, expiry protection and fast counter POS billing."],
  ["/images/feature-restaurant.jpg", "Restaurant & Cafe", "Visual table tabs, 1-click KOT, local Wi-Fi kitchen display, split bills and takeaway tracking."],
  ["/images/feature-hotel.jpg", "Hotel PMS", "Room availability grid, guest KYC register, in-stay folio posting and daily night audits."],
  ["/images/feature-salon.jpg", "Salon, Beauty & Spa", "Workstation floor, live service timers, waiting lounge and advance deposit deductions."],
  ["/images/feature-wholesale.jpg", "Wholesale & Distribution", "Bulk unpacking, tiered pricing, B2B credit terms and route dispatch manifests with COD."],
  ["/images/feature-coop.jpg", "Cooperative Banking", "Member passbooks, reducing-balance EMI loans and statutory reserve fund allocations."],
] as const;

export const posts = [
  { author: "Sadiksha Rana", slug: "why-offline-first", title: "Why offline-first beats the cloud for small businesses", date: "Nov 20, 2026", excerpt: "Internet outages shouldn't stop your counter. Here's how local data keeps you fast and fee-free.", body: ["Most POS systems stop working the moment the internet drops. For a busy shop or restaurant, that means lost sales and angry queues.", "Mero Biz stores all financial, inventory and customer data locally on your device. Billing stays instant, and you never pay a monthly cloud database fee.", "When you do connect, features like IRD CBMS sync run in the background — your business never waits on the network."] },
  { author: "Sadiksha Rana", slug: "nepal-vat-compliance", title: "Staying compliant with the Nepal VAT Act", date: "Nov 12, 2026", excerpt: "Annex 5 & 6 books, tax invoices, credit notes and BS/AD calendars — handled automatically.", body: ["Nepal's VAT rules require proper sales and purchase books, correctly formatted tax invoices, and credit notes.", "Mero Biz generates Annex 5 Sales and Annex 6 Purchase Books, Schedule 5 invoices and Schedule 7 credit notes, with a trailing 12-month VAT threshold meter.", "Dual Bikram Sambat and AD calendars mean your reports always match what the tax office expects."] },
  { author: "Sadiksha Rana", slug: "one-app-six-industries", title: "One app, six industries", date: "Nov 3, 2026", excerpt: "From grocery to hotels to cooperatives — how Mero Biz adapts to the way you work.", body: ["Every business is different. A salon needs service timers; a hotel needs a room grid; a cooperative needs passbooks.", "Mero Biz ships six industry verticals in a single install, so you only see the tools your business needs.", "Growing into a new line of business? Switch on another vertical — no new software required."] },
];

export const faqs = [
  ["Does Mero Biz work without internet?", "Yes. Mero Biz is 100% offline-first. All financial, inventory and customer data is stored locally on your device, so billing and reports work with no internet connection."],
  ["Are there monthly cloud fees?", "No. Because your data lives on your own device, there are zero recurring cloud database fees."],
  ["Which businesses can use Mero Biz?", "Retail and grocery stores, restaurants and cafes, hotels, salons and spas, wholesalers and distributors, and cooperative / micro-finance institutions."],
  ["Is Mero Biz compliant with Nepal VAT rules?", "Yes. It produces Annex 5 Sales and Annex 6 Purchase Books, Schedule 5 tax invoices and Schedule 7 credit notes, supports BS and AD calendars, and can sync with IRD CBMS."],
  ["Does it support Philippines BIR taxes?", "Yes. It is aligned with the EOPT Act (RA 11976 / RR 3-2024), including 12% VAT invoices, non-VAT invoices, 3% percentage tax and the 8% gross income option."],
  ["Where can I download Mero Biz?", "Mero Biz is available for Windows on the Microsoft Store and for Android on Google Play."],
  ["Is my data safe?", "Your data never leaves your device unless you choose to sync, which keeps it private and under your control."],
] as const;

export function Byline({ author, date }: { author: string; date: string }) {
  return (
    <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{author[0]}</div>
      <div><Link to="/about" className="font-semibold text-foreground">{author}</Link> · Founder & developer of Mero Biz · {date}</div>
    </div>
  );
}
