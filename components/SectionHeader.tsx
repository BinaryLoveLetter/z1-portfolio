import { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description: ReactNode;
  inView?: boolean;
}

export default function SectionHeader({
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-9 flex max-w-3xl flex-col gap-3 border-t border-white/10 pt-5 md:mb-12 md:gap-4 md:pt-6">
      <h2 className="max-w-xl text-balance font-display text-2xl font-semibold text-foreground md:text-4xl md:leading-tight">
        {title}
      </h2>
      <p className="max-w-2xl text-pretty text-base leading-7 text-stone-300/80 md:text-lg">
        {description}
      </p>
    </div>
  );
}
