
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-background py-24 md:py-28"
    >
      <div className="section-container relative z-10">

        {/* Section Heading */}
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Contact
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Let's Connect
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Have a project in mind, an opportunity to discuss, or simply
            want to connect? I'd be happy to hear from you.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-14">

          {/* Contact Information */}
          <motion.div
            className="flex flex-col justify-between space-y-10"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-semibold text-white">
                Get in Touch
              </h3>

              <p className="mt-4 max-w-md leading-relaxed text-slate-400">
                I'm open to discussing opportunities and collaborating
                on projects involving Data Science, AI, Machine Learning,
                and data-driven solutions.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">

                <a
                  href="mailto:12matheesha@gmail.com"
                  className="group flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-primary transition-colors group-hover:border-primary/40">
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="mt-1 font-medium text-slate-200 transition-colors group-hover:text-primary">
                      12matheesha@gmail.com
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto text-slate-500 transition-colors group-hover:text-primary"
                  />
                </a>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-primary">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="mt-1 font-medium text-slate-200">
                      Sri Lanka
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="mb-4 text-sm font-medium text-slate-400">
                Find me on
              </p>

              <div className="flex gap-3">

                <a
                  href="https://github.com/matheeshagit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-slate-300 transition-all hover:border-primary/40 hover:text-primary"
                >
                  <FaGithub size={19} />
                </a>

                <a
                  href="https://linkedin.com/in/matheesha-shehan-24502623a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-slate-300 transition-all hover:border-primary/40 hover:text-primary"
                >
                  <FaLinkedin size={19} />
                </a>

                <a
                  href="mailto:12matheesha@gmail.com"
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-slate-300 transition-all hover:border-primary/40 hover:text-primary"
                >
                  <FaEnvelope size={18} />
                </a>

              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="space-y-5 rounded-2xl border border-white/10 bg-surface/70 p-6 md:p-8"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, amount: 0.2 }}
            action="https://formsubmit.co/12matheesha@gmail.com"
            method="POST"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Fill out the form and I'll get back to you.
              </p>
            </div>

            <input
              type="hidden"
              name="_next"
              value="https://portfolio-matheesha-shehan.vercel.app"
            />

            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder="example@email.com"
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-slate-950 transition-all duration-300 hover:bg-emerald-400"
            >
              Send Message
              <Send
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </motion.form>
        </div>
      </div>
    </section>
  );
}
