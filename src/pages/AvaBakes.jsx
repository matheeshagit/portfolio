import { motion } from "framer-motion";
import { FaGithub, FaBrain, FaDatabase, FaCode } from "react-icons/fa";

import Navbar from "../components/Navbar";

import ProjectFeature from "../components/ProjectFeature";
import avaHome from "../assets/ava_bakes.png";

import analytics from "../assets/ava-bakes/analytics.png";
import ingredients from "../assets/ava-bakes/ingredient_management.png";
import recipes from "../assets/ava-bakes/Recipe_Management.png";
import orders from "../assets/ava-bakes/orders_management.png";
import products from "../assets/ava-bakes/cake_show_card.png";
import forecast from "../assets/ava-bakes/Production_forecast.png";
import sales from "../assets/ava-bakes/Sales_trend.png";
import shopping from "../assets/ava-bakes/shopping_list.png";

export default function AvaBakes() {
  return (
    <>
    
    <Navbar />
    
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
            Ava Bakes 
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
        <div className="space-y-6">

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
              <li>Recipe management with cost calculation</li>
              <li>Order tracking system</li>
              <li>Sales analytics dashboard</li>
              <li>AI-powered production forecasting</li>
              <li>Automated shopping list generation</li>
            </ul>
          </Section>


          <ProjectFeature
                title="Analytics Dashboard"
                image={analytics}
                description="
            The analytics dashboard provides bakery owners with a clear overview of business performance through interactive charts and key performance indicators. It highlights sales trends, inventory levels, and operational insights, helping users make informed decisions using real-time data.
            "
            />

            <ProjectFeature
                reverse
                title="Ingredient Management"
                image={ingredients}
                description="
            Manage bakery ingredients efficiently by tracking stock levels, unit costs, supplier information, and expiration dates. The system automatically updates inventory as recipes are produced, helping reduce waste and prevent stock shortages."
            />

            <ProjectFeature
                title="Recipe Management"
                image={recipes}
                description="
            Create and manage recipes by defining ingredient quantities, production costs, and expected output. Recipes are directly connected to inventory, ensuring accurate stock deductions whenever products are prepared."
            />

            <ProjectFeature
                reverse
                title="Order Management"
                image={orders}
                description="
            Track customer orders from creation to completion. The order management module allows bakery staff to monitor order status, production progress, and delivery readiness through a centralized interface."
            />

            <ProjectFeature
                title="Cake Showcase"
                image={products}
                description="
            The storefront presents bakery products through an attractive, responsive interface that highlights available cakes and desserts. Customers can browse products with detailed descriptions and pricing."
            />

            <ProjectFeature
                reverse
                title="AI Production Forecast"
                image={forecast}
                description="
            A Random Forest machine learning model analyzes historical bakery sales and predicts future product demand. These forecasts assist bakery owners in optimizing production schedules and reducing ingredient waste."
            />

            <ProjectFeature
                title="Sales Trend Analysis"
                image={sales}
                description="
            Interactive visualizations display sales performance across different time periods, helping identify seasonal demand, best-selling products, and revenue growth trends."
            />

            <ProjectFeature
                reverse
                title="AI Shopping List Generator"
                image={shopping}
                description="
            Based on production forecasts and current inventory levels, the system automatically generates a shopping list of required ingredients, helping bakery managers plan purchases more efficiently."
            />

            <Section title="Machine Learning Workflow">

              <ol className="list-decimal list-inside space-y-2">
              <li>Data collection and preparation</li>
              <li>Data cleaning and preprocessing</li>
              <li>Feature engineering</li>
              <li>Training Random Forest model</li>
              <li>Model evaluation</li>
              <li>Backend API integration</li>
              </ol>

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
  </>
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