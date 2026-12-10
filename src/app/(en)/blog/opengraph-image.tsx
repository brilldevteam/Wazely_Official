import {
  createSocialImage,
  socialImageContentType,
  socialImageSize,
} from "@/lib/social-image";

export const alt = "The Wazely blog";
export const size = socialImageSize;
export const contentType = socialImageContentType;

export default function OpenGraphImage() {
  return createSocialImage({
    eyebrow: "Wazely Blog",
    title: "Practical ideas for growing GCC businesses.",
    description:
      "Guides on WhatsApp CRM, ERP, sales automation, and everyday business operations.",
    accent: "#22c7d4",
  });
}
