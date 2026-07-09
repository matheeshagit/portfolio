import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/Sales.PNG";
import project4 from "../assets/NWT_Load_Dw.png";
import project5 from "../assets/Evaluation with performance.png";
import project6 from "../assets/ava_bakes.png";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Ava Bakes – AI Powered Bakery Management Platform",
    description:
      "A full-stack bakery management system integrating machine learning to provide intelligent recommendations, analytics, and operational insights.",
    tech: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Random Forest",
      "Scikit-learn"
    ],
    image: project6, // Add Ava Bakes screenshot import
    github: "https://github.com/your-username/ava-bakes",
    details: "/projects/ava-bakes",
    highlight: [
      "Built bakery inventory and recipe management system",
      "Integrated Random Forest machine learning model",
      "Developed analytics dashboard for business insights"
    ],
  },
  {
  title: "Data Warehouse & ETL Pipeline – Northwind Traders",
  description:
    "Designed and implemented a full ETL pipeline and data warehouse using SQL Server, enabling structured analytics from raw operational data.",
  tech: ["SQL Server", "SSIS", "SSDT", "ETL"],
  image: project4, 
  github: "https://github.com/matheeshagit/data-warehouse-northwind-traders",
  highlight: [
  "Implemented Slowly Changing Dimensions (SCD)",
  "Built staging + warehouse layers",
  "Designed star schema for analytics"
  ],
  },
  {
  title: "Statistical Analysis – Team Cohesion Study",
  description:
    "Analyzed survey data to evaluate the relationship between team cohesion and performance using statistical modeling and regression techniques.",
  tech: ["R", "Data Cleansing", "EDA","Inferrential Statistics" , "Predictive Modeling"],
  image: project5,
  github: "https://github.com/matheeshagit/team-performance-vs-team-cohesion",
  },
  {
    title: "Tea Factory Management System",
    description: "Designed and developed a full-stack system to automate tea factory operations, reducing manual order tracking and improving workflow efficiency.",
    tech: ["React", "Spring Boot", "MongoDB"],
    image: project1,
    github: "https://github.com/Keshan-Udayanga/CamiLeaf-WebSystem",
  },
  {
    title: "Sales Performance & Profitability Dashboard",
    description:
      "The project demonstrates data cleaning, feature engineering, advanced DAX calculations, and interactive visualizations.",
    tech: ["Excel", "Power BI", "Power Query"],
    image: project2,
    github: "https://github.com/matheeshagit/Sales-Dashboard-PowerBI",
  },
  {
    title: "Coffee Shop Sales Dashboard",
    description:
      "An interactive Tableau dashboard analyzing coffee shop sales trends, peak hours, product performance, and customer insights..",
    tech: ["Tableau", "Excel", "Data Visualization"],
    image: project3,
    github: "https://github.com/matheeshagit/Coffee-Shop-Sales-Tableau",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-28 bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-4 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <motion.p
          className="text-lg text-center text-slate-300 max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Some of the work I’ve built — combining design, development, and analytical thinking.
        </motion.p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            
            <motion.div
              key={index}
              className="
                bg-white/5 backdrop-blur-md border border-white/10
                rounded-2xl overflow-hidden shadow-lg
                cursor-pointer
              "
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden rounded-t-2xl border-b border-white/10">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  loading="lazy"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                  <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                  <ul className="text-sm text-slate-400 mb-4 list-disc list-inside">
                    {project.highlight?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-sm px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Project Links */}
                <div className="flex gap-3 mt-4">

                  {project.details && (
                    <Link
                      to={project.details}
                      className="
                      flex-1 inline-flex items-center justify-center gap-2
                      text-white bg-emerald-500
                      hover:bg-emerald-600
                      font-semibold px-4 py-2 rounded-full
                      transition-all duration-300
                      "
                    >
                      Read More
                    </Link>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                      flex-1 inline-flex items-center justify-center gap-2
                      text-emerald-400
                      hover:text-emerald-500
                      font-semibold
                      border border-emerald-400/30
                      px-4 py-2 rounded-full
                      transition-all duration-300
                      hover:bg-emerald-500/10
                      "
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
