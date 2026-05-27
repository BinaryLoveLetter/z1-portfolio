import { Heart } from "lucide-react";
import { socialLinks, socialIconMap } from "@/data/social";
import { socialIconsSm, fallbackIconSm } from "./iconMap";
import zhCN from "@/locales/zh-CN";

export default function Footer() {
  const t = zhCN;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/80 backdrop-blur-md border-t border-white/10 py-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              © {currentYear} {t.footer.copyright}
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <span>{t.footer.builtWith}</span>
            <Heart className="w-4 h-4 text-primary fill-current" />
            <span>{t.footer.using}</span>
          </div>

          <div className="flex gap-4">
            {socialLinks
              .filter((link) => link.name !== "Email")
              .map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${link.color} transition-colors`}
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
