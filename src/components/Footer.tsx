import { Heart, ArrowUp, GitFork, ExternalLink, Mail } from "lucide-react";
import { Link } from "react-scroll";
import { socialLinks, personalInfo } from "../data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Github: GitFork,
  Linkedin: ExternalLink,
  Mail,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-800 bg-surface-950/50 light:bg-surface-100/50 light:border-surface-200">
      {/* Back to top */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
        <Link
          to="hero"
          smooth
          duration={600}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 hover:bg-primary-500 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <ArrowUp size={18} />
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold">
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                {personalInfo.name.split(" ")[0]}
              </span>
              <span className="text-surface-400">.dev</span>
            </h3>
            <p className="text-sm text-surface-500 mt-1">
              Building the web, one component at a time.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-surface-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
                  aria-label={link.name}
                >
                  {Icon && <Icon size={20} />}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-surface-800/50 text-center">
          <p className="text-sm text-surface-500 flex items-center justify-center gap-1.5">
            © {new Date().getFullYear()} {personalInfo.name}. Made with
            <Heart size={14} className="text-red-500 fill-red-500" />
            and React.
          </p>
        </div>
      </div>
    </footer>
  );
}
