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
  { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/merobizph/" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/merobizph/" },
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
          <p className="mb-2 font-medium text-foreground">Connect with us</p>
          <ul className="flex flex-wrap justify-center gap-5">
            {socialPlatforms.map((platform) => {
              const { label, Icon } = platform;
              const content = (
                <>
                  <Icon aria-hidden="true" size={16} />
                  {label}
                </>
              );

              return (
                <li key={label}>
                  {"href" in platform ? (
                    <a
                      href={platform.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 hover:text-foreground"
                    >
                      {content}
                    </a>
                  ) : (
                    <span
                      title="TikTok link coming soon"
                      className="inline-flex items-center gap-2"
                    >
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <a href="/privacy" className="hover:text-foreground">
          Privacy Policy
        </a>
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

export type BlogContentPart = string | { text: string; href: string; external?: boolean };

export type BlogContentBlock =
  | { type: "paragraph"; content: BlogContentPart[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "rule" };

type BlogFaq = { question: string; answer: string };

type BlogPost = {
  author: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body?: string[];
  content?: BlogContentBlock[];
  faqs?: BlogFaq[];
  authorUrl?: string;
  authorDescription?: string;
  dateModified?: string;
  inLanguage?: string;
  image?: { src: string; alt: string; photoUrl: string; credit: string };
};

export const posts: BlogPost[] = [
  {
    author: "Sadiksha Rana",
    slug: "why-offline-first",
    title: "Why offline-first beats the cloud for small businesses",
    date: "Nov 20, 2026",
    excerpt: "Internet outages shouldn't stop your counter. Here's how local data keeps you fast and fee-free.",
    content: [
      {
        type: "paragraph",
        content: [
          "Most POS systems stop working the moment the internet drops. For a busy shop or restaurant, that means lost sales and angry queues.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Mero Biz stores all financial, inventory and customer data locally on your device. Billing stays instant, and you never pay a monthly cloud database fee.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "When you do connect, features like IRD CBMS sync run in the background — your business never waits on the network. See ",
          { text: "all Mero Biz features", href: "/features" },
          " or compare ",
          { text: "current plan options", href: "/pricing" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Related Guides" },
      {
        type: "paragraph",
        content: [
          "Learn ",
          { text: "why Philippine business owners use Mero Biz", href: "/blog/why-use-mero-biz/" },
          ", follow ",
          { text: "7 practical small business management steps", href: "/blog/small-business-management-philippines/" },
          ", or review ",
          { text: "Nepal VAT compliance features", href: "/blog/nepal-vat-compliance/" },
          ".",
        ],
      },
    ],
  },
  {
    author: "Sadiksha Rana",
    slug: "nepal-vat-compliance",
    title: "Staying compliant with the Nepal VAT Act",
    date: "Nov 12, 2026",
    excerpt: "Annex 5 & 6 books, tax invoices, credit notes and BS/AD calendars — handled automatically.",
    content: [
      {
        type: "paragraph",
        content: [
          "Nepal's VAT rules require proper sales and purchase books, correctly formatted tax invoices, and credit notes.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Mero Biz generates Annex 5 Sales and Annex 6 Purchase Books, Schedule 5 invoices and Schedule 7 credit notes, with a trailing 12-month VAT threshold meter.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Dual Bikram Sambat and AD calendars mean your reports always match what the tax office expects. Browse the ",
          { text: "Mero Biz feature list", href: "/features" },
          " or see ",
          { text: "plan pricing", href: "/pricing" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Related Guides" },
      {
        type: "paragraph",
        content: [
          "See ",
          { text: "why Mero Biz is useful for an operating business", href: "/blog/why-use-mero-biz/" },
          ", or learn ",
          { text: "how offline-first software keeps a counter running", href: "/blog/why-offline-first/" },
          ".",
        ],
      },
    ],
  },
  {
    author: "Sadiksha Rana",
    slug: "one-app-six-industries",
    title: "One app, six industries",
    date: "Nov 3, 2026",
    excerpt: "From grocery to hotels to cooperatives — how Mero Biz adapts to the way you work.",
    content: [
      {
        type: "paragraph",
        content: [
          "Every business is different. A salon needs service timers; a hotel needs a room grid; a cooperative needs passbooks.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Mero Biz ships six industry verticals in a single install, so you only see the tools your business needs.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Growing into a new line of business? Switch on another vertical — no new software required. Compare the ",
          { text: "six industry features", href: "/features" },
          " or read ",
          { text: "why to use Mero Biz", href: "/blog/why-use-mero-biz/" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Related Guides" },
      {
        type: "paragraph",
        content: [
          "For Philippine store owners, start with ",
          { text: "small business management in the Philippines", href: "/blog/small-business-management-philippines/" },
          " or review ",
          { text: "Mero Biz plans and pricing", href: "/pricing" },
          ".",
        ],
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "small-business-management-philippines",
    title: "Small Business Management in the Philippines: 7 Practical Steps",
    date: "Nov 30, 2026",
    excerpt:
      "Learn how Filipino business owners can manage sales, inventory, expenses, and records in 7 practical steps. Run your store like a system.",
    image: {
      src: "/images/blog-small-business-management.jpg",
      alt: "A friendly shopkeeper stands behind shelves of homemade preserves.",
      photoUrl: "https://www.pexels.com/photo/smiling-shopkeeper-with-homemade-preserves-34674788/",
      credit: "Demetra Ioannidou",
    },
    content: [
      {
        type: "paragraph",
        content: [
          "Good small business management in the Philippines comes down to one habit: knowing your numbers every day, not once a month. The Philippine Statistics Authority recorded 1,246,373 business enterprises in 2023, and 99.63% of them are MSMEs, which provide 66.97% of the country's jobs (source: ",
          {
            text: "DTI MSME Statistics",
            href: "https://dti.gov.ph/businesses/msmes/msmeresources/msme-statistics",
            external: true,
          },
          "). Most Filipino business owners are small, and most run on memory, notebooks, and chat messages. This guide gives you seven steps to move from guesswork to a simple system.",
        ],
      },
      { type: "heading", level: 2, text: "Why Small Business Management in the Philippines Needs a System" },
      {
        type: "paragraph",
        content: [
          "ADB data shows wholesale and retail trade made up 48.7% of Philippine MSMEs in 2024 (source: ",
          {
            text: "Manila Bulletin, ADB report",
            href: "https://mb.com.ph/2025/11/13/philippine-msmes-keep-growing-despite-challenges-says-adb",
            external: true,
          },
          "). Nearly half of small businesses sell products, so stock, cash, and pricing decide whether you profit. A busy owner who tracks none of these can sell a lot and still not know if the business is making money.",
        ],
      },
      { type: "heading", level: 2, text: "Step 1: Separate Business Money From Personal Money" },
      {
        type: "paragraph",
        content: [
          "Open a separate account, or at least a separate e-wallet, for the business. Pay yourself a fixed amount. Mixed money is the most common reason owners can't tell profit from cash on hand.",
        ],
      },
      { type: "heading", level: 2, text: "Step 2: Record Every Sale, Every Day" },
      {
        type: "paragraph",
        content: [
          "Write down or log each sale, including credit (utang) and online orders. Do it at closing time at the latest. A daily record shows your best-selling items and your slow days, and it makes month-end easy.",
        ],
      },
      { type: "heading", level: 2, text: "Step 3: Track Inventory Before You Run Out" },
      {
        type: "paragraph",
        content: [
          "For each item, note the quantity on hand, cost, and selling price. Set a reorder point, the stock level at which you buy more. This works for a sari-sari store and a boutique alike. It prevents lost sales from empty shelves and cash stuck in items that don't move.",
        ],
      },
      { type: "heading", level: 2, text: "Step 4: Log Expenses, Including the Small Ones" },
      {
        type: "paragraph",
        content: [
          "Rent, electricity, delivery fees, packaging, and load all count. Small daily expenses add up quickly and are often missing from owners' estimates. Use one list, sorted by category, so you can see where money leaks.",
        ],
      },
      { type: "heading", level: 2, text: "Step 5: Keep Your Government Requirements in Order" },
      {
        type: "paragraph",
        content: [
          "Registered businesses must keep proper records, receipts, and permits (DTI, BIR, and your LGU or barangay). Rules and deadlines change, so confirm current requirements with the ",
          {
            text: "BIR",
            href: "https://www.bir.gov.ph",
            external: true,
          },
          " or a licensed accountant. Clean sales and expense records make that conversation much faster.",
        ],
      },
      { type: "heading", level: 2, text: "Step 6: Review Three Numbers Every Week" },
      { type: "paragraph", content: ["Check these once a week:"] },
      {
        type: "list",
        ordered: true,
        items: [
          "Total sales for the week",
          "Total expenses for the week",
          "Gross profit, which is sales minus the cost of the goods you sold",
        ],
      },
      { type: "paragraph", content: ["If profit drops, you'll catch it in days, not months."] },
      { type: "heading", level: 2, text: "Step 7: Move From Notebook to a Business Management Tool" },
      {
        type: "paragraph",
        content: [
          "Notebooks and spreadsheets work at the start. They break when you add staff, more products, or a second branch: entries get lost, formulas break, and no one can check anything remotely. That's the point to use dedicated software. Read ",
          { text: "why to use Mero Biz", href: "/blog/why-use-mero-biz/" },
          ", built for Philippine business owners who already have a store or business and want to manage it in one place. Compare plans on the ",
          { text: "Mero Biz pricing page", href: "/pricing" },
          " before you decide.",
        ],
      },
      { type: "heading", level: 2, text: "Related Mero Biz Guides" },
      {
        type: "paragraph",
        content: [
          "For holiday preparation, read ",
          { text: "Christmas business tips for Philippine small businesses", href: "/blog/christmas-business-tips-philippines/" },
          ". If internet outages affect your counter, learn ",
          { text: "why offline-first software matters", href: "/blog/why-offline-first/" },
          ", or browse ",
          { text: "Mero Biz features", href: "/features" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "Separate business and personal money first.",
          "Record sales and expenses daily, not monthly.",
          "Track stock with reorder points.",
          "Review sales, expenses, and gross profit weekly.",
          "Move to software when notebooks stop scaling.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      { type: "heading", level: 3, text: "How do I manage a small business in the Philippines as a beginner?" },
      {
        type: "paragraph",
        content: [
          "Start with three habits: separate business and personal money, record daily sales and expenses, and check your profit weekly. Add inventory tracking once your product list grows.",
        ],
      },
      { type: "heading", level: 3, text: "Do I need software for a small store in the Philippines?" },
      {
        type: "paragraph",
        content: [
          "Not on day one. A notebook or spreadsheet works for a single owner with few products. Switch to software when you have staff, many items, or more than one location, because mistakes become costly then.",
        ],
      },
      { type: "heading", level: 3, text: "What records should a small business owner keep?" },
      {
        type: "paragraph",
        content: [
          "Keep sales records, expense receipts, inventory counts, and your registration and permit documents. Ask the BIR or a licensed accountant which books and receipts your business type requires.",
        ],
      },
      { type: "heading", level: 3, text: "How often should I check my inventory?" },
      {
        type: "paragraph",
        content: [
          "Quick-check fast-moving items weekly and do a full count monthly. Set a reorder point for each item so you know when to restock.",
        ],
      },
      { type: "heading", level: 3, text: "How can I tell if my business is really profitable?" },
      {
        type: "paragraph",
        content: [
          "Subtract your costs (goods sold plus rent, utilities, wages, and other expenses) from your sales. If you pay yourself from the till without tracking this, you can't be sure, which is why daily records matter.",
        ],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content: [
          "Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including ",
          { text: "Mero Biz", href: "/" },
          ". Connect on ",
          {
            text: "LinkedIn",
            href: "https://www.linkedin.com/in/ajep-aguirre/",
            external: true,
          },
          ".",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Sources: Philippine Statistics Authority and DTI MSME statistics (2023); ADB MSME report via Manila Bulletin (Nov 2025).",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I manage a small business in the Philippines as a beginner?",
        answer:
          "Start with three habits: separate business and personal money, record daily sales and expenses, and check your profit weekly. Add inventory tracking once your product list grows.",
      },
      {
        question: "Do I need software for a small store in the Philippines?",
        answer:
          "Not on day one. A notebook or spreadsheet works for a single owner with few products. Switch to software when you have staff, many items, or more than one location, because mistakes become costly then.",
      },
      {
        question: "What records should a small business owner keep?",
        answer:
          "Keep sales records, expense receipts, inventory counts, and your registration and permit documents. Ask the BIR or a licensed accountant which books and receipts your business type requires.",
      },
      {
        question: "How often should I check my inventory?",
        answer:
          "Quick-check fast-moving items weekly and do a full count monthly. Set a reorder point for each item so you know when to restock.",
      },
      {
        question: "How can I tell if my business is really profitable?",
        answer:
          "Subtract your costs (goods sold plus rent, utilities, wages, and other expenses) from your sales. If you pay yourself from the till without tracking this, you can't be sure, which is why daily records matter.",
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "why-use-mero-biz",
    title: "Why Use Mero Biz? Honest Strengths and Weaknesses",
    date: "Dec 12, 2026",
    excerpt:
      "Why should Philippine business owners use Mero Biz? Read the strengths, weaknesses, who it fits, pricing basics, and FAQs before you decide.",
    image: {
      src: "/images/blog-why-use-mero-biz.jpg",
      alt: "A woman using her phone inside a small local shop.",
      photoUrl: "https://www.pexels.com/photo/woman-using-phone-in-a-small-local-shop-37212313/",
      credit: "Mico Medel",
    },
    content: [
      {
        type: "paragraph",
        content: [
          "Mero Biz is a business management application for Philippine business owners who already run a store or business. You should consider it if notebooks and spreadsheets no longer keep up with your sales, stock, and expenses. It is not necessary for a very small stall with a handful of items.",
        ],
      },
      { type: "heading", level: 2, text: "What Is Mero Biz?" },
      {
        type: "paragraph",
        content: [
          "Mero Biz brings sales, inventory, expenses, customer records, and POS billing into one ",
          { text: "offline-first business system", href: "/blog/why-offline-first/" },
          ". It is built for existing Philippine businesses that want reliable daily records without depending on a constant internet connection.",
        ],
      },
      { type: "heading", level: 2, text: "Why Should a Philippine Business Start Using Mero Biz?" },
      { type: "heading", level: 3, text: "1. You Stop Guessing and Start Knowing Your Numbers" },
      {
        type: "paragraph",
        content: [
          "Many owners only learn whether they made money at the end of the month, if at all. Daily sales and expense records let you catch a drop in sales or a spike in costs within days.",
        ],
      },
      { type: "heading", level: 3, text: "2. You Replace Scattered Records With One System" },
      {
        type: "paragraph",
        content: [
          "Sales in a notebook, orders in Messenger, and expenses in your head create gaps and disagreements. A shared record reduces lost entries and makes it easier to check what was sold or paid.",
        ],
      },
      { type: "heading", level: 3, text: "3. You Can Grow Without the Chaos" },
      {
        type: "paragraph",
        content:
          ["Adding staff, products, or a second branch can quickly break manual records. Starting a consistent system before that point is easier than repairing messy records later."],
      },
      { type: "heading", level: 3, text: "4. Your Data Is Available Without an Internet Connection" },
      {
        type: "paragraph",
        content:
          [
            "Mero Biz is offline-first, with financial, inventory, and customer data stored on your device. That keeps billing and reports usable during internet outages and helps avoid lost sales at the counter. Read ",
            { text: "why offline-first beats the cloud", href: "/blog/why-offline-first/" },
            ".",
          ],
      },
      { type: "heading", level: 3, text: "5. Pricing Is Built for Philippine Owners" },
      {
        type: "paragraph",
        content: [
          "Mero Biz offers Basic, Professional, and Premium plans for 3 months, 6 months, or one year. Select a plan and term to view its price. ",
          { text: "Compare Mero Biz plans and pricing", href: "/pricing" },
          " for current pricing.",
        ],
      },
      { type: "heading", level: 2, text: "Mero Biz Strengths" },
      {
        type: "list",
        items:
          [
            "Flexible terms: choose 3 months, 6 months, or one year.",
            "Pesos for Philippine users: no currency guesswork when you budget.",
            "Built for existing businesses: sales, stock, expenses, and customer records can live in one place.",
            "Fast counter operations: POS billing works with the offline-first system.",
            "Offline access: billing and reports do not have to stop when the internet is unavailable.",
          ],
      },
      { type: "heading", level: 2, text: "Mero Biz Weaknesses and When It Is Not the Right Fit" },
      {
        type: "list",
        items:
          [
            "It is a paid subscription. A notebook costs almost nothing, so you need to be sure the time and money you save justify the plan.",
            "It needs a daily habit. Software is only as good as the data you enter; reports will not be reliable if sales and expenses are skipped.",
            "There is a short learning curve. Allow a few days to set up items and become comfortable with daily use.",
            "It may be more than a tiny stall needs. A single-owner stall with a handful of items may still be fine with a notebook.",
          ],
      },
      { type: "heading", level: 2, text: "Is Mero Biz Right for You?" },
      {
        type: "paragraph",
        content:
          ["Mero Biz is a good fit for a store with many items and daily sales, a business with staff or multiple locations, or an owner who needs to track stock, credit, and expenses. It may be unnecessary for a very small operation without a daily record problem."],
      },
      { type: "heading", level: 2, text: "How to Get Started" },
      {
        type: "list",
        ordered: true,
        items:
          [
            "Open the Mero Biz pricing page and choose a plan length.",
            "Add your business details and your main items.",
            "Record daily sales for one week, then add stock and expense tracking.",
          ],
      },
      {
        type: "paragraph",
        content: [
          "Need a complete setup checklist? Follow ",
          { text: "7 practical small business management steps", href: "/blog/small-business-management-philippines/" },
          ", then prepare for busy periods with ",
          { text: "Christmas business tips for Philippine stores", href: "/blog/christmas-business-tips-philippines/" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items:
          [
            "Mero Biz is for Philippine business owners who have outgrown scattered records.",
            "Strengths include flexible plans, Philippine peso pricing, POS billing, inventory records, and offline use.",
            "Weaknesses include subscription cost, a daily data-entry habit, and a short setup period.",
            "Start with daily sales, then add stock and expenses.",
          ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      { type: "heading", level: 3, text: "What is Mero Biz?" },
      {
        type: "paragraph",
        content:
          ["Mero Biz is a business management application for Philippine business owners who already have a store or business and want to manage sales, stock, expenses, and customer records in one place."],
      },
      { type: "heading", level: 3, text: "Who should use Mero Biz?" },
      {
        type: "paragraph",
        content:
          ["Owners who have outgrown notebooks and spreadsheets, especially businesses with many items, staff, or more than one location, and owners who need daily operating reports."],
      },
      { type: "heading", level: 3, text: "How much does Mero Biz cost?" },
      {
        type: "paragraph",
        content:
          ["Mero Biz offers Basic, Professional, and Premium plans for 3 months, 6 months, or one year. Check the pricing page to compare features and view current prices."],
      },
      { type: "heading", level: 3, text: "Do I really need a business app for a small store?" },
      {
        type: "paragraph",
        content:
          ["Not always. A single-owner stall with a handful of items can manage with a notebook. An app becomes worthwhile when you have more products, staff, or locations and mistakes begin costing money."],
      },
      { type: "heading", level: 3, text: "Is Mero Biz hard to learn?" },
      {
        type: "paragraph",
        content:
          ["Any new tool takes a few days of setup and the habit of entering data daily. Start with daily sales, then add inventory and expenses once that routine feels easy."],
      },
      { type: "heading", level: 3, text: "Can I move from a notebook or spreadsheet to Mero Biz?" },
      {
        type: "paragraph",
        content:
          ["Yes. Start with today's sales and add your item list, while keeping your old notebook as an archive for earlier records."],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content:
          ["Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including Mero Biz."],
      },
    ],
    faqs: [
      {
        question: "What is Mero Biz?",
        answer:
          "Mero Biz is a business management application for Philippine business owners who already have a store or business and want to manage sales, stock, expenses, and customer records in one place.",
      },
      {
        question: "Who should use Mero Biz?",
        answer:
          "Owners who have outgrown notebooks and spreadsheets, such as stores with many items, staff, or more than one location.",
      },
      {
        question: "How much does Mero Biz cost?",
        answer:
          "Mero Biz offers Basic, Professional, and Premium plans for 3 months, 6 months, or one year. Check the pricing page to compare features and view current prices.",
      },
      {
        question: "Do I really need a business app for a small store?",
        answer:
          "Not always. A single-owner stall with a handful of items can manage with a notebook. An app becomes worth it when your product list, staff, or locations make manual records unreliable.",
      },
      {
        question: "Is Mero Biz hard to learn?",
        answer:
          "It takes a few days to set up items and build a daily data-entry habit. Start with sales before adding inventory and expenses.",
      },
      {
        question: "Can I move from a notebook or spreadsheet to Mero Biz?",
        answer:
          "Yes. Start fresh from today's sales and add your item list, then keep the old records as an archive.",
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "christmas-business-tips-philippines",
    title: "Christmas Business Tips Philippines: 7 Ways to Prepare Your Business",
    date: "Dec 6, 2026",
    excerpt:
      "Prepare your Philippine small business for Christmas: 13th month pay, inventory, cash flow, and sales tracking. Seven practical tips for the holiday rush.",
    content: [
      {
        type: "paragraph",
        content: [
          "In the Philippines, Christmas is the busiest season for many small businesses. Customers shop for Noche Buena, gifts, and parties, and Simbang Gabi begins on December 16. These Christmas business tips help you prepare in the weeks you have left, from your 13th month pay obligation to your year-end records.",
        ],
      },
      { type: "heading", level: 2, text: "1. Plan for the 13th Month Pay Deadline" },
      {
        type: "paragraph",
        content: [
          "If you have employees, this is your first obligation. The Department of Labor and Employment (DOLE) reminded private-sector employers to release the 13th month pay on or before December 24, 2026, under ",
          {
            text: "Labor Advisory 21, Series of 2026",
            href: "https://www.sunstar.com.ph/cebu/a-month-of-work-earns-you-13th-month-pay",
            external: true,
          },
          ". DOLE has also said ",
          {
            text: "no requests for exemptions or deferred payments will be allowed",
            href: "https://filipinotimes.net/?p=308010",
            external: true,
          },
          ".",
        ],
      },
      {
        type: "list",
        items: [
          "Employees who worked at least one month during the year are entitled, including those who resigned or were terminated before December.",
          "The minimum is one-twelfth of the total basic salary earned during the year.",
          "Other bonuses cannot replace it.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "DOLE has said extra benefits are voluntary and ",
          {
            text: "separate from the legally required 13th month pay",
            href: "https://cebudailynews.inquirer.net/677504/13th-month-pay-cannot-be-substituted-by-other-allowances-dole-bwc",
            external: true,
          },
          ".",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Compute the total now and set the cash aside before you buy extra stock. For questions, call the DOLE hotline at 1349. Confirm your specific case with DOLE or a licensed accountant.",
        ],
      },
      { type: "heading", level: 2, text: "2. Stock Your Best Sellers Early" },
      {
        type: "paragraph",
        content: [
          "Look at what sold best last Christmas and what sold out first. Order those items before suppliers run short or raise prices. Buy slow-moving items in small batches only. Cash stuck in unsold stock is a common Christmas mistake for small stores.",
        ],
      },
      { type: "heading", level: 2, text: "3. Check Your Margins Before Any Promo" },
      {
        type: "paragraph",
        content: [
          "A Christmas sale feels good until you find you sold at no profit. For each promo item, write down the cost, the selling price, and the price after the discount. If the profit per item is too thin, offer a bundle instead of a straight discount.",
        ],
      },
      { type: "heading", level: 2, text: "4. Protect Your Cash Flow" },
      {
        type: "paragraph",
        content: [
          "December brings big inflows and big outflows: supplier payments, 13th month pay, extra staff hours, and delivery costs. Make a simple list of what you must pay each week through January. Collect any unpaid utang from customers before the holidays, when everyone is busy and spending.",
        ],
      },
      { type: "heading", level: 2, text: "5. Track Sales Every Day During the Rush" },
      {
        type: "paragraph",
        content: [
          "Busy days make owners skip record-keeping, and that's when mistakes happen. At closing time each day, record total sales, top-selling items, and what needs restocking. Daily numbers tell you whether to reorder tomorrow instead of next week.",
        ],
      },
      { type: "heading", level: 2, text: "6. Keep Clean Records for Your Year-End Review" },
      {
        type: "paragraph",
        content: [
          "Organized records make January easier. You'll need them for your accountant, your ",
          { text: "BIR", href: "https://www.bir.gov.ph", external: true },
          " requirements, and DOLE reporting if you have employees. Employers are asked to report 13th month pay compliance through the ",
          {
            text: "DOLE Online Compliance Portal",
            href: "https://reports.dole.gov.ph/",
            external: true,
          },
          ", with a deadline in January. Check the current advisory for the exact date.",
        ],
      },
      { type: "heading", level: 2, text: "7. Review What Worked, Then Plan January" },
      {
        type: "paragraph",
        content: [
          "After the rush, compare your total sales, expenses, and profit against last month. Note your best items, your slowest days, and what you'd do differently. This review is the basis for your 2027 plan.",
        ],
      },
      { type: "heading", level: 2, text: "Turn Daily Records Into a Repeatable System" },
      {
        type: "paragraph",
        content: [
          "Holiday planning is easier when it follows a year-round record-keeping habit. Use ",
          { text: "7 practical small business management steps", href: "/blog/small-business-management-philippines/" },
          " to separate money, track stock, and review profit. You can also see ",
          { text: "why Mero Biz may fit an existing Philippine business", href: "/blog/why-use-mero-biz/" },
          " or compare ",
          { text: "Mero Biz features", href: "/features" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "What Mero Biz Can Do for Your Business This Christmas" },
      {
        type: "paragraph",
        content: [
          "Mero Biz is built for Philippine business owners who already have a store or business and want to manage it in one place. For the Christmas season, it can help you:",
        ],
      },
      {
        type: "list",
        items: [
          "Process counter sales with POS billing and keep sales records for your daily review.",
          "Monitor stock with barcode scanning, batch tracking, and expiry protection.",
          "Keep financial, inventory, and customer data on your device so billing and reports remain available offline.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "See the available plans on the ",
          { text: "Mero Biz pricing page", href: "/pricing" },
          ", and start before the rush, not in the middle of it.",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "Release 13th month pay on or before December 24, 2026.",
          "Stock your best sellers early and buy slow items in small batches.",
          "Compute margins before any promo.",
          "Track sales daily, even on the busiest days.",
          "Keep clean records for your January review and reporting.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      {
        type: "heading",
        level: 3,
        text: "When is the 13th month pay deadline in 2026?",
      },
      {
        type: "paragraph",
        content: [
          "Private-sector employers must release 13th month pay on or before December 24, 2026. DOLE has said no exemptions or deferred payments are allowed.",
        ],
      },
      { type: "heading", level: 3, text: "Who is entitled to 13th month pay?" },
      {
        type: "paragraph",
        content: [
          "Rank-and-file private-sector employees who worked at least one month during the year are entitled, including those who resigned or were terminated before December. The minimum is one-twelfth of the total basic salary earned during the year.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "How do I prepare my small business for Christmas?",
      },
      {
        type: "paragraph",
        content: [
          "Plan your 13th month pay budget, stock your best-selling items early, check your margins before running promos, protect your cash flow, track sales daily, and keep clean records for your year-end review.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "How much inventory should I buy for Christmas?",
      },
      {
        type: "paragraph",
        content: [
          "Start from last year's sales of each item, add a realistic growth estimate, and avoid buying slow-moving items in bulk. If you have no records yet, buy in smaller batches and restock the items that sell out first.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Should I run Christmas discounts?",
      },
      {
        type: "paragraph",
        content: [
          "Only after you compute your margin. A discount that cuts profit to zero means more sales but no gain. Test a bundle or a small discount on selected items first.",
        ],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content: [
          "Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including ",
          { text: "Mero Biz", href: "/" },
          ". Connect on ",
          {
            text: "LinkedIn",
            href: "https://www.linkedin.com/in/ajep-aguirre/",
            external: true,
          },
          ".",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Sources: DOLE Labor Advisory 21, Series of 2026 (via SunStar); DOLE-BWC statements (via Cebu Daily News); Filipino Times. This article is general information, not legal or tax advice.",
        ],
      },
    ],
    faqs: [
      {
        question: "When is the 13th month pay deadline in 2026?",
        answer:
          "Private-sector employers must release 13th month pay on or before December 24, 2026. DOLE has said no exemptions or deferred payments are allowed.",
      },
      {
        question: "Who is entitled to 13th month pay?",
        answer:
          "Rank-and-file private-sector employees who worked at least one month during the year are entitled, including those who resigned or were terminated before December. The minimum is one-twelfth of the total basic salary earned during the year.",
      },
      {
        question: "How do I prepare my small business for Christmas?",
        answer:
          "Plan your 13th month pay budget, stock your best-selling items early, check your margins before running promos, protect your cash flow, track sales daily, and keep clean records for your year-end review.",
      },
      {
        question: "How much inventory should I buy for Christmas?",
        answer:
          "Start from last year's sales of each item, add a realistic growth estimate, and avoid buying slow-moving items in bulk. If you have no records yet, buy in smaller batches and restock the items that sell out first.",
      },
      {
        question: "Should I run Christmas discounts?",
        answer:
          "Only after you compute your margin. A discount that cuts profit to zero means more sales but no gain. Test a bundle or a small discount on selected items first.",
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "notebook-vs-excel-vs-business-app",
    title: "Notebook vs Excel vs Business App: What Works for a Small Store?",
    date: "Dec 13, 2026",
    dateModified: "Dec 13, 2026",
    inLanguage: "en-PH",
    excerpt:
      "Notebook, Excel, or business app? Compare cost, speed, and risk for Philippine small stores, and learn when it's time to switch. Includes a quick checklist.",
    image: {
      src: "/images/blog-notebook-vs-excel.jpg",
      alt: "A laptop, notebook, and financial charts arranged on a workspace.",
      photoUrl: "https://www.pexels.com/photo/white-printer-paper-on-brown-table-8062366/",
      credit: "Nataliya Vaitkevich",
    },
    content: [
      { type: "heading", level: 2, text: "Quick Answer" },
      {
        type: "paragraph",
        content: [
          "A notebook works for a tiny stall with a few items. Excel or Google Sheets works for one careful owner with a moderate product list. A business app works best once you have staff, many items, or more than one location. The right choice depends on how many things you track and how many people touch the records, not on which tool sounds more modern.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Why This Choice Matters for Philippine Small Stores",
      },
      {
        type: "paragraph",
        content: [
          "Most small stores in the Philippines start with a notebook, and that is fine. The problem is not the tool. The problem is staying with it after the business outgrows it, when missed entries start costing real pesos. Here is how each option compares.",
        ],
      },
      { type: "heading", level: 2, text: "Option 1: The Notebook" },
      { type: "heading", level: 3, text: "Strengths" },
      {
        type: "list",
        items: [
          "Costs almost nothing and needs no internet or electricity.",
          "Zero learning curve. Everyone can use it on day one.",
          "Good for building the habit of writing down every sale.",
        ],
      },
      { type: "heading", level: 3, text: "Weaknesses" },
      {
        type: "list",
        items: [
          "Adding up totals by hand is slow and easy to get wrong.",
          "One lost or wet notebook means lost records.",
          "You can't check it away from the store, and it's hard to share with a partner or staff.",
          'Finding "what sold best last month?" means flipping through pages.',
        ],
      },
      {
        type: "paragraph",
        content: ["Best for: a single-owner stall with a few items."],
      },
      { type: "heading", level: 2, text: "Option 2: Excel or Google Sheets" },
      { type: "heading", level: 3, text: "Strengths" },
      {
        type: "list",
        items: [
          "Free or low cost, and flexible. You can build exactly the columns you want.",
          "Formulas do the adding for you.",
          "Google Sheets can be opened on a phone and shared.",
        ],
      },
      { type: "heading", level: 3, text: "Weaknesses" },
      {
        type: "list",
        items: [
          "One wrong formula or deleted cell can quietly ruin your totals.",
          "You must design and maintain the sheet yourself, which takes time and skill.",
          "Several people editing the same file leads to mix-ups and overwritten entries.",
          "Stock does not update itself when you make a sale unless you build that logic.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Best for: one organized owner with a moderate item list who is comfortable with spreadsheets.",
        ],
      },
      { type: "heading", level: 2, text: "Option 3: A Business App" },
      { type: "heading", level: 3, text: "Strengths" },
      {
        type: "list",
        items: [
          "Sales, stock, and expenses live in one place instead of three.",
          "Less manual computing means fewer arithmetic mistakes.",
          "Multiple people can enter data without overwriting each other.",
          "Reports are available in minutes, not an evening of adding.",
        ],
      },
      { type: "heading", level: 3, text: "Weaknesses" },
      {
        type: "list",
        items: [
          "It usually costs a subscription fee.",
          "It takes a few days to set up your items and learn the screens.",
          "It only helps if someone enters the data daily.",
        ],
      },
      {
        type: "paragraph",
        content: ["Best for: stores with staff, many items, or more than one location."],
      },
      { type: "heading", level: 2, text: "Side-by-Side Comparison" },
      {
        type: "table",
        headers: ["Factor", "Notebook", "Excel / Google Sheets", "Business App"],
        rows: [
          ["Cost", "Almost free", "Free to low", "Subscription"],
          ["Setup time", "None", "Hours to days", "A few days"],
          ["Risk of math errors", "High", "Medium", "Lower"],
          ["Works for several staff", "Poor", "Fair", "Good"],
          ["Check from anywhere", "No", "If online", "Yes, if the app is online"],
          ["Quick reports", "Slow", "If you build them", "Faster"],
          ["Best for", "Tiny stalls", "One organized owner", "Growing stores"],
        ],
      },
      { type: "heading", level: 2, text: 'The Hidden Cost of "Free"' },
      {
        type: "paragraph",
        content: [
          'A notebook and a spreadsheet cost little in pesos, but they cost time and accuracy. Here is an illustration. If a busy store misses or mis-adds just ₱200 a day, that is ₱6,000 a month, more than many people spend on a software plan. This is an example, not a statistic, so count your own: how many entries do you miss or fix each week?',
        ],
      },
      { type: "heading", level: 2, text: "5 Signs It's Time to Switch" },
      {
        type: "list",
        ordered: true,
        items: [
          "You can't say how much you earned this week without an hour of adding.",
          "You've run out of an item you thought was in stock.",
          "Staff enter sales and the numbers don't match the cash.",
          "You have more than one branch or sales channel.",
          "You avoid checking your numbers because it's too much work.",
        ],
      },
      {
        type: "paragraph",
        content: ["If three or more apply, you have likely outgrown your current tool."],
      },
      { type: "heading", level: 2, text: "How to Switch Without Losing Your Records" },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick a clean start date, such as the first day of the month.",
          "Keep your old notebook or sheet as an archive. You don't need to retype everything.",
          "Enter your item list and current stock once.",
          "Record only daily sales for the first week. Add expenses and stock tracking after.",
          "Compare against your old method for the first week to catch mistakes.",
        ],
      },
      { type: "heading", level: 2, text: "Where Mero Biz Fits" },
      {
        type: "paragraph",
        content: [
          "Mero Biz is a business management app built for Philippine business owners who already have a store or business. It offers Basic, Professional, and Premium plans for 3 months, 6 months, or one year. Its POS billing records counter sales, while its inventory tools include barcode scanning, batch tracking, and expiry protection. Because it is offline-first, billing and reports remain available without an internet connection.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "If you are still at the notebook stage and your store is small, keep the notebook. When the signs above start to appear, that is the time to switch.",
        ],
      },
      { type: "heading", level: 2, text: "Not Sure Which One You Need?" },
      {
        type: "paragraph",
        content: [
          "See how Mero Biz plans work and decide when the time is right for your store: ",
          { text: "View Mero Biz Plans and Pricing", href: "/pricing" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "A notebook works for tiny stalls. Excel works for one organized owner. An app works for growing stores.",
          'The cost of "free" tools is time and unnoticed mistakes.',
          "Switch when you have staff, many items, or multiple branches.",
          "Move with a clean start date and keep the old records as an archive.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      {
        type: "heading",
        level: 3,
        text: "Is Excel good enough for a small business?",
      },
      {
        type: "paragraph",
        content: [
          "Yes, for one owner with a modest product list and the habit of keeping the file updated. It becomes risky when several people edit it, when formulas break, or when you need to check numbers away from your computer.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "When should I switch from a notebook to an app?",
      },
      {
        type: "paragraph",
        content: [
          "Switch when you have staff, many items, more than one location, or when you can no longer answer 'how much did we earn this week?' in a few minutes.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "What is the cheapest way to track sales for a small store?",
      },
      {
        type: "paragraph",
        content: [
          "A notebook is the cheapest in money, and a free spreadsheet is cheap and more flexible. The real cost is your time and the mistakes that go unnoticed, so count those too.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Can I use a notebook and an app together?",
      },
      {
        type: "paragraph",
        content: [
          "Yes, during the move. Keep the notebook as an archive of past records and start recording new sales in the app from a clear start date.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "What should I record every day in my store?",
      },
      {
        type: "paragraph",
        content: [
          "Record total sales, what sold, what you bought or spent, and any utang given or collected. Add a stock check for fast-moving items.",
        ],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content: [
          "Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including ",
          { text: "Mero Biz", href: "/" },
          ". Connect on ",
          {
            text: "LinkedIn",
            href: "https://www.linkedin.com/in/ajep-aguirre/",
            external: true,
          },
          ".",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Excel good enough for a small business?",
        answer:
          "Yes, for one owner with a modest product list and the habit of keeping the file updated. It becomes risky when several people edit it, when formulas break, or when you need to check numbers away from your computer.",
      },
      {
        question: "When should I switch from a notebook to an app?",
        answer:
          "Switch when you have staff, many items, more than one location, or when you can no longer answer 'how much did we earn this week?' in a few minutes.",
      },
      {
        question: "What is the cheapest way to track sales for a small store?",
        answer:
          "A notebook is the cheapest in money, and a free spreadsheet is cheap and more flexible. The real cost is your time and the mistakes that go unnoticed, so count those too.",
      },
      {
        question: "Can I use a notebook and an app together?",
        answer:
          "Yes, during the move. Keep the notebook as an archive of past records and start recording new sales in the app from a clear start date.",
      },
      {
        question: "What should I record every day in my store?",
        answer:
          "Record total sales, what sold, what you bought or spent, and any utang given or collected. Add a stock check for fast-moving items.",
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "how-to-compute-profit-margin-philippines",
    title: "How to Compute Profit Margin and Price Your Products",
    date: "Dec 17, 2026",
    dateModified: "Dec 17, 2026",
    inLanguage: "en-PH",
    excerpt:
      "Learn how to compute profit margin in the Philippines, avoid the markup vs margin mix-up, and price your products with clear peso examples.",
    content: [
      { type: "heading", level: 2, text: "Quick Answer" },
      {
        type: "paragraph",
        content: [
          "To compute profit margin, subtract your cost from your selling price, then divide by the selling price. Example: an item that costs ₱80 and sells for ₱100 earns ₱20, which is a 20% margin. To price a product, add up your full cost per item first, then choose the margin you need.",
        ],
      },
      { type: "heading", level: 2, text: "Why Pricing Is Where Most Small Stores Lose Money" },
      {
        type: "paragraph",
        content: [
          "Many Philippine owners price by copying a neighbor or by adding whatever feels right. That works until costs rise, a promo starts, or a delivery fee appears. The fix is simple arithmetic that you can do with a calculator. All peso figures in this post are made-up examples, so use your own costs.",
        ],
      },
      { type: "heading", level: 2, text: "Markup vs Margin: The Most Common Mix-Up" },
      {
        type: "paragraph",
        content: ["These two sound alike but give different numbers for the same sale."],
      },
      {
        type: "table",
        headers: ["Measure", "Formula", "Example: cost ₱80, price ₱100"],
        rows: [
          ["Profit", "Price - Cost", "₱20"],
          ["Markup", "Profit ÷ Cost", "₱20 ÷ ₱80 = 25%"],
          ["Margin", "Profit ÷ Price", "₱20 ÷ ₱100 = 20%"],
        ],
      },
      {
        type: "paragraph",
        content: [
          "If you want a 30% margin but add a 30% markup to an ₱80 item, you price it at ₱104. Your real margin is only about 23% (₱24 ÷ ₱104). You earn less than you planned.",
        ],
      },
      { type: "heading", level: 2, text: "Three Worked Examples in Pesos" },
      { type: "heading", level: 3, text: "Example 1: A Resold Item" },
      {
        type: "paragraph",
        content: ["You buy a product for ₱80 and sell it for ₱100."],
      },
      {
        type: "list",
        items: ["Profit: ₱100 - ₱80 = ₱20", "Margin: ₱20 ÷ ₱100 = 20%"],
      },
      { type: "heading", level: 3, text: "Example 2: A Food or Drink Item" },
      {
        type: "paragraph",
        content: [
          "A milk tea costs ₱30 in ingredients and ₱8 in cup, lid, and straw, so ₱38 in total. You sell it for ₱80.",
        ],
      },
      {
        type: "list",
        items: ["Profit: ₱80 - ₱38 = ₱42", "Margin: ₱42 ÷ ₱80 = 52.5%"],
      },
      {
        type: "paragraph",
        content: [
          "That looks large, but it ignores rent, electricity, and your labor.",
        ],
      },
      { type: "heading", level: 3, text: "Example 3: A Bundle" },
      {
        type: "paragraph",
        content: [
          "Three items each cost ₱50 and sell for ₱70 separately (₱210 total). You offer all three for ₱190.",
        ],
      },
      {
        type: "list",
        items: [
          "Selling separately: profit ₱60, margin ₱60 ÷ ₱210 = 28.6%",
          "As a bundle: profit ₱40, margin ₱40 ÷ ₱190 = 21.1%",
        ],
      },
      {
        type: "paragraph",
        content: [
          "The bundle may bring in more customers, but you earn ₱20 less per sale. Decide whether the extra volume makes up for it.",
        ],
      },
      { type: "heading", level: 2, text: "Costs Owners Forget" },
      {
        type: "paragraph",
        content: ["A price based only on what you paid the supplier is too low. Add these before you set a price:"],
      },
      {
        type: "list",
        items: [
          "Packaging: bags, boxes, tape, labels.",
          "Delivery and transport: bringing stock in and sending orders out.",
          "Platform and payment fees: marketplace, e-wallet, or card fees.",
          "Wastage and spoilage: expired, damaged, or lost items.",
          "A share of fixed costs: rent, electricity, internet, wages, and your own pay.",
        ],
      },
      { type: "heading", level: 2, text: "A Simple Check: Is My Price Too Low?" },
      {
        type: "list",
        ordered: true,
        items: [
          "List your direct cost per item (₱80 in our first example).",
          "Add your monthly fixed costs, such as ₱15,000.",
          "Estimate monthly sales, such as 1,500 items.",
          "Divide: ₱15,000 ÷ 1,500 = ₱10 per item.",
          "Your true cost is ₱80 + ₱10 = ₱90.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "At a price of ₱100, you earn ₱10 per item, a 10% margin, not the 20% you thought. If sales drop, that ₱10 shrinks fast.",
        ],
      },
      { type: "heading", level: 2, text: "The Pricing Formula" },
      {
        type: "paragraph",
        content: ["Price = Cost ÷ (1 - desired margin)"],
      },
      {
        type: "paragraph",
        content: [
          "Example: your true cost is ₱80 and you want a 30% margin. ₱80 ÷ 0.70 = ₱114.29. Round up to ₱115. Check: (₱115 - ₱80) ÷ ₱115 = 30.4%.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Then compare the result with competitors. If you are far above them, look for ways to cut costs before cutting your price.",
        ],
      },
      { type: "heading", level: 2, text: "How Discounts Eat Your Profit" },
      {
        type: "paragraph",
        content: [
          "This table uses an item that costs ₱80 and sells for ₱100, giving a 20% margin.",
        ],
      },
      {
        type: "table",
        headers: ["Discount", "New price", "Profit per item", "New margin", "Profit lost"],
        rows: [
          ["None", "₱100", "₱20", "20.0%", "0%"],
          ["5%", "₱95", "₱15", "15.8%", "25%"],
          ["10%", "₱90", "₱10", "11.1%", "50%"],
          ["15%", "₱85", "₱5", "5.9%", "75%"],
          ["20%", "₱80", "₱0", "0%", "100%"],
        ],
      },
      {
        type: "paragraph",
        content: [
          "A 10% discount halves your profit per item, so you must sell twice as many to earn the same total. A 20% discount means selling at cost. Run this math before any sale. See our guide to ",
          {
            text: "Christmas business tips for the Philippines",
            href: "/blog/christmas-business-tips-philippines",
          },
          " for how to plan promos.",
        ],
      },
      { type: "heading", level: 2, text: "Where Mero Biz Fits" },
      {
        type: "paragraph",
        content: [
          "Computing margin by hand works for a few items. With many products, changing costs, and running discounts, the numbers get hard to keep current. Mero Biz helps Philippine business owners record purchases, maintain inventory costs, process POS sales, track expenses, and review profit reports in one place.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Still using a notebook or spreadsheet? Read ",
          {
            text: "Notebook vs Excel vs Business App",
            href: "/blog/notebook-vs-excel-vs-business-app",
          },
          " to see which tool fits your store.",
        ],
      },
      { type: "heading", level: 2, text: "Know Your Real Profit Before You Set Your Next Price" },
      {
        type: "paragraph",
        content: [
          "See how Mero Biz can help you keep your costs and sales in one place. ",
          { text: "View Mero Biz plans and pricing", href: "/pricing" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "Margin = (price - cost) ÷ price. Markup = (price - cost) ÷ cost.",
          "Price from your full cost, including packaging, fees, wastage, and fixed expenses.",
          "Use price = cost ÷ (1 - desired margin) to set a price from the margin you want.",
          "A 10% discount can cut profit per item in half.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      { type: "heading", level: 3, text: "What is the formula for profit margin?" },
      {
        type: "paragraph",
        content: [
          "Profit margin = (selling price - cost) ÷ selling price, then multiplied by 100. If an item costs ₱80 and sells for ₱100, the profit is ₱20 and the margin is 20%.",
        ],
      },
      { type: "heading", level: 3, text: "What is the difference between markup and margin?" },
      {
        type: "paragraph",
        content: [
          "Markup is profit divided by cost. Margin is profit divided by selling price. The same ₱80 item sold at ₱100 has a 25% markup but a 20% margin.",
        ],
      },
      { type: "heading", level: 3, text: "How do I price a product I resell?" },
      {
        type: "paragraph",
        content: [
          "Add packaging, delivery, fees, wastage, and a share of monthly expenses to the supplier cost. Decide on a margin, then use price = cost ÷ (1 - margin).",
        ],
      },
      { type: "heading", level: 3, text: "How much profit margin should a small store aim for?" },
      {
        type: "paragraph",
        content: [
          "It depends on the products, rent, labor, and competition. Fast-moving goods usually earn thinner margins than specialty items. Compute real costs, then set a margin that covers them and leaves profit.",
        ],
      },
      { type: "heading", level: 3, text: "How do discounts affect my profit?" },
      {
        type: "paragraph",
        content: [
          "Discounts cut profit faster than many owners expect. On an item with a 20% margin, a 10% discount cuts profit per item in half, so you must sell about twice as many to earn the same profit.",
        ],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content: [
          "Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including Mero Biz.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the formula for profit margin?",
        answer:
          "Profit margin = (selling price - cost) divided by selling price, then multiplied by 100. For example, if an item costs ₱80 and sells for ₱100, the profit is ₱20 and the margin is 20%.",
      },
      {
        question: "What is the difference between markup and margin?",
        answer:
          "Markup is profit divided by cost. Margin is profit divided by selling price. On the same sale, markup is always the larger number. A ₱80 item sold at ₱100 has a 25% markup but a 20% margin.",
      },
      {
        question: "How do I price a product I resell?",
        answer:
          "Add your full cost per item, including packaging, delivery, fees, wastage, and a share of monthly expenses. Decide the margin you want, then use: price = cost divided by (1 minus the margin).",
      },
      {
        question: "How much profit margin should a small store aim for?",
        answer:
          "It depends on your products, rent, labor, and competition. Fast-moving goods usually earn thinner margins than specialty items. Compute your real costs first, then set a margin that covers them and leaves profit.",
      },
      {
        question: "How do discounts affect my profit?",
        answer:
          "Discounts cut profit faster than many owners expect. On an item with a 20% margin, a 10% discount cuts profit per item in half, so you must sell about twice as many to earn the same profit.",
      },
    ],
  },
  {
    author: "Hekbean",
    authorUrl: "https://www.linkedin.com/in/ajep-aguirre/",
    authorDescription: "Mero Biz",
    slug: "inventory-tracking-sari-sari-store",
    title: "Inventory Tracking for Sari-Sari Stores and Small Shops",
    date: "Dec 28, 2026",
    dateModified: "Dec 28, 2026",
    inLanguage: "en-PH",
    excerpt:
      "Learn simple inventory tracking for a sari-sari store: what to record, when to reorder, how to catch missing stock, and how to handle expiry dates.",
    image: {
      src: "/images/blog-inventory-tracking-sari-sari-store.jpg",
      alt: "Sari-sari store owner checking products and inventory in a small local shop.",
      photoUrl: "https://www.pexels.com/photo/woman-using-phone-in-a-small-local-shop-37212313/",
      credit: "Mico Medel",
    },
    content: [
      { type: "heading", level: 2, text: "Quick Answer" },
      {
        type: "paragraph",
        content: [
          "To track inventory in a sari-sari store, list every item with its cost, selling price, and quantity on hand. Record purchases and sales, count fast-moving stock every week, and set a reorder point for each item. Check expiry dates monthly and review products that have not sold in 30 to 60 days.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Why Inventory Is Where Small Philippine Stores Lose Money",
      },
      {
        type: "paragraph",
        content: [
          "A sari-sari store holds cash on its shelves. Running out of a popular item loses a sale, while overbuying a slow item leaves cash unused. Products can also go missing, expire, or be taken home without a record. The peso figures below are illustrative examples; use your own prices.",
        ],
      },
      { type: "heading", level: 2, text: "Step 1: List Your Fast-Selling Items" },
      {
        type: "paragraph",
        content: [
          "Start with the 30 items you sell most often instead of trying to list everything on day one. Record the item name and size, supplier cost, selling price, quantity on hand, and reorder level.",
        ],
      },
      {
        type: "table",
        headers: ["Item", "Cost", "Price", "On Hand", "Reorder At"],
        rows: [
          ["Instant noodles, 60g", "₱8", "₱10", "40", "18"],
          ["Soft drink, 500ml", "₱22", "₱25", "24", "12"],
          ["Coffee sachet", "₱3", "₱5", "60", "25"],
        ],
      },
      { type: "heading", level: 2, text: "Step 2: Do a Clean Starting Stock Count" },
      {
        type: "paragraph",
        content: [
          "Physically count every item and write the number down. This opening stock becomes the base for later purchases and sales. Without an accurate starting count, stock records will never match the shelves.",
        ],
      },
      { type: "heading", level: 2, text: "Step 3: Set a Reorder Point" },
      {
        type: "paragraph",
        content: [
          "A reorder point tells you to buy more before a fast-selling item runs out. Use this formula:",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Reorder point = (average daily sales × days to restock) + safety stock",
        ],
      },
      {
        type: "paragraph",
        content: [
          "For example, if you sell about 6 packs of noodles a day, restocking takes 2 days, and you want a safety stock of 6 packs, your reorder point is (6 × 2) + 6 = 18 packs.",
        ],
      },
      { type: "heading", level: 2, text: "Step 4: Count Weekly and Catch Missing Stock" },
      {
        type: "paragraph",
        content: [
          "Count fast-moving items once a week and compare the physical count with expected stock:",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Expected stock = opening stock + items bought - items sold",
        ],
      },
      {
        type: "paragraph",
        content: [
          "If you start with 50 coffee sachets, buy 30, and sell 38, your expected stock is 42. If you count 38, four sachets are missing. At a cost of ₱8 each, that is ₱32 lost for one item this week.",
        ],
      },
      {
        type: "paragraph",
        content: [
          "Small gaps are normal, but repeated gaps need investigation. Common causes are unrecorded sales, utang not written down, home use, damaged or expired goods, and counting mistakes.",
        ],
      },
      { type: "heading", level: 2, text: "Step 5: Handle Expiry Dates" },
      {
        type: "paragraph",
        content: [
          "Use first-expired, first-out: put older stock in front and newer stock behind it. Once a month, check the dates on food, drinks, and personal-care items. Move products close to expiry to a visible spot and sell them first.",
        ],
      },
      { type: "heading", level: 2, text: "Step 6: Separate Home Use From Store Stock" },
      {
        type: "paragraph",
        content: [
          "Taking an item for family use is normal, but it hides real profit if it is never recorded. Record it as a withdrawal for home use or pay for it from your own pocket.",
        ],
      },
      { type: "heading", level: 2, text: "Step 7: Review Items That Do Not Sell" },
      {
        type: "paragraph",
        content: [
          "Once a month, check products with no sales for 30 to 60 days. Move them to eye level, bundle them with popular items, or discount them after you ",
          { text: "compute the margin", href: "/blog/how-to-compute-profit-margin-philippines/" },
          ". Stop reordering slow items until they move.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Do a Year-End Stock Count",
      },
      {
        type: "paragraph",
        content: [
          "Count everything, separate expired or damaged goods, and start January with accurate numbers. If you are deciding whether to move from a notebook, compare ",
          { text: "notebook, Excel, and business app options", href: "/blog/notebook-vs-excel-vs-business-app/" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Where Mero Biz Fits" },
      {
        type: "paragraph",
        content: [
          "Hand counting works for a small item list, but updating stock after every sale becomes difficult as the store grows. Mero Biz is a business management app for Philippine store owners and includes POS billing, inventory records, barcode scanning, batch tracking, and expiry protection. It works offline, so sales and stock updates remain available when the internet is unstable.",
        ],
      },
      {
        type: "paragraph",
        content:
          ["New to Mero Biz? Read ", { text: "why Philippine business owners use Mero Biz", href: "/blog/why-use-mero-biz/" }, "."],
      },
      {
        type: "heading",
        level: 2,
        text: "Ready to Stop Guessing What's on Your Shelves?",
      },
      {
        type: "paragraph",
        content: [
          "See how Mero Biz can help you keep stock and sales in one place: ",
          { text: "View Mero Biz Plans and Pricing", href: "/pricing" },
          ".",
        ],
      },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "Start with the 30 fastest-selling items, then add the rest.",
          "Do a starting count so inventory records match the shelves.",
          "Use a reorder point: (daily sales × days to restock) + safety stock.",
          "Count weekly and compare against expected stock to catch missing items.",
          "Use first-expired, first-out and review slow items monthly.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      { type: "heading", level: 3, text: "How do I track inventory in a sari-sari store?" },
      {
        type: "paragraph",
        content: [
          "List items with their cost, selling price, and quantity on hand. Record purchases and sales, count fast-moving stock every week, and compare the physical count with your records.",
        ],
      },
      { type: "heading", level: 3, text: "How do I know when to reorder an item?" },
      {
        type: "paragraph",
        content: [
          "Multiply average daily sales by supplier or market restock days, then add safety stock. When stock reaches that reorder point, place an order.",
        ],
      },
      { type: "heading", level: 3, text: "Why is my stock count lower than my records?" },
      {
        type: "paragraph",
        content: [
          "Common causes are unrecorded sales, utang not written down, products taken for home use, damaged or expired goods, and counting mistakes.",
        ],
      },
      { type: "heading", level: 3, text: "How often should I count my stock?" },
      {
        type: "paragraph",
        content: [
          "Count fast-moving items weekly and do a full count monthly. A year-end count helps reset accurate opening balances.",
        ],
      },
      { type: "heading", level: 3, text: "What should I do with items that do not sell?" },
      {
        type: "paragraph",
        content: [
          "Check items with no sales for 30 to 60 days. Move them to a visible spot, bundle them with fast sellers, or discount them after computing the margin. Stop reordering slow items until they move.",
        ],
      },
      { type: "rule" },
      { type: "heading", level: 2, text: "About the Author" },
      {
        type: "paragraph",
        content: [
          "Hekbean is a Filipino graphic artist with a marketing background who builds digital tools for small business owners, including ",
          { text: "Mero Biz", href: "/" },
          ".",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I track inventory in a sari-sari store?",
        answer:
          "List items with their cost, selling price, and quantity on hand. Record purchases and sales, count fast-moving stock every week, and compare the physical count with your records.",
      },
      {
        question: "How do I know when to reorder an item?",
        answer:
          "Multiply average daily sales by supplier or market restock days, then add safety stock. When stock reaches that reorder point, place an order.",
      },
      {
        question: "Why is my stock count lower than my records?",
        answer:
          "Common causes are unrecorded sales, utang not written down, products taken for home use, damaged or expired goods, and counting mistakes.",
      },
      {
        question: "How often should I count my stock?",
        answer:
          "Count fast-moving items weekly and do a full count monthly. A year-end count helps reset accurate opening balances.",
      },
      {
        question: "What should I do with items that do not sell?",
        answer:
          "Check items with no sales for 30 to 60 days. Move them to a visible spot, bundle them with fast sellers, or discount them after computing the margin. Stop reordering slow items until they move.",
      },
    ],
  },
];

export const postsNewestFirst = [...posts].sort(
  (first, second) => Date.parse(second.date) - Date.parse(first.date),
);

export const faqs = [
  ["Does Mero Biz work without internet?", "Yes. Mero Biz is 100% offline-first. All financial, inventory and customer data is stored locally on your device, so billing and reports work with no internet connection."],
  ["Are there monthly cloud fees?", "No. Because your data lives on your own device, there are zero recurring cloud database fees."],
  ["Which businesses can use Mero Biz?", "Retail and grocery stores, restaurants and cafes, hotels, salons and spas, wholesalers and distributors, and cooperative / micro-finance institutions."],
  ["Is Mero Biz compliant with Nepal VAT rules?", "Yes. It produces Annex 5 Sales and Annex 6 Purchase Books, Schedule 5 tax invoices and Schedule 7 credit notes, supports BS and AD calendars, and can sync with IRD CBMS."],
  ["Does it support Philippines BIR taxes?", "Yes. It is aligned with the EOPT Act (RA 11976 / RR 3-2024), including 12% VAT invoices, non-VAT invoices, 3% percentage tax and the 8% gross income option."],
  ["Where can I download Mero Biz?", "Mero Biz is available for Windows on the Microsoft Store and for Android on Google Play."],
  ["Is my data safe?", "Your data never leaves your device unless you choose to sync, which keeps it private and under your control."],
] as const;

export function Byline({
  author,
  date,
  authorUrl,
  authorDescription,
}: {
  author: string;
  date: string;
  authorUrl?: string;
  authorDescription?: string;
}) {
  return (
    <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{author[0]}</div>
      <div>
        {authorUrl ? (
          <a
            href={authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground"
          >
            {author}
          </a>
        ) : (
          <Link to="/about" className="font-semibold text-foreground">
            {author}
          </Link>
        )}{" "}
        · {authorDescription ?? "Founder & developer of Mero Biz"} · {date}
      </div>
    </div>
  );
}
