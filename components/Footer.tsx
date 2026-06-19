import { socialLinks, socialIconMap } from "@/data/social";
import { socialIconsSm, fallbackIconSm } from "./iconMap";
import zhCN from "@/locales/zh-CN";

export default function Footer() {
  const t = zhCN;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-transparent pb-24 pt-10 sm:py-10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-stone-400/75">
              © {currentYear} {t.footer.copyright}
            </p>
          </div>

          <div className="text-sm text-stone-400/70">
            <span>{t.footer.using}</span>
          </div>

          <div className="flex gap-2">
            {socialLinks
              .filter((link) => link.name !== "Email")
              .map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-stone-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/30 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-95"
                  aria-label={link.name}
                >
                  {socialIconsSm[socialIconMap[link.name]] || fallbackIconSm}
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
