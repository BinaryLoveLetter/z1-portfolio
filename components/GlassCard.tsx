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
      className={`rounded-2xl border border-white/10 bg-white/[0.035] p-1.5 shadow-glow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hover ? "hover:border-primary/25 hover:bg-white/[0.055]" : ""
      } ${className}`}
    >
      <div className="h-full rounded-[1.25rem] border border-white/[0.07] bg-card shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        {children}
      </div>
    </div>
  );
}
