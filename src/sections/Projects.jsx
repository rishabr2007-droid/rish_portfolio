import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, FileText } from 'lucide-react'
import { projects } from '../data/projects'

export default function Projects() {
  const isReducedMotion = useReducedMotion()
  const project = projects[0]

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="projects" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg max-w-2xl mx-auto leading-relaxed"
        >
          A selection of technical projects involving data analytics, machine learning and
          automation.
        </motion.p>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={revealVariants}
        transition={{ delay: 0.3 }}
        className="lg:grid lg:grid-cols-12 gap-12 items-start"
      >
        {/* Project content */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold border border-accent/20">
              {project.category}
            </span>
            <span className="text-secondaryText dark:text-dark-secondaryText text-xs uppercase tracking-wider">
              Featured
            </span>
          </div>

          <motion.h3
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.4 }}
            className="font-heading text-3xl md:text-4xl font-bold text-text dark:text-dark mb-6 tracking-tight"
          >
            {project.title}
          </motion.h3>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.5 }}
            className="text-secondaryText dark:text-dark-secondaryText text-lg leading-relaxed mb-8"
          >
            {project.description}
          </motion.div>

          <div className="space-y-6">
            <div>
              <h4 className="font-heading font-bold text-lg text-text dark:text-dark mb-3">
                My Contribution
              </h4>
              <p className="text-secondaryText dark:text-dark-secondaryText text-lg leading-relaxed">
                {project.contribution}
              </p>
            </div>

            <div>
              <h4 className="font-heading font-bold text-lg text-text dark:text-dark mb-3">
                Tools &amp; Technologies
              </h4>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg bg-secondary dark:bg-dark-secondary text-accent text-xs font-medium border border-accent/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex flex-wrap gap-4 mb-4">
                <div>
                  <span className="text-secondaryText text-xs uppercase tracking-wider block mb-1">
                    Status
                  </span>
                  <span className="font-medium text-text dark:text-dark">{project.status}</span>
                </div>
                <div>
                  <span className="text-secondaryText text-xs uppercase tracking-wider block mb-1">
                    Internship
                  </span>
                  <span className="font-medium text-text dark:text-dark">{project.internship}</span>
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href={project.report}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 btn-primary px-8"
                >
                  <FileText className="w-4 h-4" /> View Research Report
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Project visual */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.4 }}
            className="relative h-[400px] md:h-[500px] rounded-2xl bg-secondary dark:bg-dark-secondary border border-border dark:border-dark-border overflow-hidden shadow-card"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 dark:bg-white/10 backdrop-blur p-4 rounded-xl border border-border dark:border-dark-border shadow-card">
                <h4 className="font-heading font-bold text-lg text-text dark:text-dark mb-2">
                  Project Overview
                </h4>
                <p className="text-secondaryText dark:text-dark-secondaryText text-sm leading-relaxed">
                  Interactive Power BI dashboard comparing historical stock
                  performance of four Indian companies with KPI cards, charts and
                  filtering by company and date.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="mt-16 text-center">
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.6 }}
          className="text-secondaryText dark:text-dark-secondaryText text-sm"
        >
          More projects will be added as they are completed and approved.
        </motion.p>
      </div>
    </section>
  )
}
