import { User, MapPin, Briefcase } from "lucide-react";
import SectionHeading, { AnimatedSection } from "../components/ui";
import { personalInfo } from "../data/portfolio";
import profile from "../assets/4K0A1403__01.jpg"

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Me"
          subtitle="Get to know more about who I am and what I do"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar / Visual */}
          <AnimatedSection>
            <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80">
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-500 to-primary-700 p-[3px]">
                <div className="w-full h-full rounded-full bg-surface-950 light:bg-white flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-900/40 to-surface-900 light:from-primary-100 light:to-surface-50 flex items-center justify-center">
                    {/* <User
                      size={80}
                      className="text-primary-400 opacity-60"
                      strokeWidth={1}
                    /> */}
                    <img src={profile} alt="profile-img" className="rounded-full w-full h-full object-cover"/>
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-primary-600/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-primary-500/20 rounded-full blur-xl animate-pulse [animation-delay:1s]" />
            </div>
          </AnimatedSection>

          {/* Bio */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-surface-300 light:text-surface-600">
                {personalInfo.summary}
              </p>
              <p className="text-surface-400 leading-relaxed">
                I thrive in collaborative environments and enjoy turning complex
                problems into simple, elegant solutions. My focus is always on
                writing clean, maintainable code that delivers exceptional user
                experiences.
              </p>

              {/* Info cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-surface-800 bg-surface-900/40 light:border-surface-200 light:bg-surface-50">
                  <MapPin size={18} className="text-primary-400 shrink-0" />
                  <div>
                    <p className="text-xs text-surface-500">Location</p>
                    <p className="text-sm font-medium text-surface-300 light:text-surface-700">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-surface-800 bg-surface-900/40 light:border-surface-200 light:bg-surface-50">
                  <Briefcase size={18} className="text-primary-400 shrink-0" />
                  <div>
                    <p className="text-xs text-surface-500">Role</p>
                    <p className="text-sm font-medium text-surface-300 light:text-surface-700">
                      {personalInfo.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
