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


const techs = [
  { name: "Python", logo: SiPython },
  { name: "Pandas", logo: SiPandas },
  { name: "NumPy", logo: SiNumpy },
  { name: "Scikit-learn", logo: SiScikitlearn },
  { name: "R", logo: SiR },

  { name: "React", logo: SiReact },
  { name: "JavaScript", logo: SiJavascript },
  { name: "FastAPI", logo: SiFastapi },

  { name: "PostgreSQL", logo: SiPostgresql },

  { name: "Git", logo: SiGit },
  { name: "GitHub", logo: SiGithub },
];


export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="py-28 bg-slate-800 overflow-hidden"
    >

      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">

        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Technologies I Work With
        </h2>

        <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
          The technologies, frameworks, and tools I use to build
          data-driven applications, machine learning solutions,
          and modern web platforms.
        </p>

      </div>


      <div className="relative overflow-hidden">

        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex w-max"
        >

          {[...techs, ...techs].map((tech, index) => {

            const Icon = tech.logo;

            return (
              <div
                key={index}
                className="
                  mx-6
                  flex flex-col
                  items-center
                  justify-center
                  bg-white/5
                  border border-white/10
                  rounded-2xl
                  w-36
                  h-36
                  hover:bg-white/10
                  transition
                "
              >

                <Icon
                  className="
                    text-5xl
                    text-slate-400
                    hover:text-emerald-400
                    transition-colors
                    duration-300
                  "
                />


                <p
                  className="
                    mt-4
                    text-slate-200
                    text-sm
                    font-medium
                    text-center
                  "
                >
                  {tech.name}
                </p>

              </div>
            );

          })}

        </motion.div>

      </div>

    </section>
  );
}