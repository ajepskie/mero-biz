import { z } from "zod";
import {
  contactBusinessTypes,
  contactRecipient,
  type ContactFormSubmission,
} from "./contact-types";

const contactSender = "Mero Biz Website <website@merobiz.online>";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  businessType: z.enum(contactBusinessTypes),
  message: z.string().trim().min(1).max(5000),
});

export async function sendContactEmail(
  submission: ContactFormSubmission,
  apiKey: string,
): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: contactSender,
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
    }),
  });

  if (!response.ok) {
    throw new Error(`Contact email provider returned HTTP ${response.status}`);
  }
}
