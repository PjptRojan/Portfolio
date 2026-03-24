import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, FolderOpen } from "lucide-react";
import SectionHeading, { AnimatedSection } from "../components/ui";
import { projects } from "../data/portfolio";

export default function Projects() {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="A showcase of my recent work and personal projects"
        />

        {/* Filter tabs */}
        <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                active === cat
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                  : "text-surface-400 border border-surface-800 hover:border-primary-500/30 hover:text-primary-400 light:border-surface-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Project cards */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="group h-full rounded-2xl border border-surface-800 bg-surface-900/60 backdrop-blur-sm overflow-hidden hover:border-primary-500/30 hover:shadow-xl hover:shadow-primary-500/5 hover:-translate-y-1 transition-all duration-300 light:border-surface-200 light:bg-white/80">
                  {/* Color header bar */}
                  <div className="h-1.5 bg-gradient-to-r from-primary-500 to-primary-700 opacity-60 group-hover:opacity-100 transition-opacity" />

                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-primary-500/10">
                        <FolderOpen
                          size={22}
                          className="text-primary-400"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-surface-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
                            aria-label="GitHub"
                          >
                            <GitFork size={18} />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-surface-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
                            aria-label="Live demo"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title & description */}
                    <h3 className="text-xl font-bold text-surface-200 mb-2 group-hover:text-primary-400 transition-colors light:text-surface-800">
                      {project.title}
                    </h3>
                    <p className="text-sm text-surface-400 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
