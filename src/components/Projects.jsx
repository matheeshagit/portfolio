
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ExternalLink,
  ArrowUpRight,
  BrainCircuit,
  Activity,
  Trees,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/Sales.PNG";
import project4 from "../assets/NWT_Load_Dw.png";
import project5 from "../assets/Evaluation with performance.png";
import project6 from "../assets/ava_bakes.png";

// Featured projects
const featuredProjects = [
  {
    title: "Diabetes Readmission Risk Prediction",
    category: "Machine Learning",
    description:
      "Developed a machine learning pipeline to predict 30-day hospital readmission risk among diabetic patients, comparing multiple classification models.",
    tech: ["Python", "LightGBM", "XGBoost", "Scikit-learn", "FastAPI"],
    highlights: [
      "Evaluated models using ROC-AUC, PR-AUC, precision and recall.",
      "Achieved approximately 0.67 ROC-AUC with LightGBM.",
      "Developed a FastAPI inference backend.",
    ],
    github: "https://github.com/matheeshagit/FDM-Mini-Project",
    visual: "diabetes",
    featured: true,
  },
  {
    title: "MediSafe-AI",
    subtitle: "Multi-Agent Pharmaceutical Information System",
    category: "AI & Machine Learning",
    description:
      "Contributed to a multi-agent AI system for pharmaceutical information retrieval and drug safety analysis, integrating document retrieval with AI-powered workflows.",
    tech: ["Python", "FastAPI", "React", "Supabase", "LLMs"],
    highlights: [
      "Integrated specialized drug information and safety agents.",
      "Implemented document indexing and retrieval.",
      "Connected AI workflows with backend APIs.",
    ],
    github: "https://github.com/Keshan-Udayanga/MediSafe-AI",
    visual: "medisafe",
    featured: true,
  },
  {
    title: "Forest Covertype Classification",
    category: "Deep Learning",
    description:
      "Built a deep learning classification model using the UCI Covertype dataset to predict forest cover types from cartographic and environmental features.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy", "Scikit-learn"],
    highlights: [
      "Worked with 54 input features and 7 target classes.",
      "Experimented with deeper neural network architectures.",
      "Applied dropout, batch normalization and early stopping.",
    ],
    github: "https://github.com/matheeshagit/Covertype_Deep_Learning_Solution",
    visual: "forest",
    featured: true,
  },
];

// Remaining projects
const otherProjects = [
  {
    title: "Ava Bakes",
    subtitle: "AI-Powered Bakery Management Platform",
    category: "Full Stack",
    description:
      "A full-stack bakery management platform integrating machine learning, inventory management, analytics and intelligent business recommendations.",
    tech: ["React", "FastAPI", "PostgreSQL", "Python", "Random Forest"],
    image: project6,
    github: "https://github.com/matheeshagit/cake-app",
    details: "/projects/ava-bakes",
  },
  {
    title: "Data Warehouse & ETL Pipeline",
    subtitle: "Northwind Traders",
    category: "Data Engineering",
    description:
      "Designed and implemented an ETL pipeline and data warehouse using SQL Server to transform operational data into an analytical structure.",
    tech: ["SQL Server", "SSIS", "SSDT", "ETL"],
    image: project4,
    github: "https://github.com/matheeshagit/data-warehouse-northwind-traders",
  },
  {
    title: "Team Cohesion Study",
    subtitle: "Statistical Analysis",
    category: "Statistics",
    description:
      "Analyzed survey data to investigate the relationship between team cohesion and performance using statistical analysis and predictive modeling.",
    tech: ["R", "EDA", "Inferential Statistics", "Regression"],
    image: project5,
    github: "https://github.com/matheeshagit/team-performance-vs-team-cohesion",
  },
  {
    title: "Tea Factory Management System",
    category: "Full Stack",
    description:
      "Developed a full-stack management system to support tea factory operations, streamline order tracking and improve workflow efficiency.",
    tech: ["React", "Spring Boot", "MongoDB"],
    image: project1,
    github: "https://github.com/Keshan-Udayanga/CamiLeaf-WebSystem",
  },
  {
    title: "Sales Performance Dashboard",
    subtitle: "Profitability & Business Intelligence",
    category: "Data Analytics",
    description:
      "Created an interactive Power BI dashboard demonstrating data cleaning, feature engineering, DAX calculations and business performance analysis.",
    tech: ["Excel", "Power BI", "Power Query", "DAX"],
    image: project2,
    github: "https://github.com/matheeshagit/Sales-Dashboard-PowerBI",
  },
  {
    title: "Coffee Shop Sales Dashboard",
    category: "Data Analytics",
    description:
      "Developed an interactive Tableau dashboard exploring sales trends, peak business hours, product performance and customer insights.",
    tech: ["Tableau", "Excel", "Data Visualization"],
    image: project3,
    github: "https://github.com/matheeshagit/Coffee-Shop-Sales-Tableau",
  },
];

const filters = [
  "All",
  "Full Stack",
  "Data Engineering",
  "Data Analytics",
  "Statistics",
];

const visualStyles = {
  diabetes: {
    icon: Activity,
    label: "PREDICTIVE ANALYTICS",
    gradient: "from-emerald-950 via-slate-900 to-slate-950",
  },
  medisafe: {
    icon: BrainCircuit,
    label: "AI & INFORMATION RETRIEVAL",
    gradient: "from-cyan-950 via-slate-900 to-slate-950",
  },
  forest: {
    icon: Trees,
    label: "DEEP LEARNING",
    gradient: "from-green-950 via-slate-900 to-slate-950",
  },
};

function ProjectVisual({ type }) {
  const style = visualStyles[type];
  const Icon = style.icon;

  return (
    <div
      className={`relative h-52 flex items-center justify-center
                  overflow-hidden bg-gradient-to-br ${style.gradient}`}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="absolute w-44 h-44 rounded-full border
                      border-white/10" />
      <div className="absolute w-32 h-32 rounded-full border
                      border-white/10" />

      <div className="relative w-20 h-20 rounded-2xl
                      bg-white/5 border border-white/15
                      flex items-center justify-center
                      backdrop-blur-sm">
        <Icon size={38} className="text-primary" strokeWidth={1.3} />
      </div>

      <span className="absolute bottom-5 left-6 text-xs
                       tracking-[0.2em] text-slate-400">
        {style.label}
      </span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group overflow-hidden rounded-2xl
                 bg-surface/80 border border-slate-800
                 hover:border-primary/30
                 transition-colors duration-300"
    >
      <div className="h-48 overflow-hidden bg-slate-900">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover
                     transition-transform duration-500
                     group-hover:scale-[1.04]"
        />
      </div>

      <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs text-primary font-medium
                           tracking-wide">
            {project.category}
          </span>

          <ArrowUpRight
            size={17}
            className="text-slate-500 group-hover:text-primary
                       transition-colors"
          />
        </div>

        <h3 className="text-xl font-semibold text-white">
          {project.title}
        </h3>

        {project.subtitle && (
          <p className="text-sm text-slate-400 mt-1">
            {project.subtitle}
          </p>
        )}

        <p className="text-sm text-slate-400 leading-relaxed mt-4 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 text-xs rounded-md
                         bg-slate-800 text-slate-300
                         border border-slate-700/70"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-6 pt-5 border-t border-slate-800">
          {project.details && (
            <Link
              to={project.details}
              className="inline-flex items-center gap-2 text-sm
                         font-medium text-primary hover:text-emerald-300"
            >
              View Details
              <ArrowUpRight size={15} />
            </Link>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm
                         font-medium text-slate-400
                         hover:text-white transition-colors"
            >
              <FaGithub size={16} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function FeaturedCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="overflow-hidden rounded-2xl
                 bg-surface/80 border border-slate-800
                 hover:border-primary/30
                 transition-colors duration-300"
    >
      <ProjectVisual type={project.visual} />

      <div className="p-6">
        <span className="text-xs text-primary font-medium tracking-wide">
          {project.category}
        </span>

        <h3 className="text-xl font-semibold text-white mt-3">
          {project.title}
        </h3>

        {project.subtitle && (
          <p className="text-sm text-slate-400 mt-1">
            {project.subtitle}
          </p>
        )}

        <p className="text-sm text-slate-400 leading-relaxed mt-4">
          {project.description}
        </p>

        <ul className="mt-5 space-y-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm text-slate-300"
            >
              <span className="text-primary">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 text-xs rounded-md
                         bg-slate-800 text-slate-300
                         border border-slate-700/70"
            >
              {item}
            </span>
          ))}
        </div>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6
                       text-sm font-medium text-slate-300
                       hover:text-primary transition-colors"
          >
            <FaGithub size={16} />
            View on GitHub
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? otherProjects
      : otherProjects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="relative py-28 bg-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-20
                      pointer-events-none" />

      <div className="section-container relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-primary text-sm font-semibold
                        tracking-widest uppercase mb-4">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold
                         tracking-tight text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="mt-5 text-slate-400 text-base md:text-lg leading-relaxed">
            A selection of projects exploring machine learning,
            artificial intelligence and data-driven problem solving.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <FeaturedCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Other Projects */}
        <div className="mt-28">
          <div className="flex flex-col md:flex-row
                          md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-primary text-sm font-semibold
                            tracking-widest uppercase mb-3">
                More Work
              </p>

              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Other Projects
              </h3>

              <p className="text-slate-400 mt-3 max-w-xl">
                More examples of my work across analytics,
                engineering, statistics and application development.
              </p>
            </div>

            <span className="text-sm text-slate-500">
              {filteredProjects.length} projects
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-9">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium
                            border transition-colors duration-200
                  ${
                    activeFilter === filter
                      ? "bg-primary text-slate-950 border-primary"
                      : "bg-surface border-slate-700 text-slate-400 hover:text-white hover:border-slate-500"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Filtered Project Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
