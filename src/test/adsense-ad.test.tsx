import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdSenseAd } from "@/components/adsense-ad";

describe("AdSense ads", () => {
  it("renders and initializes the responsive square display ad", () => {
    window.adsbygoogle = [];

    const { container } = render(<AdSenseAd type="square" />);
    const ad = container.querySelector("ins");

    expect(ad).toHaveAttribute("data-ad-client", "ca-pub-1594764610843061");
    expect(ad).toHaveAttribute("data-ad-slot", "8263791257");
    expect(ad).toHaveAttribute("data-ad-format", "auto");
    expect(ad).toHaveAttribute("data-full-width-responsive", "true");
    expect(window.adsbygoogle).toEqual([{}]);
  });

  it("renders and initializes the fluid in-feed ad", () => {
    window.adsbygoogle = [];

    const { container } = render(<AdSenseAd type="in-feed" />);
    const ad = container.querySelector("ins");

    expect(ad).toHaveAttribute("data-ad-slot", "3554390051");
    expect(ad).toHaveAttribute("data-ad-format", "fluid");
    expect(ad).toHaveAttribute("data-ad-layout-key", "-72+ee+29-24-31");
    expect(ad).not.toHaveAttribute("data-full-width-responsive");
    expect(window.adsbygoogle).toEqual([{}]);
  });

  it("renders and initializes the centered in-article ad", () => {
    window.adsbygoogle = [];

    const { container } = render(<AdSenseAd type="in-article" />);
    const ad = container.querySelector("ins");

    expect(ad).toHaveAttribute("data-ad-slot", "4963674646");
    expect(ad).toHaveAttribute("data-ad-format", "fluid");
    expect(ad).toHaveAttribute("data-ad-layout", "in-article");
    expect(ad).toHaveStyle({ display: "block", textAlign: "center" });
    expect(window.adsbygoogle).toEqual([{}]);
  });
});
