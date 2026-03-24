import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import SectionHeading from "../components/ui";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Work Experience"
          subtitle="My professional journey and the companies I've contributed to"
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/50 via-primary-600/30 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative mb-12 md:mb-16 ${
                index % 2 === 0
                  ? "md:pr-[calc(50%+2rem)] md:text-right"
                  : "md:pl-[calc(50%+2rem)]"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-1 left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-[3px] border-primary-500 bg-surface-950 light:bg-white z-10`}
              />

              {/* Mobile offset */}
              <div className="ml-14 md:ml-0">
                {/* Card */}
                <div className="rounded-2xl border border-surface-800 bg-surface-900/60 backdrop-blur-sm p-6 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 light:border-surface-200 light:bg-white/80">
                  {/* Header */}
                  <div className={`flex items-start gap-3 mb-4 ${index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}>
                    <div className="p-2.5 rounded-xl bg-primary-500/10 shrink-0">
                      <Briefcase size={20} className="text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-surface-200 light:text-surface-800">
                        {exp.role}
                      </h3>
                      <p className="text-primary-400 font-medium text-sm">
                        {exp.company}
                      </p>
                      <div className={`flex items-center gap-1.5 mt-1 text-xs text-surface-500 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                        <Calendar size={12} />
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className={`text-sm text-surface-400 leading-relaxed flex items-start gap-2 ${
                          index % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500/50 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
