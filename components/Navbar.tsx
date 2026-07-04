"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useMemo } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLocale } from "@/hooks/useLocale";

const SCROLL_THRESHOLD = 20;
const MOBILE_MENU_ID = "mobile-nav-menu";
const MOBILE_MENU_TITLE_ID = "mobile-nav-menu-title";
const ACTIVE_SECTION_PROBE_Y = 140;
const PAGE_END_THRESHOLD = 4;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
    };
  }, []);

  return prefersReducedMotion;
}

export default function Navbar() {
  const t = useLocale();
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();

  const navItems = useMemo(
    () => [
      { name: t.nav.about, href: "/#about", sectionId: "about" },
      { name: t.nav.skills, href: "/#skills", sectionId: "skills" },
      { name: t.nav.showcase, href: "/showcase", sectionId: "showcase" },
      { name: t.nav.projects, href: "/#projects", sectionId: "projects" },
      { name: t.nav.creations, href: "/#creations", sectionId: "creations" },
      { name: t.timeline.sectionTitle, href: "/#timeline", sectionId: "timeline" },
      { name: t.nav.contact, href: "/#contact", sectionId: "contact" },
    ],
    [t]
  );
  const sectionNavItems = useMemo(() => navItems.filter((item) => item.sectionId !== "contact"), [navItems]);
  const contactNavItem = useMemo(() => navItems.find((item) => item.sectionId === "contact"), [navItems]);

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrolledRef = useRef(false);

  const closeMenu = (restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) {
      setTimeout(() => {
        toggleRef.current?.focus();
      }, 0);
    }
  };

  const handleMobileNavClick = (href: string) => {
    closeMenu(false);

    const hashIndex = href.indexOf("#");
    const targetId = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
    const targetPath = hashIndex >= 0 ? href.slice(0, hashIndex) || "/" : href;

    if (!targetId) {
      window.location.href = href;
      return;
    }

    setTimeout(() => {
      if (targetPath !== window.location.pathname) {
        window.location.href = href;
        return;
      }

      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      } else {
        window.location.hash = href;
      }

      const nextHash = `#${targetId}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }

      toggleRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > SCROLL_THRESHOLD;
      if (isScrolled !== scrolledRef.current) {
        scrolledRef.current = isScrolled;
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      if (pathname.startsWith("/showcase")) {
        setActiveSection("showcase");
        return;
      }

      const isNearPageEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - PAGE_END_THRESHOLD;
      if (isNearPageEnd) {
        setActiveSection(contactNavItem?.sectionId ?? "");
        return;
      }

      const currentItem = navItems.find((item) => {
        if (item.href === "/showcase") return false;

        const section = document.getElementById(item.sectionId);
        if (!section) return false;

        const rect = section.getBoundingClientRect();
        return rect.top <= ACTIVE_SECTION_PROBE_Y && rect.bottom > ACTIVE_SECTION_PROBE_Y;
      });

      setActiveSection(currentItem?.sectionId ?? "");
    };

    const requestUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
    };
  }, [contactNavItem?.sectionId, navItems, pathname]);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeMenu();
        }

        if (e.key === "Tab") {
          const focusableEls = menuRef.current?.querySelectorAll<HTMLElement>(
            'a, button, [tabindex]:not([tabindex="-1"])'
          );
          if (!focusableEls || focusableEls.length === 0) return;

          const first = focusableEls[0];
          const last = focusableEls[focusableEls.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", closeOnDesktop);
    return () => mediaQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <nav
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6"
      role="navigation"
      aria-label={t.nav.ariaLabel}
    >
      <div
        className={`pointer-events-auto relative z-20 mx-auto mt-0 max-w-6xl rounded-full border px-3 shadow-glow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4 md:mt-1 ${
          isOpen
            ? "border-primary/25 bg-background/95 backdrop-blur-2xl"
            : scrolled
            ? "border-white/[0.14] bg-background/90 backdrop-blur-xl"
            : "border-white/10 bg-background/60 backdrop-blur-lg"
        }`}
      >
        <div className="flex h-12 items-center justify-between md:h-14">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full px-2 font-display text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:text-base md:min-h-0 md:py-1"
            >
              {siteConfig.name}
            </Link>
          </div>

          <div className="hidden items-center lg:flex">
            <div className="ml-10 flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.035] p-1">
              {sectionNavItems.map((item) => {
                const isActive = activeSection === item.sectionId;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    prefetch={item.href === "/showcase" ? false : undefined}
                    className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-stone-300/75 hover:bg-white/[0.055] hover:text-foreground"
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.name}
                    <span
                      className={`absolute inset-x-4 bottom-1 h-px bg-primary transition-all duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-80"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            <Link
              href="/#contact"
              className={`ml-7 inline-flex items-center border-b pb-1 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                activeSection === "contact"
                  ? "border-primary text-primary"
                  : "border-primary/70 text-primary hover:text-primary-light"
              }`}
              aria-current={activeSection === "contact" ? "location" : undefined}
            >
              {t.nav.contactMe}
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/#contact"
              tabIndex={isOpen ? -1 : undefined}
              aria-hidden={isOpen ? true : undefined}
              className={`items-center overflow-hidden whitespace-nowrap rounded-full text-sm font-medium text-primary transition-all duration-300 hover:text-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                isOpen ? "hidden" : "inline-flex min-h-11 px-3"
              }`}
            >
              {t.nav.contact}
            </Link>
            <button
              type="button"
              ref={toggleRef}
              onClick={() => setIsOpen(!isOpen)}
              tabIndex={isOpen ? -1 : undefined}
              aria-hidden={isOpen ? true : undefined}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/30 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary active:scale-95 ${
                isOpen
                  ? "border-primary/35 bg-primary/10 text-primary shadow-glow-sm"
                  : "border-white/10 bg-white/[0.035] text-stone-300"
              } ${isOpen ? "pointer-events-none opacity-0" : ""}`}
              aria-expanded={isOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-haspopup="dialog"
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {isOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-auto fixed inset-0 z-10 bg-background/82 backdrop-blur-xl lg:hidden"
            onClick={() => closeMenu()}
          />

          <div
            ref={menuRef}
            className="pointer-events-auto relative z-20 mx-auto mt-2 w-[calc(100%-1rem)] max-h-[calc(100dvh-4.4rem)] overflow-y-auto rounded-[1.45rem] border border-white/[0.16] bg-[linear-gradient(180deg,rgba(16,23,21,1),rgba(8,10,8,1))] p-2.5 shadow-[0_24px_68px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl lg:hidden"
            id={MOBILE_MENU_ID}
            role="dialog"
            aria-modal="true"
            aria-labelledby={MOBILE_MENU_TITLE_ID}
          >
            <div className="flex items-center justify-between px-3 pb-2 pt-1">
              <p id={MOBILE_MENU_TITLE_ID} className="text-xs font-medium text-stone-200/75">
                {t.nav.mobileMenuLabel}
              </p>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => {
                  closeMenu();
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-stone-300/75 transition-colors duration-300 hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/55"
                aria-label={t.nav.closeMenu}
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-[1.1rem] border border-white/[0.07] bg-white/[0.025]">
              {sectionNavItems.map((item) => {
                const isActive = activeSection === item.sectionId;

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(event) => {
                      if (item.href.includes("#")) {
                        event.preventDefault();
                        handleMobileNavClick(item.href);
                      } else {
                        closeMenu(false);
                      }
                    }}
                    className={`group relative flex min-h-[3.1rem] items-center justify-between border-t border-white/[0.055] px-4 py-3 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] first:border-t-0 focus-visible:bg-white/[0.055] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/45 ${
                      isActive
                        ? "bg-primary/12 pl-5 text-primary before:absolute before:left-2 before:top-1/2 before:h-5 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-primary"
                        : "text-stone-300/80 hover:bg-white/[0.055] hover:text-foreground"
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className="min-w-0 flex-1 truncate" title={item.name}>
                      {item.name}
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 ${
                        isActive ? "text-primary" : "text-stone-500/70"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            {contactNavItem && (
              <a
                href={contactNavItem.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleMobileNavClick(contactNavItem.href);
                }}
                className={`group mt-2 flex min-h-[3.15rem] items-center justify-between rounded-[1.1rem] border px-4 py-3 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/55 ${
                  activeSection === "contact"
                    ? "border-primary/35 bg-primary/14 text-primary"
                    : "border-primary/20 bg-primary/10 text-primary hover:border-primary/35 hover:bg-primary/14"
                }`}
                aria-current={activeSection === "contact" ? "location" : undefined}
              >
                <span className="min-w-0 flex-1 truncate" title={contactNavItem.name}>
                  {contactNavItem.name}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
        </>
      )}
    </nav>
  );
}
