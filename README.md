# Mero Biz

Mero Biz is an offline-first ERP and point-of-sale (POS) application for small and medium-sized businesses. It helps owners run daily operations from one place while keeping the system fast and usable even when an internet connection is unavailable.

The public website explains the product, showcases its features, provides pricing and tax-compliance information, publishes business guides, and gives visitors a direct path to download or contact Mero Biz.

## What Mero Biz does

Mero Biz brings core business operations into a single application:

- **Sales and POS:** fast billing, receipts, customer transactions, payments and daily counter operations
- **Inventory:** product records, purchases, stock movements, barcode scanning, batch tracking and expiry protection
- **Business-specific workflows:** tables and kitchen tickets for restaurants, room and guest management for hotels, service timers for salons, route and credit operations for wholesalers, and member passbooks for cooperatives
- **Tax and accounting records:** sales and purchase books, invoices, credit notes and reports designed for local compliance
- **Local reporting:** financial and operational summaries that can be reviewed without sending sensitive business data to a third-party cloud service

## Who it helps

Mero Biz is designed for:

- Retail stores and grocery shops
- Restaurants, cafes and takeaways
- Hotels and guest houses
- Salons, spas and beauty businesses
- Wholesale and distribution companies
- Cooperatives and micro-finance institutions

Businesses can use Mero Biz to reduce manual data entry, keep accurate inventory, speed up checkout, organize staff workflows, track customer credit and prepare tax records.

## Local compliance and availability

Mero Biz supports business workflows for Nepal and the Philippines.

- **Nepal:** Annex 5 and Annex 6 books, Schedule 5 tax invoices, Schedule 7 credit notes, VAT threshold monitoring, BS and AD calendars, income-tax slabs and IRD CBMS integration
- **Philippines:** 12% VAT and non-VAT invoices, percentage tax, gross-income tax options, and individual and corporate tax slabs

The application is available for Windows through the Microsoft Store and for Android through Google Play:

- [Microsoft Store](https://apps.microsoft.com/detail/9P5QGP9P0R6T?hl=en-us&gl=AE&ocid=pdpshare)
- [Google Play](https://play.google.com/store/apps/details?id=com.elevenleaves.mero_biz&pcampaignid=web_share)

## Why businesses choose it

- **It works offline:** billing and reports do not stop when the internet is unavailable
- **It keeps data local:** financial, inventory and customer information remain on the business owner's device
- **It reduces operational friction:** industry-specific workflows are included instead of forcing every business to adapt to a generic system
- **It saves recurring platform costs:** the application is designed to avoid mandatory cloud database fees
- **It scales with the business:** subscription plans cover longer terms and the software supports additional industry verticals

## Who develops Mero Biz

Mero Biz is developed and maintained by Sadiksha Rana and the Mero Biz development team. The product is shaped through real-world business workflows and feedback from owners and operators.

The app and this supporting website are built with the goal of making dependable, accessible business software for entrepreneurs who may have unreliable internet or limited budgets for enterprise systems.

## Website functions

This repository contains the Mero Biz marketing and support website. It includes:

- A responsive home page and download calls to action
- Industry-specific feature pages
- Subscription plans with country-aware pricing
- A business education blog
- Frequently asked questions
- An about page
- A contact form
- Search-engine metadata, canonical links and structured data

## Technology

The website is built with:

- TanStack Start and TanStack Router
- React
- TypeScript
- Vite
- Tailwind CSS
- Cloudflare Workers for server-side deployment
- Resend for contact-form email delivery

## Local development

Use Node.js and npm or the repository's Bun setup.

```sh
git clone <this-repository-url>
cd mero-biz
npm install
npm run dev
```

Available npm scripts:

```sh
npm run dev
npm run build
npm run preview
npm run lint
npm test
```

## Deployment

The Cloudflare Workers workflow deploys on pushes to `main`. Configure these GitHub Actions secrets before deployment:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with permission to deploy Workers
- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID

The contact form uses Resend. Verify `merobiz.online` as a Resend sending domain, then add `RESEND_API_KEY` as a GitHub Actions secret. The deployment workflow configures it as a Worker secret.

- Sender: `website@merobiz.online`
- Recipient: `hypenest.official.2025@gmail.com`

Connect the production domain in Cloudflare to enable country-based pricing and server-side contact-form delivery. GitHub Pages remains available as a static fallback, but it cannot provide automatic country detection or server-side email delivery.
