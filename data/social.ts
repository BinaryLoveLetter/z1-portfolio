import { SocialLink } from "./types";
import { siteConfig } from "./site";

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: siteConfig.github,
    color: "hover:text-white",
  },
  {
    name: "Email",
    href: `mailto:${siteConfig.email}`,
    color: "hover:text-primary",
  },
];

export const socialIconMap: Record<string, string> = {
  GitHub: "github",
  Email: "mail",
};
