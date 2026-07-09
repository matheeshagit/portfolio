import { motion } from "framer-motion";
import { FaGithub, FaBrain, FaDatabase, FaCode } from "react-icons/fa";

import avaHome from "../assets/AvaBakes.png";
// Add more screenshots later
// import dashboard from "../assets/ava-dashboard.png";
// import inventory from "../assets/ava-inventory.png";

export default function AvaBakes() {
  return (
    <section className="min-h-screen bg-slate-900 text-slate-100 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Ava Bakes 🍰
          </h1>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            AI Powered Bakery Management & Recommendation Platform combining
            full-stack development, data analytics, and machine learning.
          </p>
        </motion.div>


        {/* Main Screenshot */}
        <motion.img
          src={avaHome}
          alt="Ava Bakes Application"
          className="rounded-2xl shadow-xl w-full border border-white/10 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />


        {/* Overview */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">

          <InfoCard
            icon={<FaCode />}
            title="Full Stack Development"
            text="Built using React, FastAPI, REST APIs, and PostgreSQL."
          />

          <InfoCard
            icon={<FaBrain />}
            title="Machine Learning"
            text="Integrated Random Forest model for intelligent predictions and recommendations."
          />

          <InfoCard
            icon={<FaDatabase />}
            title="Data Management"
            text="Designed relational database structures for bakery operations."
          />

        </div>


        {/* Project Description */}
        <div className="space-y-12">

          <Section title="Project Overview">
            <p>
              Ava Bakes is a bakery management platform designed to digitize
              bakery operations and support data-driven decision making.
              The system helps manage ingredients, recipes, products, orders,
              and analytics while integrating machine learning capabilities.
            </p>
          </Section>


          <Section title="Key Features">
            <ul className="list-disc list-inside space-y-2">
              <li>Ingredient inventory management</li>
              <li>Recipe and product management</li>
              <li>Order management system</li>
              <li>Analytics dashboard</li>
              <li>AI-powered recommendation system</li>
            </ul>
          </Section>


          <Section title="Machine Learning Implementation">
            <p>
              The AI component uses a Random Forest machine learning model.
              The workflow includes data preprocessing, feature engineering,
              model training, evaluation, and backend integration.
            </p>

            <div className="mt-5 bg-white/5 p-5 rounded-xl border border-white/10">
              <h3 className="font-bold text-lg mb-3">
                ML Workflow
              </h3>

              <ol className="list-decimal list-inside space-y-2 text-slate-300">
                <li>Data collection</li>
                <li>Data preprocessing</li>
                <li>Feature engineering</li>
                <li>Random Forest model training</li>
                <li>Model evaluation</li>
                <li>API integration</li>
              </ol>
            </div>
          </Section>


          <Section title="Technology Stack">

            <div className="flex flex-wrap gap-3">

              {[
                "React",
                "Vite",
                "Tailwind CSS",
                "FastAPI",
                "Python",
                "PostgreSQL",
                "Scikit-learn",
                "Random Forest",
              ].map((tech) => (
                <span
                  key={tech}
                  className="
                    px-4 py-2 rounded-full
                    bg-emerald-500/10
                    text-emerald-400
                    border border-emerald-500/20
                  "
                >
                  {tech}
                </span>
              ))}

            </div>

          </Section>


          <Section title="Future Improvements">

            <ul className="list-disc list-inside space-y-2">
              <li>Customer registration and authentication</li>
              <li>Complete online ordering workflow</li>
              <li>Shopping cart and payment integration</li>
              <li>Advanced demand forecasting</li>
              <li>Automated inventory restocking suggestions</li>
            </ul>

          </Section>


        </div>


        {/* Github */}
        <div className="mt-16 text-center">

          <a
            href="https://github.com/your-username/ava-bakes"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              px-6 py-3 rounded-full
              bg-emerald-500
              hover:bg-emerald-600
              text-white font-semibold
              transition
            "
          >
            <FaGithub />
            View Source Code
          </a>

        </div>

      </div>
    </section>
  );
}



function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-4">
        {title}
      </h2>

      <div className="text-slate-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}



function InfoCard({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="
        bg-white/5
        border border-white/10
        rounded-2xl
        p-6
      "
    >

      <div className="text-emerald-400 text-3xl mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-2">
        {title}
      </h3>

      <p className="text-slate-400">
        {text}
      </p>

    </motion.div>
  );
}