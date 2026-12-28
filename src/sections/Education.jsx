import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Code, Monitor, BarChart3 } from 'lucide-react'

const timelineIcons = {
  code: Code,
  monitor: Monitor,
  chart: BarChart3,
  grad: GraduationCap
}

export default function Education() {
  const isReducedMotion = useReducedMotion()

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  const timeline = [
    {
      year: '2025 – 2026',
      label: 'Year 1',
      status: 'completed',
      title: 'Foundations of Computing & Data',
      icon: 'code'
    },
    {
      year: '2026 – 2027',
      label: 'Year 2',
      status: 'completed',
      title: 'Core Computer Science & Statistics',
      icon: 'monitor'
    },
    {
      year: '2027 – 2028',
      label: 'Year 3',
      status: 'upcoming',
      title: 'Advanced Analytics & Capstone',
      icon: 'chart'
    },
    {
      year: 'Expected 2028',
      label: 'Degree',
      status: 'completed-degree',
      title: "B.Sc. Computer Science with Data Analytics",
      icon: 'grad'
    }
  ]

  const lastCompletedIndex = timeline.findLastIndex(
    (item) => item.status === 'completed'
  )

  return (
    <section id="education" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-6 tracking-tight"
        >
          Education
        </motion.h2>
      </div>

      <div className="relative max-w-3xl mx-auto">
        {timeline.map((item, index) => {
          const isLast = index === timeline.length - 1
          const isCompleted = item.status === 'completed'
          const isDegree = item.status === 'completed-degree'
          const isHighlight = isCompleted || isDegree
          const Icon = timelineIcons[item.icon] ?? GraduationCap

          const lineColor = index <= lastCompletedIndex
            ? 'bg-accent dark:bg-accentSecondary'
            : 'bg-border dark:border-dark-border'

          return (
            <motion.div
              key={item.year}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`relative pl-[64px] pb-8 ${isLast ? 'pb-0' : ''} group`}
            >
              {/* Timeline line segment */}
              <div
                className={`absolute left-[30px] top-0 bottom-0 w-1 ${lineColor}`}
                aria-hidden="true"
              />

              {/* Timeline node */}
              <div
                className={`absolute -left-[10px] top-[4px] w-7 h-7 rounded-full flex items-center justify-center border-2 z-10 ${
                  isHighlight
                    ? 'bg-accent border-accent text-white'
                    : 'bg-secondary dark:bg-secondary border-border dark:border-dark-border text-accent dark:text-accentSecondary'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex items-start gap-3">
                {/* Year badge */}
                <div
                  className={`flex-shrink-0 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${
                    isHighlight
                      ? 'bg-accent text-white border-accent'
                      : 'bg-secondary dark:bg-secondary border-border dark:border-dark-border text-secondaryText dark:text-dark-secondaryText'
                  }`}
                >
                  {item.label}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span
                      className={`text-sm font-semibold tracking-wider ${
                        isHighlight ? 'text-accent dark:text-accentSecondary' : 'text-text dark:text-dark'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-secondaryText dark:text-dark-secondaryText">
                      {isHighlight ? 'Completed' : 'Upcoming'}
                    </span>
                  </div>
                  <h3
                    className={`font-heading font-bold text-base text-text dark:text-dark mb-0 ${
                      isHighlight ? 'text-accentSecondary dark:text-accentSecondary' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={revealVariants}
        transition={{ delay: 0.5 }}
        className="mt-8 p-6 rounded-2xl border border-border dark:border-dark-border bg-secondary dark:bg-secondary shadow-card"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-text dark:text-dark mb-1">
              Qualification Summary
            </h3>
            <p className="text-secondaryText dark:text-dark-secondaryText text-sm leading-relaxed">
              <strong>B.Sc. Computer Science with Data Analytics</strong> — Sri Ramakrishna College of Arts and
              Science &bull; Expected <strong>2028</strong> &bull; CGPA <strong>8.0</strong>
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
