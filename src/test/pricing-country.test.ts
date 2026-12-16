import { describe, expect, it } from "vitest";

import {
  getPricingMarket,
  getPricingPrice,
  pricingPrices,
  pricingWhatsappUrls,
} from "@/lib/pricing";

describe("pricing market detection", () => {
  it.each([
    ["NP", "NP"],
    ["np", "NP"],
    [" PH ", "PH"],
    ["US", "PH"],
    [undefined, "PH"],
  ])("maps country code %s to market %s", (countryCode, expectedMarket) => {
    expect(getPricingMarket(countryCode)).toBe(expectedMarket);
  });

  it("uses the Nepal sales number only for the Nepal market", () => {
    expect(pricingWhatsappUrls.NP).toBe("https://wa.me/971543810741");
    expect(pricingWhatsappUrls.PH).toBe("https://wa.me/639974988958");
  });

  it("uses the supplied prices and keeps unspecified Nepal tier prices unavailable", () => {
    expect(pricingPrices.NP).toEqual({
      Basic: { 12: null, 6: null, 3: null },
      Professional: { 12: 16650, 6: 7076, 3: 3746 },
      Premium: { 12: null, 6: null, 3: null },
    });
    expect(pricingPrices.PH).toEqual({
      Basic: { 12: 3000, 6: 1850, 3: 1000 },
      Professional: { 12: 5000, 6: 3250, 3: 2000 },
      Premium: { 12: 7500, 6: 4150, 3: 3000 },
    });
  });

  it.each([
    ["Basic", "PH", 12, 3000],
    ["Basic", "PH", 6, 1850],
    ["Basic", "PH", 3, 1000],
    ["Professional", "PH", 12, 5000],
    ["Professional", "PH", 6, 3250],
    ["Professional", "PH", 3, 2000],
    ["Premium", "PH", 12, 7500],
    ["Premium", "PH", 6, 4150],
    ["Premium", "PH", 3, 3000],
  ] as const)(
    "returns the %s %s price for %s months",
    (tier, market, months, expected) => {
      expect(getPricingPrice(market, tier, months)).toBe(expected);
    },
  );

  it("returns no price for tiers without configured pricing", () => {
    expect(getPricingPrice("NP", "Basic", 12)).toBeNull();
  });
});
