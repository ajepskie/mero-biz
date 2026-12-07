import { afterEach, describe, expect, it, vi } from "vitest";

import { contactFormSchema, sendContactEmail } from "@/lib/contact-email";
import { contactRecipient, type ContactFormSubmission } from "@/lib/contact-types";

const submission: ContactFormSubmission = {
  name: "Alex Example",
  email: "alex@example.com",
  businessType: "Retail",
  message: "I would like to learn more about Mero Biz.",
};

describe("contact email delivery", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("validates the contact form and sends it to the configured recipient", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const validatedSubmission = contactFormSchema.parse(submission);
    await sendContactEmail(validatedSubmission, "test-api-key");

    expect(contactRecipient).toBe("merobiz.hekbean@gmail.com");
    const [url, options] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    expect(options?.headers).toEqual({
      Authorization: "Bearer test-api-key",
      "Content-Type": "application/json",
    });
    expect(JSON.parse(String(options?.body))).toEqual({
      from: "Mero Biz Website <website@merobiz.online>",
      to: [contactRecipient],
      reply_to: submission.email,
      subject: "New Mero Biz website message",
      text: [
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        `Business type: ${submission.businessType}`,
        "",
        "Message:",
        submission.message,
      ].join("\n"),
    });
  });

  it("does not report success when the provider rejects the message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 422 })),
    );

    await expect(sendContactEmail(submission, "test-api-key")).rejects.toThrow(
      "Contact email provider returned HTTP 422",
    );
  });

  it("rejects malformed email addresses", () => {
    expect(() => contactFormSchema.parse({ ...submission, email: "not-an-email" })).toThrow();
  });
});
