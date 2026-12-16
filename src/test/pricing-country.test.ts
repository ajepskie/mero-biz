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

  it("uses the supplied yearly prices and keeps unspecified Nepal tier prices unavailable", () => {
    expect(pricingPrices.NP).toEqual({
      Basic: null,
      Professional: 16650,
      Premium: null,
    });
    expect(pricingPrices.PH).toEqual({
      Basic: 3000,
      Professional: 5750,
      Premium: 7500,
    });
  });

  it.each([
    ["Basic", "PH", 6, 1275],
    ["Professional", "PH", 6, 2444],
    ["Premium", "PH", 3, 1688],
    ["Professional", "NP", 3, 3746],
  ] as const)(
    "calculates the %s %s price for %s months",
    (tier, market, months, expected) => {
      expect(getPricingPrice(market, tier, months)).toBe(expected);
    },
  );

  it("returns no price for tiers without configured pricing", () => {
    expect(getPricingPrice("NP", "Basic", 12)).toBeNull();
  });
});
