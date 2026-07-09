import { motion } from "framer-motion";

export default function About() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      className="
        w-full py-28
        bg-linear-to-b from-slate-900 to-slate-800
        text-slate-100
      "
    >
      <motion.div
        className="
          max-w-6xl mx-auto px-6
          flex flex-col md:flex-row
          items-center gap-16
        "
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >

        {/* Profile Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          variants={fadeUp}
        >
          <motion.div
            className="
              w-74 h-84
              rounded-3xl
              overflow-hidden
              shadow-xl
              border border-white/10
            "
            whileHover={{ scale: 1.05 }}
            transition={{
              type: "spring",
              stiffness: 120,
            }}
          >
            <motion.img
              src="/MS.jpg"
              alt="Matheesha Shehan"
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1 }}
            />
          </motion.div>
        </motion.div>


        {/* About Content */}
        <motion.div
          className="w-full md:w-1/2"
          variants={fadeUp}
        >

          <h2
            className="
              text-4xl md:text-5xl
              font-extrabold
              mb-6
              text-white
            "
          >
            About Me
          </h2>


          <p
            className="
              text-lg
              leading-relaxed
              mb-6
              text-slate-300
            "
          >
            I'm{" "}
            <span className="text-emerald-400 font-semibold">
              Matheesha Shehan
            </span>
            , an undergraduate pursuing a{" "}
            <span className="text-emerald-400 font-semibold">
              BSc (Hons) in Information Technology specializing in Data Science
            </span>
            .
            I am passionate about transforming raw data into meaningful insights
            and building intelligent solutions that solve real-world problems.
          </p>


          <p
            className="
              text-lg
              leading-relaxed
              mb-6
              text-slate-300
            "
          >
            My interests focus on{" "}
            <span className="text-emerald-400 font-semibold">
              Machine Learning, Data Analytics, Data Engineering,
              Business Intelligence, and Statistical Modeling
            </span>
            .
            I enjoy working throughout the complete data lifecycle —
            from data collection and preprocessing to exploratory analysis,
            predictive modeling, and communicating insights through
            interactive visualizations.
          </p>


          <p
            className="
              text-lg
              leading-relaxed
              text-slate-300
            "
          >
            Beyond data science, I also develop{" "}
            <span className="text-emerald-400 font-semibold">
              full-stack applications
            </span>
            that integrate analytics and machine learning models into
            practical solutions. This allows me to bridge the gap between
            data-driven insights and real-world software applications.
          </p>


          {/* Focus Areas */}
          <div className="mt-10 grid grid-cols-2 gap-4">

            {[
              "Machine Learning",
              "Data Analytics",
              "Data Engineering",
              "Business Intelligence",
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="
                  px-4 py-3
                  rounded-xl
                  bg-white/5
                  border border-white/10
                  text-slate-200
                  text-sm
                  font-medium
                  hover:-translate-y-1
                  transition
                "
              >
                {item}
              </motion.div>
            ))}

          </div>


        </motion.div>

      </motion.div>
    </section>
  );
}