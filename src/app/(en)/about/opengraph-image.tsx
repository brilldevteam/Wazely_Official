import {
  createSocialImage,
  socialImageContentType,
  socialImageSize,
} from "@/lib/social-image";

export const alt = "About Wazely, business software for the GCC";
export const size = socialImageSize;
export const contentType = socialImageContentType;

export default function OpenGraphImage() {
  return createSocialImage({
    eyebrow: "About Wazely",
    title: "Focused business software for growing GCC companies.",
    description:
      "Wazely CRM, Wazely ERP and Wazely Color for teams in Qatar, Saudi Arabia, the UAE and the GCC.",
    accent: "#7c5ce7",
  });
}
