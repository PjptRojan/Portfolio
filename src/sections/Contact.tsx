import { Mail, Phone, MapPin, Send, GitFork, ExternalLink } from "lucide-react";
import SectionHeading, { AnimatedSection } from "../components/ui";
import { personalInfo, socialLinks } from "../data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Github: GitFork,
  Linkedin: ExternalLink,
  Mail,
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? Let's connect!"
        />

        <AnimatedSection className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-surface-800 bg-surface-900/60 backdrop-blur-sm p-8 md:p-10 light:border-surface-200 light:bg-white/80">
            {/* Contact info */}
            <div className="space-y-5 mb-8">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-primary-500/10 group-hover:bg-primary-500/20 transition-colors">
                  <Mail size={20} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-0.5">Email</p>
                  <p className="text-surface-200 font-medium group-hover:text-primary-400 transition-colors light:text-surface-700">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-primary-500/10 group-hover:bg-primary-500/20 transition-colors">
                  <Phone size={20} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-0.5">Phone</p>
                  <p className="text-surface-200 font-medium group-hover:text-primary-400 transition-colors light:text-surface-700">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary-500/10">
                  <MapPin size={20} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs text-surface-500 mb-0.5">Location</p>
                  <p className="text-surface-200 font-medium light:text-surface-700">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-surface-800 light:bg-surface-200 mb-8" />

            {/* Social links */}
            <div>
              <p className="text-sm text-surface-500 mb-4">Find me on</p>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-surface-800 text-surface-400 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-200 light:border-surface-200"
                    >
                      {Icon && <Icon size={18} />}
                      <span className="text-sm font-medium">{link.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 pt-8 border-t border-surface-800/50 light:border-surface-200/50">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:from-primary-500 hover:to-primary-400 shadow-lg shadow-primary-600/25 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send size={16} />
                Send Message
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
