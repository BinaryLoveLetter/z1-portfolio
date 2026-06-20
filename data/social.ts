import { SocialLink } from "./types";
import { siteConfig } from "./site";

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: siteConfig.github,
  },
  {
    name: "Email",
    href: `mailto:${siteConfig.email}`,
  },
];

export const socialIconMap: Record<string, string> = {
  GitHub: "github",
  Email: "mail",
};
