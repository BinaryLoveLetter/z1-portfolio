"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

export default function TypewriterText({
  text,
  speed = 100,
  delay = 0,
  className = "",
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let typingTimer: ReturnType<typeof setTimeout> | undefined;

    const startTyping = () => {
      if (cancelled) return;
      setIsTyping(true);
      let index = 0;

      const typeNext = () => {
        if (cancelled) return;
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
          typingTimer = setTimeout(typeNext, speed);
        } else {
          setIsTyping(false);
        }
      };

      typingTimer = setTimeout(typeNext, speed);
    };

    setDisplayedText("");
    setIsTyping(false);

    const delayTimer = setTimeout(startTyping, delay);

    return () => {
      cancelled = true;
      clearTimeout(delayTimer);
      clearTimeout(typingTimer);
    };
  }, [text, speed, delay]);

  return (
    <span className={className}>
      {displayedText}
      {isTyping && (
        <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
      )}
    </span>
  );
}