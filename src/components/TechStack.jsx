
import { motion } from "framer-motion";

import {
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiR,
  SiReact,
  SiJavascript,
  SiFastapi,
  SiPostgresql,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  BrainCircuit,
  Database,
  BarChart3,
  Code2,
} from "lucide-react";

const skillGroups = [
  {
    title: "Data Science & Machine Learning",
    description: "Working with data, statistical methods and predictive models.",
    icon: BrainCircuit,
    skills: [
      { name: "Python", logo: SiPython },
      { name: "R", logo: SiR },
      { name: "Pandas", logo: SiPandas },
      { name: "NumPy", logo: SiNumpy },
      { name: "Scikit-learn", logo: SiScikitlearn },
    ],
  },
  {
    title: "Databases & Data Engineering",
    description: "Managing, querying and processing structured data.",
    icon: Database,
    skills: [
      { name: "SQL" },
      { name: "MySQL" },
      { name: "SQL Server" },
      { name: "Oracle Database" },
      { name: "PostgreSQL", logo: SiPostgresql },
      { name: "ETL / ELT" },
    ],
  },
  {
    title: "Analytics & Visualization",
    description: "Exploring data and communicating meaningful insights.",
    icon: BarChart3,
    skills: [
      { name: "Power BI" },
      { name: "Tableau" },
      { name: "Microsoft Excel" },
      { name: "Exploratory Data Analysis" },
      { name: "Statistical Analysis" },
    ],
  },
  {
    title: "Development & Tools",
    description: "Building applications and managing development workflows.",
    icon: Code2,
    skills: [
      { name: "FastAPI", logo: SiFastapi },
      { name: "React", logo: SiReact },
      { name: "JavaScript", logo: SiJavascript },
      { name: "Git", logo: SiGit },
      { name: "GitHub", logo: SiGithub },
      { name: "Java" },
      { name: "Linux" },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative py-28 bg-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="section-container relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-primary text-sm font-semibold
                        tracking-widest uppercase mb-4">
            My Technical Toolkit
          </p>

          <h2 className="text-4xl md:text-5xl font-bold
                         tracking-tight text-white">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>

          <p className="mt-5 text-slate-400 text-base md:text-lg leading-relaxed">
            A collection of programming languages, frameworks,
            databases and tools I use across data science,
            machine learning, analytics and software development.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <motion.div
                key={group.title}
                variants={cardAnimation}
                className="p-6 md:p-7 rounded-2xl
                           bg-surface/70 border border-slate-800
                           hover:border-primary/30
                           transition-colors duration-300"
              >
                {/* Category Heading */}
                <div className="flex items-start gap-4 mb-7">
                  <div className="w-12 h-12 shrink-0 rounded-xl
                                  bg-primary/10 flex items-center
                                  justify-center">
                    <GroupIcon size={23} className="text-primary" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Individual Skills */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.logo;

                    return (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2
                                   px-3 py-2 rounded-lg
                                   bg-slate-800/70
                                   border border-slate-700/70
                                   text-sm text-slate-300
                                   hover:text-white
                                   hover:border-primary/40
                                   transition-colors duration-200"
                      >
                        {SkillIcon && (
                          <SkillIcon
                            size={15}
                            className="text-slate-400"
                          />
                        )}

                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
