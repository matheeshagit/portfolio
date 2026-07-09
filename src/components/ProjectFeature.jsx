import { motion } from "framer-motion";

export default function ProjectFeature({
  title,
  description,
  image,
  reverse = false,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`
        grid lg:grid-cols-2 gap-12 items-center py-16
        ${reverse ? "lg:[&>*:first-child]:order-2" : ""}
      `}
    >
      {/* Image */}
      <div>
        <img
          src={image}
          alt={title}
          className="
            rounded-2xl
            border border-white/10
            shadow-2xl
            hover:scale-[1.02]
            transition
          "
        />
      </div>

      {/* Text */}
      <div>
        <h2 className="text-3xl font-bold mb-5 text-white">
          {title}
        </h2>

        <p className="text-slate-300 leading-8 text-lg">
          {description}
        </p>
      </div>
    </motion.section>
  );
}