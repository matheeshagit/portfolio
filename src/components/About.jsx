
import { motion } from "framer-motion";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  BarChart3,
} from "lucide-react";

export default function About() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const focusAreas = [
    {
      icon: BrainCircuit,
      title: "AI & Machine Learning",
      description: "Developing predictive models and intelligent solutions.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Data Science",
      description: "Exploring data through analysis and statistical methods.",
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Working with databases and data processing pipelines.",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Turning data into insights through visualization and BI.",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 bg-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <motion.div
        className="section-container relative z-10"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Profile Image */}
          <motion.div
            variants={fadeUp}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl border border-primary/20 rotate-3" />

              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="relative w-72 h-80 md:w-80 md:h-96
                           overflow-hidden rounded-2xl
                           border border-slate-700/70
                           bg-surface shadow-2xl"
              >
                <img
                  src="/MS.jpg"
                  alt="Matheesha Shehan"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="absolute -bottom-5 -right-5 glass
                              rounded-xl px-5 py-3">
                <p className="text-sm text-slate-400">
                  Currently studying
                </p>
                <p className="text-white font-semibold text-sm">
                  BSc IT · Data Science
                </p>
              </div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div variants={fadeUp}>
            <p className="text-primary text-sm font-semibold
                          tracking-widest uppercase mb-4">
              Get to know me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold
                           text-white tracking-tight mb-7">
              About <span className="gradient-text">Me</span>
            </h2>

            <p className="text-slate-300 text-base md:text-lg
                          leading-relaxed mb-5">
              I'm <span className="text-white font-semibold">
                Matheesha Shehan
              </span>, an undergraduate at SLIIT pursuing a
              BSc (Hons) in Information Technology specializing
              in Data Science.
            </p>

            <p className="text-slate-400 text-base leading-relaxed mb-5">
              I'm interested in exploring data, discovering meaningful
              patterns, and developing intelligent solutions to
              real-world problems. My interests span{" "}
              <span className="text-slate-200">
                Data Science, Artificial Intelligence, Machine Learning,
                Data Analytics, and Data Engineering.
              </span>
            </p>

            <p className="text-slate-400 text-base leading-relaxed">
              I also enjoy building software applications that bring
              data-driven ideas into practice, combining analytical
              thinking with practical development skills.
            </p>

            {/* Focus Areas */}
            <div className="mt-10">
              <h3 className="text-white text-sm font-semibold
                             uppercase tracking-wider mb-5">
                Areas of Interest
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {focusAreas.map((area, index) => {
                  const Icon = area.icon;

                  return (
                    <motion.div
                      key={area.title}
                      variants={fadeUp}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="flex gap-3 p-4 rounded-xl
                                 bg-surface/70 border border-slate-800
                                 hover:border-primary/40
                                 transition-colors duration-300"
                    >
                      <div className="shrink-0 w-10 h-10 rounded-lg
                                      bg-primary/10 flex items-center
                                      justify-center">
                        <Icon size={20} className="text-primary" />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {area.title}
                        </h4>
                        <p className="text-xs text-slate-400
                                      leading-relaxed mt-1">
                          {area.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
