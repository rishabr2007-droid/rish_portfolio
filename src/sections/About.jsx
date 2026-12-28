import { motion, useReducedMotion } from 'framer-motion'
import {
  MapPin,
  GraduationCap,
  Calendar,
  Percent,
  Briefcase,
  Sparkles,
} from 'lucide-react'

export default function About() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const infoCards = [
    {
      icon: MapPin,
      label: 'Location',
      value: 'Coimbatore, India'
    },
    {
      icon: GraduationCap,
      label: 'Degree',
      value: 'B.Sc. Computer Science with Data Analytics'
    },
    {
      icon: Calendar,
      label: 'Graduation',
      value: '2025'
    },
    {
      icon: Percent,
      label: 'CGPA',
      value: '8.0'
    },
    {
      icon: Briefcase,
      label: 'Internship',
      value: 'Edify Equity'
    },
    {
      icon: Sparkles,
      label: 'Interests',
      value: 'Data Analytics and Finance'
    }
  ]

  return (
    <section id="about" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          About Me
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg max-w-2xl mx-auto leading-relaxed"
        >
          I'm Rishab P., a B.Sc. Computer Science with Data Analytics student at Sri Ramakrishna
          College of Arts and Science.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.3 }}
          className="md:col-span-7 space-y-8"
        >
          <div className="card p-8">
            <p className="text-secondaryText dark:text-dark-secondaryText leading-relaxed">
              I'm interested in financial analysis, data-driven research, artificial intelligence
              and machine learning.
            </p>
          </div>
          <div className="card p-8">
            <p className="text-secondaryText dark:text-dark-secondaryText leading-relaxed">
              I have practical exposure to Python, Excel and Power BI through projects and my
              Financial Analyst internship at Edify Equity.
            </p>
          </div>
          <div className="card p-8">
            <p className="text-secondaryText dark:text-dark-secondaryText leading-relaxed">
              I also enjoy exploring new technologies and developing practical solutions using data
              and automation.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.4 }}
          className="md:col-span-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infoCards.map((card) => (
              <div
                key={card.label}
                className="card p-6 text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-3 text-accent">
                  <card.icon className="w-5 h-5" />
                </div>
                <div className="text-xs text-secondaryText dark:text-dark-secondaryText uppercase tracking-wider font-medium mb-1">
                  {card.label}
                </div>
                <div className="text-lg font-semibold text-text dark:text-dark">{card.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
