import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createFileRoute } from "@tanstack/react-router";
import {
  getPricingMarket,
  getPricingPrice,
  pricingFeatures,
  pricingTermDiscounts,
  pricingTerms,
  pricingTiers,
  pricingWhatsappUrls,
  type PricingTerm,
  type PricingTier,
} from "@/lib/pricing";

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
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<PricingTerm>(12);
  const currencyPrefix = market === "NP" ? "NPR " : "₱";
  const selectedPrice = selectedTier
    ? getPricingPrice(market, selectedTier, selectedTerm)
    : null;
  const formattedPrice = selectedPrice === null ? null : new Intl.NumberFormat("en").format(selectedPrice);
  const selectedTermLabel = selectedTerm === 12 ? "1 year" : `${selectedTerm} months`;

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

      <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
        {pricingTiers.map((tier) => (
          <button
            key={tier}
            type="button"
            aria-pressed={selectedTier === tier}
            onClick={() => setSelectedTier(tier)}
            className={`rounded-2xl border p-5 text-left transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              selectedTier === tier ? "border-primary bg-primary/5 shadow-sm" : "bg-card"
            }`}
          >
            <span className="block font-display text-xl font-bold">{tier}</span>
            <span className="mt-1 block text-sm text-muted-foreground">Select to view pricing</span>
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
        {pricingTerms.map((months) => (
          <button
            key={months}
            type="button"
            aria-pressed={selectedTerm === months}
            onClick={() => setSelectedTerm(months)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              selectedTerm === months ? "border-primary bg-primary/5 text-primary" : "bg-card"
            }`}
          >
            {months === 12 ? "1 year" : `${months} months`}
            {months !== 12 && ` · ${pricingTermDiscounts[months]}% off`}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-5 max-w-4xl" aria-live="polite">
        {selectedTier && (
          <div className="rounded-2xl border bg-card p-6 text-center shadow-sm">
            <p className="font-semibold">
              {selectedTier} · {selectedTermLabel}
            </p>
            {selectedPrice ? (
              <p className="mt-2 font-display text-4xl font-bold">
                {currencyPrefix}
                {formattedPrice}
              </p>
            ) : (
              <>
                <p className="mt-2 font-display text-3xl font-bold">Contact us</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ask our team for {selectedTier} pricing.
                </p>
                <a
                  href={pricingWhatsappUrls[market]}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground transition hover:scale-105"
                >
                  Contact sales about {selectedTier}
                </a>
              </>
            )}
          </div>
        )}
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
