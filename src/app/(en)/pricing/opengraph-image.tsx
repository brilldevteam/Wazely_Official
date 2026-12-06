import {
  createSocialImage,
  socialImageContentType,
  socialImageSize,
} from "@/lib/social-image";

export const alt = "Wazely pricing for CRM and ERP plans in QAR";
export const size = socialImageSize;
export const contentType = socialImageContentType;

export default function OpenGraphImage() {
  return createSocialImage({
    eyebrow: "Pricing",
    title: "Simple monthly pricing for Wazely CRM and ERP.",
    description:
      "CRM from QAR 189 and ERP from QAR 299 per month, billed monthly in QAR.",
    accent: "#20c8d4",
  });
}
