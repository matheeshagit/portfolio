
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Introduction */}
          <div className="max-w-2xl">

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary font-medium tracking-wide mb-5"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl xl:text-7xl font-bold
                         tracking-tight text-white leading-tight"
            >
              Matheesha
              <span className="gradient-text"> Shehan.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-300 font-medium mt-6"
            >
              Data Science Undergraduate
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-slate-400 text-base md:text-lg leading-relaxed
                         mt-6 max-w-xl"
            >
              Interested in transforming complex data into meaningful
              insights, developing machine learning solutions, and building
              intelligent, data-driven applications. Currently pursuing
              a BSc in Information Technology specializing in Data Science
              at SLIIT.
            </motion.p>

            {/* Areas of interest */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-7"
            >
              {[
                'Data Science',
                'AI & Machine Learning',
                'Data Analytics',
                'Data Engineering',
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-full text-sm
                             text-slate-300 border border-slate-700
                             bg-surface/70"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3
                           rounded-lg bg-primary text-slate-950
                           font-semibold hover:bg-emerald-400
                           transition-colors duration-300"
              >
                View My Projects
                <ArrowRight size={18} />
              </button>

              <a
                href="/Matheesha_Shehan_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3
                           rounded-lg border border-slate-600
                           text-white font-medium hover:border-primary
                           hover:text-primary transition-colors duration-300"
              >
                Download CV
                <Download size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right: Minimal data visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="hidden md:flex justify-center items-center"
          >
            <div className="relative w-full max-w-md aspect-square">

              {/* Decorative background shapes */}
              <div className="absolute inset-8 rounded-full border border-slate-700/60" />
              <div className="absolute inset-16 rounded-full border border-primary/10" />

              {/* Main visualization panel */}
              <div className="absolute inset-12 glass rounded-2xl
                              p-6 shadow-2xl glow-primary">

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">
                      Data visualization
                    </p>
                    <p className="text-white font-semibold mt-1">
                      Patterns & Insights
                    </p>
                  </div>

                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                {/* Abstract chart */}
                <div className="relative h-44 border-b border-l
                                border-slate-700/70">

                  {[25, 50, 75].map((line) => (
                    <div
                      key={line}
                      className="absolute left-0 right-0 border-t
                                 border-slate-700/40"
                      style={{ top: `${line}%` }}
                    />
                  ))}

                  <svg
                    viewBox="0 0 300 160"
                    className="absolute inset-0 w-full h-full overflow-visible"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 125 C35 110 45 115 75 85 S125 105 155 65 S205 75 230 35 S270 50 300 15 L300 160 L0 160 Z"
                      fill="url(#chartGradient)"
                    />

                    <path
                      d="M0 125 C35 110 45 115 75 85 S125 105 155 65 S205 75 230 35 S270 50 300 15"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {[
                      [75, 85],
                      [155, 65],
                      [230, 35],
                      [300, 15],
                    ].map(([x, y]) => (
                      <circle
                        key={`${x}-${y}`}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#10b981"
                        stroke="#0f172a"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                </div>

                {/* Small data indicators */}
                <div className="grid grid-cols-3 gap-3 mt-7">
                  {[
                    ['01', 'Explore'],
                    ['02', 'Analyze'],
                    ['03', 'Predict'],
                  ].map(([number, label]) => (
                    <div
                      key={number}
                      className="bg-slate-800/60 rounded-lg p-3"
                    >
                      <p className="text-primary text-xs font-semibold">
                        {number}
                      </p>
                      <p className="text-slate-300 text-xs mt-1">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Small decorative accent */}
              <div className="absolute top-8 right-8 w-3 h-3
                              rounded-full bg-primary/80
                              shadow-[0_0_20px_rgba(16,185,129,0.5)]" />

              <div className="absolute bottom-8 left-8 w-2 h-2
                              rounded-full bg-secondary/80" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToProjects}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2
                     text-slate-500 hover:text-primary transition-colors"
          aria-label="Scroll to projects"
        >
          <ArrowDown size={22} />
        </motion.button>
      </div>
    </section>
  );
}
