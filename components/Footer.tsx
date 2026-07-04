import Link from "next/link";
import { socialLinks, socialIconMap } from "@/data/social";
import { siteConfig } from "@/data/site";
import { socialIconsSm, fallbackIconSm } from "./iconMap";
import zhCN from "@/locales/zh-CN";

const footerNavLinks = [
  { label: zhCN.nav.about, href: "/#about" },
  { label: zhCN.nav.skills, href: "/#skills" },
  { label: zhCN.nav.showcase, href: "/showcase" },
  { label: zhCN.nav.projects, href: "/#projects" },
  { label: zhCN.nav.creations, href: "/#creations" },
  { label: zhCN.timeline.sectionTitle, href: "/#timeline" },
  { label: zhCN.nav.contact, href: "/#contact" },
];

export default function Footer() {
  const t = zhCN;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-white/10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(110,231,216,0.06),transparent_32rem)] pb-[calc(2.25rem+env(safe-area-inset-bottom))] pt-10 sm:pb-10 md:pt-12"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-7 border-b border-white/10 pb-7 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:items-start md:gap-9 md:pb-8">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full font-display text-base font-semibold text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-xl text-sm leading-6 text-stone-300/70 md:mt-4 md:leading-7">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-label={t.footer.navAriaLabel}>
            <h2 className="text-sm font-semibold text-foreground">{t.footer.navTitle}</h2>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:mt-4 md:grid-cols-1">
              {footerNavLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 w-fit items-center rounded-full pr-4 text-sm text-stone-400/75 transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0 md:py-1 md:pr-0"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-foreground">{t.footer.contactTitle}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-3 md:mt-4 md:block">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 text-sm text-stone-300/80 transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-9 md:px-2.5 md:py-1.5"
              >
                <span className="shrink-0 text-primary/80" aria-hidden="true">
                  {socialIconsSm.mail}
                </span>
                <span className="min-w-0 break-all">{siteConfig.email}</span>
              </a>
              <div className="flex gap-2 md:mt-5">
                {socialLinks
                  .filter((link) => link.name !== "Email")
                  .map((link) => {
                    const isExternal = link.href.startsWith("http");

                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-stone-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/30 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-95 md:h-9 md:w-9"
                        aria-label={
                          isExternal ? `${link.name}（${t.common.externalAriaSuffix}）` : link.name
                        }
                      >
                        {socialIconsSm[socialIconMap[link.name]] || fallbackIconSm}
                      </a>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 pt-4 text-[13px] leading-5 text-stone-400/70 md:flex-row md:items-center md:justify-between md:gap-3 md:pt-6 md:text-sm md:leading-6">
          <p>© {currentYear} {siteConfig.name}. {t.footer.copyright}</p>
          <p>{t.footer.using}</p>
        </div>
      </div>
    </footer>
  );
}
