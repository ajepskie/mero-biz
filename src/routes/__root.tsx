import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Header, Footer, PLAY_URL, STORE_URL } from "../components/site";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mero Biz" },
      {
        name: "description",
        content:
          "Mero Biz is an offline-first ERP and POS for retail, restaurants, hotels, salons, wholesale and cooperatives.",
      },
      { name: "author", content: "Mero Biz" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "google-adsense-account", content: "ca-pub-1594764610843061" },
      { property: "og:title", content: "Mero Biz" },
      {
        property: "og:description",
        content:
          "Run your whole business offline with Mero Biz ERP and POS.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://merobiz.online/" },
      { property: "og:site_name", content: "Mero Biz" },
      { property: "og:locale", content: "en_PH" },
      {
        property: "og:image",
        content: "https://merobiz.online/mero-biz-social.png",
      },
      { property: "og:image:width", content: "1270" },
      { property: "og:image:height", content: "760" },
      { property: "og:image:alt", content: "Mero Biz offline-first ERP and POS" },
      { name: "twitter:title", content: "Mero Biz" },
      {
        name: "twitter:description",
        content: "Offline-first ERP and POS for modern small businesses.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://merobiz.online/mero-biz-social.png",
      },
      {
        name: "twitter:image:alt",
        content: "Mero Biz offline-first ERP and POS",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@600;700&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://merobiz.online/#organization",
          name: "Mero Biz",
          alternateName: ["मेरो बिज", "Karobar Ghar"],
          url: "https://merobiz.online/",
          logo: "https://merobiz.online/images/mero-biz-logo.svg",
          sameAs: [
            "https://www.facebook.com/merobizph/",
            "https://www.instagram.com/merobizph/",
            STORE_URL,
            PLAY_URL,
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://merobiz.online/#website",
          url: "https://merobiz.online/",
          name: "Mero Biz",
          publisher: { "@id": "https://merobiz.online/#organization" },
          inLanguage: "en",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TX7HVH4T" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1594764610843061"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="font-sans"><Header /><main><Outlet /></main><Footer /></div>
    </QueryClientProvider>
  );
}
