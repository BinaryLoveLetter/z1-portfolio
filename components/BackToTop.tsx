"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

const SCROLL_THRESHOLD_VIEWPORTS = 2.25;
const MIN_SCROLL_THRESHOLD = 1600;
const FOCUS_AFTER_SCROLL_MS = 450;
const TEXT_ENTRY_SELECTOR = "input, textarea, select, [contenteditable='true']";
const MOBILE_CONTACT_QUERY = "(max-width: 767px)";
const MOBILE_CONTACT_HIDE_BOTTOM_RATIO = 0.4;
const MOBILE_PAGE_END_HIDE_PX = 144;

interface BackToTopProps {
  thresholdViewports?: number;
  minScrollThreshold?: number;
  hideWhenMobileContactVisible?: boolean;
}

export default function BackToTop({
  thresholdViewports = SCROLL_THRESHOLD_VIEWPORTS,
  minScrollThreshold = MIN_SCROLL_THRESHOLD,
  hideWhenMobileContactVisible = true,
}: BackToTopProps) {
  const t = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  const [isTextEntryFocused, setIsTextEntryFocused] = useState(false);
  const visibleRef = useRef(false);

  const updateVisibility = useCallback(() => {
    const contactSection = document.getElementById("contact");
    const contactRect = contactSection?.getBoundingClientRect();
    const isMobile = window.matchMedia(MOBILE_CONTACT_QUERY).matches;
    const isMobileContactVisible = Boolean(
      hideWhenMobileContactVisible &&
        isMobile &&
        contactRect &&
        contactRect.top < window.innerHeight &&
        contactRect.bottom > window.innerHeight * MOBILE_CONTACT_HIDE_BOTTOM_RATIO
    );
    const remainingScroll = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    const isMobileNearPageEnd = isMobile && remainingScroll < MOBILE_PAGE_END_HIDE_PX;
    const hasPassedThreshold = window.scrollY > Math.max(window.innerHeight * thresholdViewports, minScrollThreshold);
    const shouldShow = hasPassedThreshold && !isMobileContactVisible && !isMobileNearPageEnd;

    if (shouldShow !== visibleRef.current) {
      visibleRef.current = shouldShow;
      setIsVisible(shouldShow);
    }
  }, [hideWhenMobileContactVisible, minScrollThreshold, thresholdViewports]);

  useMotionValueEvent(scrollY, "change", updateVisibility);

  useEffect(() => {
    updateVisibility();
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("resize", updateVisibility);
    };
  }, [updateVisibility]);

  useEffect(() => {
    let frameId: number | undefined;

    const isTextEntryElement = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.matches(TEXT_ENTRY_SELECTOR);

    const handleFocusIn = (event: FocusEvent) => {
      if (isTextEntryElement(event.target)) {
        setIsTextEntryFocused(true);
      }
    };

    const handleFocusOut = () => {
      if (frameId !== undefined) {
        cancelAnimationFrame(frameId);
      }
      frameId = requestAnimationFrame(() => {
        setIsTextEntryFocused(isTextEntryElement(document.activeElement));
        frameId = undefined;
      });
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      if (frameId !== undefined) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.setTimeout(
      () => {
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 0 : FOCUS_AFTER_SCROLL_MS
    );
  };

  return (
    <AnimatePresence>
      {isVisible && !isTextEntryFocused && (
        <motion.button
          type="button"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-3.5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-background/65 text-primary shadow-glow-md backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/10 hover:shadow-glow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-95 sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
          aria-label={t.common.backToTop}
        >
          <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
