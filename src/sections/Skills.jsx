import { motion, useReducedMotion } from 'framer-motion'
import { skills } from '../data/skills'

export default function Skills() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="skills" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Technical Skills
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg max-w-2xl mx-auto leading-relaxed"
        >
          Practical exposure through coursework, projects and my Financial Analyst internship.
          Skill levels are represented honestly — no exaggeration.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((category) => (
          <motion.div
            key={category.category}
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.3 }}
            className="card p-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                <span className="text-sm">{category.category.charAt(0)}</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-text dark:text-dark">
                {category.category}
              </h3>
            </div>
            <div className="space-y-4">
              {category.items.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial="hidden"
                  animate="visible"
                  variants={revealVariants}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex justify-between items-center p-3 rounded-lg border border-border bg-secondary transition-colors hover:border-accent hover:bg-accent/5"
                >
                  <span className="text-secondaryText dark:text-dark-secondaryText">{skill.name}</span>
                  {skill.level ? (
                    <span className="text-accent dark:text-accentSecondary font-medium text-xs">
                      {skill.level}
                    </span>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
