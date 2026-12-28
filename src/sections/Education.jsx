import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Calendar, Percent } from 'lucide-react'

export default function Education() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const education = [
    {
      level: 'Current Degree',
      degree: 'B.Sc. Computer Science with Data Analytics',
      institution: 'Sri Ramakrishna College of Arts and Science',
      duration: '2025–2028 (Expected)',
      metricLabel: 'CGPA',
      metricValue: '8.0',
      icon: GraduationCap
    },
    {
      level: 'Higher Secondary',
      degree: 'Government Higher Secondary School',
      institution: 'Tamil Nadu State Board',
      duration: '2025',
      metricLabel: 'Percentage',
      metricValue: '89.17%',
      icon: Calendar
    },
    {
      level: 'SSLC',
      degree: 'Government Higher Secondary School',
      institution: 'Tamil Nadu State Board',
      duration: '2023',
      metricLabel: 'Percentage',
      metricValue: '86%',
      icon: Percent
    }
  ]

  return (
    <section id="education" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Education
        </motion.h2>
      </div>

      <div className="flex flex-col gap-5">
        {education.map((edu, index) => (
          <motion.div
            key={edu.level}
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ x: -10 }}
            className="card p-8 flex flex-col md:flex-row items-start gap-8 group"
          >
            <div
              className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0"
            >
              <edu.icon className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-secondaryText dark:text-dark-secondaryText">
                  {edu.level}
                </span>
                <span className="text-xs font-medium text-accentSecondary dark:text-accentSecondary ml-auto">
                  {edu.duration}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-text dark:text-dark mb-1">
                {edu.degree}
              </h3>
              <p className="text-secondaryText dark:text-dark-secondaryText text-sm mb-4">
                {edu.institution}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-border dark:border-dark-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-border dark:border-dark-border flex items-center justify-center text-accent font-bold text-xs">
                    {edu.metricLabel.charAt(0)}
                  </div>
                  <span className="font-semibold text-text dark:text-dark">{edu.metricLabel}:</span>
                </div>
                <span className="font-heading font-bold text-lg text-accent dark:text-accentSecondary">
                  {edu.metricValue}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
