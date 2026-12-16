export type PricingMarket = "NP" | "PH";

export const pricingTiers = ["Basic", "Professional", "Premium"] as const;
export type PricingTier = (typeof pricingTiers)[number];

export const pricingTerms = [3, 6, 12] as const;
export type PricingTerm = (typeof pricingTerms)[number];

export const pricingPrices: Record<PricingMarket, Record<PricingTier, number | null>> = {
  NP: { Basic: null, Professional: 16650, Premium: null },
  PH: { Basic: 3000, Professional: 5750, Premium: 7500 },
};

export const pricingTermDiscounts: Record<PricingTerm, number> = {
  3: 10,
  6: 15,
  12: 0,
};

export function getPricingPrice(
  market: PricingMarket,
  tier: PricingTier,
  months: PricingTerm,
): number | null {
  const annualPrice = pricingPrices[market][tier];
  if (annualPrice === null) return null;

  return Math.round((annualPrice * months * (100 - pricingTermDiscounts[months])) / 1200);
}

export const pricingFeatures: {
  name: string;
  Basic: string;
  Professional: string;
  Premium: string;
}[] = [
  {
    name: "Business Branches",
    Basic: "1 Branch",
    Professional: "Up to 3 Branches",
    Premium: "Unlimited",
  },
  { name: "Staff Logins & Role Permissions", Basic: "No", Professional: "Yes", Premium: "Yes" },
  {
    name: "POS Billing, Thermal/A4 Print & Reprint",
    Basic: "Yes",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Inventory, Batches, Expiry & Purchases",
    Basic: "Yes",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Khata (Parties), Expenses, Income & Day Book",
    Basic: "Yes",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Standard P&L, Ledger Reports & .mbz Backups",
    Basic: "Yes",
    Professional: "Yes",
    Premium: "Yes",
  },
  { name: "Basic Offline AI Shortcuts", Basic: "Yes", Professional: "Yes", Premium: "Yes" },
  {
    name: "Restaurant (Tables / KOT / KDS / Delivery)",
    Basic: "No",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Salon (Appointments / Floor / Stylists)",
    Basic: "No",
    Professional: "Yes",
    Premium: "Yes",
  },
  { name: "Hotel PMS & Wholesale Dispatch", Basic: "No", Professional: "Yes", Premium: "Yes" },
  {
    name: "Google Drive Cloud Sync & P2P Wi-Fi Sync",
    Basic: "No",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Barcode Generator & Wireless Scanner",
    Basic: "No",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Tax Compliance (Nepal CBMS / PH BIR EIS)",
    Basic: "No",
    Professional: "Yes",
    Premium: "Yes",
  },
  {
    name: "Mero AI Cloud Live Copilot (Voice Automation)",
    Basic: "No",
    Professional: "No",
    Premium: "Yes",
  },
  {
    name: "Restaurant Customer Self-Ordering Kiosk",
    Basic: "No",
    Professional: "No",
    Premium: "Yes",
  },
  {
    name: "Salon Online Web Booking Portal Sync",
    Basic: "No",
    Professional: "No",
    Premium: "Yes",
  },
  {
    name: "Cooperative Suite (Savings, EMI Loans, Collector)",
    Basic: "No",
    Professional: "No",
    Premium: "Yes",
  },
  { name: "Priority Support", Basic: "No", Professional: "No", Premium: "Yes" },
];

export const pricingWhatsappUrls: Record<PricingMarket, string> = {
  NP: "https://wa.me/971543810741",
  PH: "https://wa.me/639974988958",
};

export function getPricingMarket(countryCode: string | null | undefined): PricingMarket {
  return countryCode?.trim().toUpperCase() === "NP" ? "NP" : "PH";
}
