import { createServerFn } from "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { contactFormSchema, sendContactEmail } from "@/lib/contact-email";
import {
  contactBusinessTypes,
  contactRecipient,
  isContactBusinessType,
  type ContactFormSubmission,
} from "@/lib/contact-types";

const submitContactForm = createServerFn({ method: "POST" })
  .validator(contactFormSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      throw new Error("Contact email delivery is not configured on the server.");
    }

    await sendContactEmail(data, apiKey);
  });

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Mero Biz" },
      { name: "description", content: "Questions about Mero Biz? Get in touch with our team." },
      { property: "og:title", content: "Contact Mero Biz" },
      { property: "og:description", content: "Talk to the Mero Biz team about your business." },
      { property: "og:url", content: "https://merobiz.online/contact/" },
    ],
    links: [{ rel: "canonical", href: "https://merobiz.online/contact/" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const input = "w-full rounded-xl border bg-card px-4 py-3 outline-none focus:border-primary";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const formData = new FormData(event.currentTarget);
    const businessType = String(formData.get("businessType") ?? "");
    if (!isContactBusinessType(businessType)) {
      setError("Please select a business type.");
      setSending(false);
      return;
    }

    try {
      const data: ContactFormSubmission = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        businessType,
        message: String(formData.get("message") ?? ""),
      };
      await submitContactForm({ data });
      setSent(true);
    } catch (submitError) {
      console.error("Failed to send contact message", submitError);
      setError("We couldn't send your message. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-display text-5xl font-bold">Let's talk</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Need a demo, help choosing a plan, or support with your setup? Send us a message and we'll
          get back within one business day.
        </p>
      </div>
      {sent ? (
        <div className="rounded-2xl bg-secondary p-10 text-center">
          <h2 className="font-display text-3xl font-bold">Thank you!</h2>
          <p className="mt-2 text-muted-foreground">We've received your message.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" aria-busy={sending}>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={input}
          />
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            className={input}
          />
          <select required name="businessType" className={input} defaultValue="">
            <option value="" disabled>
              Business type
            </option>
            {contactBusinessTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          <textarea required name="message" rows={5} placeholder="Message" className={input} />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}{" "}
              <a className="font-semibold underline" href={`mailto:${contactRecipient}`}>
                Email {contactRecipient}
              </a>
            </p>
          )}
          <button
            disabled={sending}
            className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </section>
  );
}
