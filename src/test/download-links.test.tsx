import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  DownloadButtons,
  Footer,
  PLAY_URL,
  STORE_URL,
  faqs,
  posts,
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

  it("links the Facebook and Instagram profiles and leaves TikTok pending", () => {
    render(<Footer />);

    expect(screen.getByText("Connect with us")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Facebook" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/merobizph/",
    );
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/merobizph/",
    );
    expect(screen.getByText("TikTok").closest("a")).toBeNull();
  });

  it("links to the privacy policy from the footer", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy",
    );
  });

  it("orders blog posts from newest to oldest", () => {
    const dates = postsNewestFirst.map(({ date }) => Date.parse(date));

    expect(dates).toEqual([...dates].sort((first, second) => second - first));
  });

  it("includes the notebook, spreadsheet, and business app guide", () => {
    const post = posts.find(({ slug }) => slug === "notebook-vs-excel-vs-business-app");

    expect(post).toBeDefined();
    expect(post?.image).toMatchObject({
      src: "/images/blog-notebook-vs-excel.jpg",
      photoUrl: expect.stringContaining("pexels.com"),
    });
    expect(post?.content).toContainEqual(
      expect.objectContaining({
        type: "table",
        headers: ["Factor", "Notebook", "Excel / Google Sheets", "Business App"],
      }),
    );
    expect(post?.faqs).toHaveLength(5);
  });

  it("includes the sari-sari store inventory guide with Pexels metadata", () => {
    const post = posts.find(({ slug }) => slug === "inventory-tracking-sari-sari-store");

    expect(post).toBeDefined();
    expect(post?.inLanguage).toBe("en-PH");
    expect(post?.image).toMatchObject({
      src: "/images/blog-inventory-tracking-sari-sari-store.jpg",
      alt: expect.stringMatching(/sari-sari store|small local shop/i),
      photoUrl: expect.stringContaining("pexels.com"),
      credit: "Mico Medel",
    });
    expect(post?.faqs).toHaveLength(5);
  });

  it("includes the profit margin and product pricing guide", () => {
    const post = posts.find(
      ({ slug }) => slug === "how-to-compute-profit-margin-philippines",
    );

    expect(post).toBeDefined();
    expect(post?.date).toBe("Dec 17, 2026");
    expect(post?.inLanguage).toBe("en-PH");
    expect(post?.faqs).toHaveLength(5);
    expect(post?.content).toContainEqual(
      expect.objectContaining({
        type: "table",
        headers: ["Discount", "New price", "Profit per item", "New margin", "Profit lost"],
      }),
    );
  });
});
