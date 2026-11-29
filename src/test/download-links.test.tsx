import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  DownloadButtons,
  Footer,
  PLAY_URL,
  STORE_URL,
  faqs,
  postsNewestFirst,
} from "@/components/site";

describe("Download links", () => {
  it("offers both the Microsoft Store and Google Play", () => {
    render(<DownloadButtons />);

    expect(screen.getByRole("link", { name: /Microsoft Store/i })).toHaveAttribute("href", STORE_URL);
    expect(screen.getByRole("link", { name: /Google Play/i })).toHaveAttribute("href", PLAY_URL);
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
  });

  it("tells searchers the app is on both stores", () => {
    const downloadFaq = faqs.find(([q]) => /download/i.test(q));

    expect(downloadFaq?.[1]).toContain("Microsoft Store");
    expect(downloadFaq?.[1]).toContain("Google Play");
  });

  it("shows social profiles as coming soon without linking to placeholder URLs", () => {
    render(<Footer />);

    expect(screen.getByText("Connect with us soon")).toBeInTheDocument();
    for (const platform of ["Facebook", "Instagram", "TikTok"]) {
      expect(screen.getByText(platform)).toBeInTheDocument();
      expect(screen.getByText(platform).closest("a")).toBeNull();
    }
  });

  it("orders blog posts from newest to oldest", () => {
    const dates = postsNewestFirst.map(({ date }) => Date.parse(date));

    expect(dates).toEqual([...dates].sort((first, second) => second - first));
  });
});
