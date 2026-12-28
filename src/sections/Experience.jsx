import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, GraduationCap, Users, ArrowRight } from 'lucide-react'

export default function Experience() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const experience = {
    organisation: 'Edify Equity',
    role: 'Financial Analyst Intern',
    duration: 'One month',
    domain: 'Stock Market and Financial Research',
    description:
      'Researched selected publicly listed companies and reviewed company information to support financial analysis.',
    tools: ['Excel', 'Python', 'Power BI']
  }

  const leadership = {
    event: 'SYNALTICA 2026 College Ideathon',
    role: 'Student Event Coordinator / Team Lead',
    description:
      'Supported the organisation and coordination of a college ideathon involving 20 teams and 60 participants.',
    highlights: [
      { label: 'Teams', value: '20' },
      { label: 'Total participants', value: '60' }
    ]
  }

  return (
    <section id="experience" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Experience &amp; Leadership
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Experience Timeline */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="md:col-span-7 relative"
        >
          <div className="flex items-center gap-2 mb-8">
            <Briefcase className="w-5 h-5 text-accent" />
            <h3 className="font-heading font-bold text-lg text-text dark:text-dark">Experience</h3>
          </div>
          <div className="relative pl-8">
            <div className="absolute left-0 top-2 w-0.5 h-full bg-border dark:border-dark-border" />
            <div className="relative mb-10 last:mb-0">
              <div className="absolute left-[-8px] top-3 w-4 h-4 rounded-full bg-accent border-2 border-secondary" />
              <div className="flex justify-between mb-2">
                <span className="pl-6 font-medium text-text dark:text-dark">{experience.role}</span>
                <span className="text-xs text-secondaryText dark:text-dark-secondaryText">{experience.duration}</span>
              </div>
              <h4 className="font-bold text-accent mb-1 pl-6">
                {experience.organisation}
              </h4>
              <p className="pl-6 text-xs text-secondaryText dark:text-dark-secondaryText mb-3">
                {experience.domain}
              </p>
              <p className="pl-6 text-secondaryText dark:text-dark-secondaryText text-sm leading-relaxed mb-4">
                {experience.description}
              </p>
              <div className="pl-6 flex flex-wrap gap-2">
                {experience.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded bg-accent/5 text-accent text-xs font-medium border border-accent/20"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leadership */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.3 }}
          className="md:col-span-5 space-y-6"
        >
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-accentSecondary" />
              <h3 className="font-heading font-bold text-lg text-text dark:text-dark">Leadership</h3>
            </div>
            <h4 className="font-bold text-text dark:text-dark mb-2">{leadership.event}</h4>
            <p className="text-secondaryText dark:text-dark-secondaryText text-sm mb-3 font-medium">
              {leadership.role}
            </p>
            <p className="text-secondaryText dark:text-dark-secondaryText text-sm leading-relaxed mb-6">
              {leadership.description}
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-border dark:border-dark-border pt-6">
              {leadership.highlights.map((h) => (
                <div key={h.label} className="text-center">
                  <div className="text-2xl font-bold font-heading text-accent">{h.value}</div>
                  <div className="text-xs text-secondaryText dark:text-dark-secondaryText uppercase tracking-wider">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
