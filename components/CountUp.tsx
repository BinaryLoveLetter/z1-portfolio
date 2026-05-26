"use client";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

interface CountUpProps {
  end: number;
  duration?: number;
  start?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export default function CountUp({
  end,
  duration = 2000,
  start = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const hasStarted = useRef(false);
  const prevEndRef = useRef(end);
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    if (end !== prevEndRef.current) {
      hasStarted.current = false;
      prevEndRef.current = end;
    }

    if (!inView || hasStarted.current) return;

    hasStarted.current = true;
    const startTime = performance.now();

    const easeOutExpo = (x: number) => {
      return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
    };

    const formatNumber = (num: number) => {
      const fixed = num.toFixed(decimals);
      if (decimals === 0) {
        return parseInt(fixed).toLocaleString("zh-CN");
      }
      return parseFloat(fixed).toLocaleString("zh-CN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    };

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = start + (end - start) * easeOutExpo(progress);

      if (spanRef.current) {
        spanRef.current.textContent = `${prefix}${formatNumber(currentCount)}${suffix}`;
      }

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(animate);
      } else if (spanRef.current) {
        spanRef.current.textContent = `${prefix}${formatNumber(end)}${suffix}`;
      }
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [inView, start, end, duration, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      <span ref={spanRef}>
        {prefix}{start.toLocaleString("zh-CN")}{suffix}
      </span>
    </span>
  );
}
