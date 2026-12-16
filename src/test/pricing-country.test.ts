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

  it("uses the supplied Nepal and Philippines prices", () => {
    expect(pricingPrices.NP).toEqual({
      Basic: { 12: 1499, 6: null, 3: 499, 1: 199 },
      Professional: { 12: 3499, 6: null, 3: 999, 1: 399 },
      Premium: { 12: 5999, 6: null, 3: 1799, 1: 699 },
    });
    expect(pricingPrices.PH).toEqual({
      Basic: { 12: 3000, 6: 1850, 3: 1000, 1: null },
      Professional: { 12: 5000, 6: 3250, 3: 2000, 1: null },
      Premium: { 12: 7500, 6: 4150, 3: 3000, 1: null },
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
    ["Basic", "NP", 12, 1499],
    ["Basic", "NP", 3, 499],
    ["Basic", "NP", 1, 199],
    ["Professional", "NP", 12, 3499],
    ["Professional", "NP", 3, 999],
    ["Professional", "NP", 1, 399],
    ["Premium", "NP", 12, 5999],
    ["Premium", "NP", 3, 1799],
    ["Premium", "NP", 1, 699],
  ] as const)(
    "returns the %s %s price for %s months",
    (tier, market, months, expected) => {
      expect(getPricingPrice(market, tier, months)).toBe(expected);
    },
  );

  it("returns no price for unavailable subscription terms", () => {
    expect(getPricingPrice("NP", "Basic", 6)).toBeNull();
    expect(getPricingPrice("PH", "Premium", 1)).toBeNull();
  });
});
