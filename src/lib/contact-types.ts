export const contactRecipient = "hypenest.official.2025@gmail.com";

export const contactBusinessTypes = [
  "Retail",
  "Restaurant",
  "Hotel",
  "Salon",
  "Wholesale",
  "Cooperative",
] as const;

export type ContactBusinessType = (typeof contactBusinessTypes)[number];

export type ContactFormSubmission = {
  name: string;
  email: string;
  businessType: ContactBusinessType;
  message: string;
};

export function isContactBusinessType(value: string): value is ContactBusinessType {
  return contactBusinessTypes.some((businessType) => businessType === value);
}
