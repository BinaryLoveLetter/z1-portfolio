import {
  Rocket,
  Layers,
  Code,
  Sparkles,
  Image as ImageIcon,
  Monitor,
  Zap,
  Target,
  Lightbulb,
  Github,
  Mail,
  Link as LinkIcon,
} from "lucide-react";

const SIZE_SM = "w-5 h-5";
const SIZE_MD = "w-6 h-6";
const SIZE_LG = "w-8 h-8";
const decorativeIconProps = {
  "aria-hidden": true,
  focusable: "false",
} as const;

export const achievementIcons: Record<string, React.ReactNode> = {
  rocket: <Rocket {...decorativeIconProps} className={SIZE_LG} />,
  layers: <Layers {...decorativeIconProps} className={SIZE_LG} />,
  code: <Code {...decorativeIconProps} className={SIZE_LG} />,
  sparkles: <Sparkles {...decorativeIconProps} className={SIZE_LG} />,
};

export const expertiseIcons: Record<string, React.ReactNode> = {
  "ai-art": <ImageIcon {...decorativeIconProps} className={SIZE_MD} />,
  "web-fullstack": <Code {...decorativeIconProps} className={SIZE_MD} />,
  "desktop-app": <Monitor {...decorativeIconProps} className={SIZE_MD} />,
};

export const heroStatIcons: Record<string, React.ReactNode> = {
  projects: <Code {...decorativeIconProps} className={SIZE_SM} />,
  "ai-works": <ImageIcon {...decorativeIconProps} className={SIZE_SM} />,
  experience: <Monitor {...decorativeIconProps} className={SIZE_SM} />,
};

export const highlightIcons: Record<string, React.ReactNode> = {
  zap: <Zap {...decorativeIconProps} className={SIZE_SM} />,
  target: <Target {...decorativeIconProps} className={SIZE_SM} />,
  lightbulb: <Lightbulb {...decorativeIconProps} className={SIZE_SM} />,
};

export const socialIcons: Record<string, React.ReactNode> = {
  github: <Github {...decorativeIconProps} className={SIZE_MD} />,
  mail: <Mail {...decorativeIconProps} className={SIZE_MD} />,
};

export const socialIconsSm: Record<string, React.ReactNode> = {
  github: <Github {...decorativeIconProps} className={SIZE_SM} />,
  mail: <Mail {...decorativeIconProps} className={SIZE_SM} />,
};

export const fallbackIcon = <Sparkles {...decorativeIconProps} className={SIZE_LG} />;
export const fallbackIconMd = <LinkIcon {...decorativeIconProps} className={SIZE_MD} />;
export const fallbackIconSm = <LinkIcon {...decorativeIconProps} className={SIZE_SM} />;
