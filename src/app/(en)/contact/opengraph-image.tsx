import {
  createSocialImage,
  socialImageContentType,
  socialImageSize,
} from "@/lib/social-image";

export const alt = "Contact Wazely and book a demo";
export const size = socialImageSize;
export const contentType = socialImageContentType;

export default function OpenGraphImage() {
  return createSocialImage({
    eyebrow: "Contact Wazely",
    title: "Let's find the right Wazely setup for your team.",
    description:
      "Book a Wazely CRM or ERP demo, or talk to our team on WhatsApp or email.",
    accent: "#25d366",
  });
}
