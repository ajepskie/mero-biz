import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createFileRoute } from "@tanstack/react-router";
import {
  getPricingMarket,
  getPricingPrice,
  pricingFeatures,
  pricingTerms,
  pricingTiers,
  pricingWhatsappUrls,
  type PricingTerm,
  type PricingTier,
} from "@/lib/pricing";

const pricingCardGradients: Record<PricingTier, string> = {
  Basic: "from-cyan-500 via-sky-700 to-slate-900",
  Professional: "from-fuchsia-500 via-purple-700 to-indigo-900",
  Premium: "from-rose-400 via-red-600 to-rose-800",
};

const pricingHighlights: Record<PricingTier, string[]> = {
  Basic: [
    "1 business branch",
    "POS billing and inventory",
    "Khata, expenses, and reports",
    "Basic offline AI shortcuts",
  ],
  Professional: [
    "Up to 3 business branches",
    "Staff logins and role permissions",
    "Restaurant, salon, hotel, and wholesale tools",
    "Cloud sync, barcode tools, and tax compliance",
  ],
  Premium: [
    "Unlimited business branches",
    "Mero AI cloud live copilot",
    "Restaurant kiosk and salon booking portal",
    "Cooperative suite and priority support",
  ],
};

const getVisitorPricingMarket = createServerFn({ method: "GET" }).handler(async () => {
  const request = getRequest() as Request & { cf?: { country?: string } };
  return getPricingMarket(request.cf?.country ?? request.headers.get("cf-ipcountry"));
});

export const Route = createFileRoute("/pricing")({
  loader: async () => ({ market: await getVisitorPricingMarket() }),
  head: () => ({
    meta: [
      { title: "Pricing — Mero Biz" },
      {
        name: "description",
        content:
          "Explore Mero Biz subscription plans, pricing in Nepalese rupees and Philippine pesos.",
      },
      { property: "og:title", content: "Mero Biz Pricing" },
      {
        property: "og:description",
        content: "Choose a Mero Biz plan that works for your business, with local pricing.",
      },
      { property: "og:url", content: "https://merobiz.online/pricing/" },
    ],
    links: [{ rel: "canonical", href: "https://merobiz.online/pricing/" }],
  }),
  component: Pricing,
});

function Pricing() {
  const { market } = Route.useLoaderData();
  const currencyPrefix = market === "NP" ? "NPR " : "₱";
  const numberFormat = new Intl.NumberFormat("en");

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-semibold uppercase tracking-[0.18em] text-primary">
          Simple, transparent plans
        </p>
        <h1 className="mt-3 font-display text-5xl font-bold md:text-6xl">
          Pricing that grows with you
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Compare features, choose a plan and subscription length, and see your price.
        </p>
        <p className="mt-3 text-sm font-medium text-primary">
          Showing prices in {market === "NP" ? "Nepal" : "Philippines"}
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-6 min-[740px]:grid-cols-3">
        {pricingTiers.map((tier) => {
          const annualPrice = getPricingPrice(market, tier, 12);
          const contactUrl = `${pricingWhatsappUrls[market]}?text=${encodeURIComponent(
            `Hi, I'm interested in the ${tier} plan.`,
          )}`;

          return (
            <article
              key={tier}
              className="flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`relative min-h-48 overflow-hidden bg-gradient-to-br ${pricingCardGradients[tier]} px-6 pb-7 pt-6 text-primary-foreground`}
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10"
                />
                <h2 className="relative inline-flex rounded-full bg-white px-5 py-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-900 shadow">
                  {tier}
                </h2>
                <p className="relative mt-7 text-sm font-medium text-white/85">1 year</p>
                <p className="relative mt-1 font-display text-4xl font-bold">
                  {annualPrice === null
                    ? "Contact us"
                    : `${currencyPrefix}${numberFormat.format(annualPrice)}`}
                </p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                {annualPrice === null ? (
                  <p className="text-sm text-muted-foreground">
                    Contact our team for {tier} pricing.
                  </p>
                ) : (
                  <dl className="space-y-3">
                    {pricingTerms.slice(1).map((months) => {
                      const price = getPricingPrice(market, tier, months);
                      if (price === null) return null;

                      return (
                        <div
                          key={months}
                          className="flex items-center justify-between border-b pb-3 last:border-0"
                        >
                          <dt className="text-sm text-muted-foreground">{months} months</dt>
                          <dd className="font-semibold">
                            {price === null ? "Contact us" : `${currencyPrefix}${numberFormat.format(price)}`}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                )}

                <h3 className="mt-6 font-semibold">Overview</h3>
                <ul className="mt-3 flex-1 space-y-3 text-sm text-muted-foreground">
                  {pricingHighlights[tier].map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span aria-hidden="true" className="font-bold text-primary">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={contactUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r ${pricingCardGradients[tier]} px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110`}
                >
                  Choose {tier}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 overflow-x-auto rounded-2xl border bg-card shadow-sm">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <caption className="sr-only">
            Mero Biz plan feature comparison
          </caption>
          <thead>
            <tr className="border-b bg-secondary/60 text-sm text-muted-foreground">
              <th scope="col" className="px-6 py-4 font-semibold">
                Feature
              </th>
              {pricingTiers.map((tier) => (
                <th key={tier} scope="col" className="px-6 py-4 font-semibold">
                  {tier}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pricingFeatures.map((feature) => (
              <tr key={feature.name} className="border-b last:border-b-0">
                <th scope="row" className="px-6 py-4 text-sm font-medium">
                  {feature.name}
                </th>
                {pricingTiers.map((tier) => (
                  <td key={tier} className="px-6 py-4 text-sm">
                    {feature[tier]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <p className="text-muted-foreground">
          Need help choosing a plan or checking current availability? Our team is happy to help.
        </p>
        <a
          href={pricingWhatsappUrls[market]}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:scale-105"
        >
          Talk to a salesperson{" "}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
