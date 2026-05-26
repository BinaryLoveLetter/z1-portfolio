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

export const achievementIcons: Record<string, React.ReactNode> = {
  rocket: <Rocket className={SIZE_LG} />,
  layers: <Layers className={SIZE_LG} />,
  code: <Code className={SIZE_LG} />,
  sparkles: <Sparkles className={SIZE_LG} />,
};

export const expertiseIcons: Record<string, React.ReactNode> = {
  "ai-art": <ImageIcon className={SIZE_MD} />,
  "web-fullstack": <Code className={SIZE_MD} />,
  "desktop-app": <Monitor className={SIZE_MD} />,
};

export const heroStatIcons: Record<string, React.ReactNode> = {
  projects: <Code className={SIZE_SM} />,
  "ai-works": <ImageIcon className={SIZE_SM} />,
  experience: <Monitor className={SIZE_SM} />,
};

export const highlightIcons: Record<string, React.ReactNode> = {
  zap: <Zap className={SIZE_SM} />,
  target: <Target className={SIZE_SM} />,
  lightbulb: <Lightbulb className={SIZE_SM} />,
};

export const socialIcons: Record<string, React.ReactNode> = {
  github: <Github className={SIZE_MD} />,
  mail: <Mail className={SIZE_MD} />,
};

export const socialIconsSm: Record<string, React.ReactNode> = {
  github: <Github className={SIZE_SM} />,
  mail: <Mail className={SIZE_SM} />,
};

export const fallbackIcon = <Sparkles className={SIZE_LG} />;
export const fallbackIconMd = <LinkIcon className={SIZE_MD} />;
export const fallbackIconSm = <LinkIcon className={SIZE_SM} />;
