import { motion } from "framer-motion";
import {
  FileCode2, FileType, Code2, Palette,
  Atom, Layers, Database, Wind,
  Globe, GitBranch, GitFork,
} from "lucide-react";
import SectionHeading, { AnimatedSection } from "../components/ui";
import { skills, type Skill } from "../data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  FileCode2, FileType, Code2, Palette,
  Atom, Layers, Database, Wind,
  Globe, GitBranch, Github: GitFork,
};

const categories = ["Languages", "Frameworks", "Tools"] as const;

const categoryColors: Record<string, string> = {
  Languages: "from-blue-500/20 to-cyan-500/20 border-blue-500/20 hover:border-blue-400/40",
  Frameworks: "from-primary-500/20 to-violet-500/20 border-primary-500/20 hover:border-primary-400/40",
  Tools: "from-emerald-500/20 to-teal-500/20 border-emerald-500/20 hover:border-emerald-400/40",
};

const categoryIconColors: Record<string, string> = {
  Languages: "text-blue-400",
  Frameworks: "text-primary-400",
  Tools: "text-emerald-400",
};

function SkillBadge({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border bg-gradient-to-br backdrop-blur-sm transition-all duration-300 ${categoryColors[skill.category]}`}
    >
      {Icon && (
        <Icon size={20} className={`shrink-0 ${categoryIconColors[skill.category]}`} />
      )}
      <span className="text-sm font-medium text-surface-200 light:text-surface-700">
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="The tools and technologies I work with to build modern web applications"
        />

        <div className="space-y-12 ">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <AnimatedSection key={category}>
                <h3 className="text-lg font-semibold text-surface-300 light:text-surface-700 mb-5 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    category === "Languages" ? "bg-blue-400" :
                    category === "Frameworks" ? "bg-primary-400" : "bg-emerald-400"
                  }`} />
                  {category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 w-full">
                  {categorySkills.map((skill, i) => (
                    <SkillBadge key={skill.name} skill={skill} index={i} />
                  ))}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
