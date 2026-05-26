import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={`bg-card backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-300 ${
        hover ? "hover:border-primary/50" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
