import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const monogramVariants = {
    hidden: { opacity: 0, scale: isReducedMotion ? 1 : 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
  }

  return (
    <section
      id="home"
      className="relative container-section pt-24 xl:pt-32 flex flex-col md:flex-row items-center gap-12 min-h-[85vh]"
    >
      {/* Left Column: Text Content */}
      <div className="flex-1 md:flex-1 order-1 md:order-1">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary text-accent text-xs font-semibold mb-6 shadow-soft dark:border-dark-border dark:bg-dark-secondary"
        >
          HELLO, I'M
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="font-heading text-5xl md:text-6xl font-bold text-text dark:text-accent leading-tight mb-6 text-balance"
        >
          RISHAB P
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl font-heading font-semibold text-accent mb-6"
        >
          Data Analytics | Financial Research | Machine Learning
        </motion.div>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.4 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
        >
          I'm a B.Sc. Computer Science with Data Analytics student at Sri Ramakrishna
          College of Arts and Science, interested in financial analysis, data-driven
          research and machine learning. I enjoy transforming raw data into meaningful
          insights using Python, Excel and Power BI.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          <a href="#projects" className="btn-primary">
            Explore My Work <ArrowRight className="w-4 h-4 ml-2" />
          </a>
          <a href="/resume/Rishab-P-Resume.pdf" className="btn-outline" download>
            Download Resume
          </a>
          <a href="#contact" className="btn-ghost">
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-3 text-secondaryText dark:text-dark-secondaryText text-sm"
        >
          <span>Coimbatore, Tamil Nadu, India</span>
        </motion.div>
      </div>

      {/* Right Column: Logo Image */}
      <div className="flex-1 md:flex-1 order-2 md:order-2 relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={monogramVariants}
          transition={{ delay: 0.4 }}
          className="relative w-full h-full max-w-md md:max-w-lg flex items-center justify-center"
        >
          <img
            src="/logo.jpg"
            alt="Rishab P. logo"
            className="w-full h-auto max-w-full rounded-2xl shadow-card"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  )
}
