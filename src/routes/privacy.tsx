import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mero Biz" },
      {
        name: "description",
        content:
          "Learn how Mero Biz handles information on its website and in its offline-first business app.",
      },
      { property: "og:title", content: "Privacy Policy — Mero Biz" },
      {
        property: "og:description",
        content: "How Mero Biz handles website and app information.",
      },
      { property: "og:url", content: "https://merobiz.online/privacy/" },
    ],
    links: [{ rel: "canonical", href: "https://merobiz.online/privacy/" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-5xl font-bold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: December 14, 2026</p>
      <div className="mt-8 space-y-8 text-base leading-relaxed">
        <p>
          This policy explains how Mero Biz handles information when you visit our website, contact
          us, or use the Mero Biz app.
        </p>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Information we collect</h2>
          <p>
            If you contact us through the website, we receive the name, email address, business
            type, and message you submit. The contact form uses Resend to deliver your message to
            our team.
          </p>
          <p>
            Our website loads Google Tag Manager and Google AdSense. These services and our hosting
            provider may process technical information such as your IP address, browser and device
            details, pages visited, and cookie or advertising identifiers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">How we use information</h2>
          <p>
            We use contact details to respond to questions and provide support. Technical
            information may be used to operate, secure, and understand use of the website and to
            display and measure advertising.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Mero Biz app data</h2>
          <p>
            Mero Biz is designed to work offline, and business records you enter are stored on your
            device. Our website does not receive those records. If you choose to use a feature that
            connects to an external service, such as a tax or sync service, relevant information may
            be sent to that service to complete the action.
          </p>
          <p>
            Keep your device and any backups secure. External services handle information under
            their own privacy policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Cookies and third parties</h2>
          <p>
            Google services may use cookies or similar technologies for analytics and advertising.
            You can manage cookies in your browser settings. Google and Resend process information
            under their own privacy policies; review those policies for details about their
            practices and available controls.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Retention and your choices</h2>
          <p>
            We keep contact messages as needed to respond and maintain appropriate business records.
            To ask about a message you sent us or request its deletion, contact us through our{" "}
            <a className="text-primary underline underline-offset-4" href="/contact">
              contact page
            </a>
            .
          </p>
          <p>
            You can also choose not to submit information through the contact form and manage
            cookies through your browser. The app’s locally stored records can be managed from your
            device.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold">Changes to this policy</h2>
          <p>
            We may update this policy as our website or services change. The latest version will
            always be available on this page with its revision date.
          </p>
        </section>
      </div>
    </article>
  );
}
