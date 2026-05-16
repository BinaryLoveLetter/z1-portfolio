import { Heart, Github, Linkedin, Twitter } from "lucide-react";
import { socialLinks } from "@/data/social";

const iconMap: Record<string, React.ReactNode> = {
  GitHub: <Github className="w-5 h-5" />,
  LinkedIn: <Linkedin className="w-5 h-5" />,
  Twitter: <Twitter className="w-5 h-5" />,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/80 backdrop-blur-md border-t border-white/10 py-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              © {currentYear} AI & Creative Technologist. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-primary fill-current" />
            <span>using Vibe Coding</span>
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
                  {iconMap[link.name]}
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
