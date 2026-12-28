import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, MapPin, ArrowRight, ExternalLink } from 'lucide-react'
import { LinkedInIcon, GithubIcon } from '../components/Icons'

const WhatsAppIcon = ({ size = 20, color = 'currentColor', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 12c0-4.7-3.8-8.5-8.5-8.5-4.7 0-8.5 3.8-8.5 8.5 0 3.3 1.7 6.2 4.3 7.8l-1.1 4c-.2.6 0 1.1.5 1.3h4c.6 0 1.1-.2 1.3-.5l4-1c1.5-2.7 2-6.1 1.3-9" />
    <circle cx="12" cy="13" r="2" />
  </svg>
)

export default function Contact() {
  const isReducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    try {
      navigator.clipboard.writeText('rishabr2007@gmail.com')
    } catch {}
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rishabr2007@gmail.com',
      href: 'mailto:rishabr2007@gmail.com',
      clickable: true
    },
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: '+91 8122242034',
      href: 'https://wa.me/918122242034',
      clickable: true
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Coimbatore, Tamil Nadu, India',
      href: null,
      clickable: false
    }
  ]

  const directLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rishabr2007@gmail.com',
      href: 'mailto:rishabr2007@gmail.com'
    },
    {
      icon: LinkedInIcon,
      label: 'LinkedIn',
      value: 'Rishab P.',
      href: 'https://www.linkedin.com/in/rishab-p-858644370'
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'rishabr2007-droid',
      href: 'https://github.com/rishabr2007-droid'
    }
  ]

  return (
    <section id="contact" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Let's Connect
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg max-w-2xl mx-auto leading-relaxed mb-12"
        >
          I'm interested in internships, collaborations and opportunities involving data
          analytics, financial research and machine learning.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.3 }}
          className="md:col-span-5 space-y-6"
        >
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondaryText dark:text-dark-secondaryText">
                  {item.label}
                </p>
                {item.clickable && item.href ? (
                  <a
                    href={item.href}
                    className="font-medium text-text dark:text-dark hover:text-accent transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-medium text-text dark:text-dark">{item.value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondaryText dark:text-dark-secondaryText mb-4">
              Connect Directly
            </p>
            <div className="space-y-3">
              {directLinks.map((link) => {
                const isMailto = link.href.startsWith('mailto:');
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(!isMailto && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-secondary dark:bg-dark-secondary text-text dark:text-dark hover:bg-accent hover:text-dark hover:border-accent transition-colors"
                  >
                  <link.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{link.label}</span>
                  <span className="ml-auto text-xs text-secondaryText dark:text-dark-secondaryText">
                    {link.label === 'Email' ? '' : 'opens in new tab'}
                  </span>
                  <ArrowRight className="w-3 h-3" />
                </a>
                )
              }
              )
            }
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.4 }}
          className="md:col-span-7"
        >
          <div className="card p-8 md:p-10">
            <div className="flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent mx-auto mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-lg text-text dark:text-dark mb-2">
                Get in Touch via Email
              </h3>
              <p className="text-secondaryText dark:text-dark-secondaryText text-sm max-w-md mx-auto mb-6">
                Reach out directly at
                <br />
                <div className="flex items-center justify-center gap-2">
                  <span className="font-medium text-text dark:text-dark">rishabr2007@gmail.com</span>
                  <button
                    onClick={copyEmail}
                    className="text-xs font-medium text-accent hover:text-accentSecondary transition-colors px-2 py-1 rounded bg-accent/5"
                    title="Copy email address"
                  >
                    Copy
                  </button>
                  {copied && (
                    <span className="text-xs text-accent font-medium animate-pulse">
                      Email copied!
                    </span>
                  )}
                </div>
              </p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rishabr2007@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2 w-auto"
              >
                Send Email <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
