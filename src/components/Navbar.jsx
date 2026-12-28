import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Menu, X, Home, User, Code, GraduationCap, Folder, Award, Mail } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const glassContainer = 'rounded-2xl border border-[var(--liquid-border)] backdrop-blur-md bg-[var(--liquid-surface)] shadow-[var(--liquid-shadow)]';

const links = [
  { name: 'Home', hash: '#home', icon: Home },
  { name: 'About', hash: '#about', icon: User },
  { name: 'Skills', hash: '#skills', icon: Code },
  { name: 'Education', hash: '#education', icon: GraduationCap },
  { name: 'Projects', hash: '#projects', icon: Folder },
  { name: 'Certificates', hash: '#certificates', icon: Award },
  { name: 'Contact', hash: '#contact', icon: Mail }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const centreRef = useRef(null)
  const mobileCentreRef = useRef(null)

  // Mobile nav state
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  // Scroll handlers
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 100)
  }, [])

  useEffect(() => {
    handleScroll()
    const scrollListener = window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', scrollListener)
  }, [handleScroll])

  const closeMenu = useCallback(() => setIsOpen(false), [])

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center p-4 md:p-6 border-b border-[var(--liquid-border)] bg-[var(--liquid-surface)] shadow-[var(--liquid-shadow)]">
      <div className="flex items-center gap-4 md:hidden">
        <Menu className="w-6 h-6 text-[var(--liquid-text)]" />
      </div>

      <a
        href="#home"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'home' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <Home className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Home</span>
      </a>

      <a
        href="#about"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'about' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <User className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">About</span>
      </a>

      <a
        href="#skills"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'skills' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <Code className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Skills</span>
      </a>

      <a
        href="#education"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'education' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <GraduationCap className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Education</span>
      </a>

      <a
        href="#projects"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'projects' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <Folder className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Projects</span>
      </a>

      <a
        href="#certificates"
        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === 'certificates' ? 'text-[#171717] dark:text-[#F5F5F5]' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
      >
        <Award className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Certificates</span>
      </a>

      {/* Theme toggle + Hire Me (all screen sizes) */}
      <div className="flex shrink-0 items-center gap-2">
        <div className={`${glassContainer.replace('p-1.5', 'p-1')}`}>
          <ThemeToggle />
        </div>
        <a
          href="#contact"
          className="flex items-center gap-2 whitespace-nowrap px-4 py-2.5 md:py-2 rounded-xl bg-accent text-white text-xs font-medium uppercase tracking-wider transition-colors hover:bg-accentSecondary dark:text-white"
        >
          Hire Me
        </a>
      </div>

      {/* Mobile Navigation Panel - floating liquid glass */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-3"
          >
            <div className="rounded-2xl border border-[var(--liquid-border)] backdrop-blur-md p-2 bg-[var(--liquid-surface)] shadow-[var(--liquid-shadow)]">
              <div ref={mobileCentreRef} className="relative flex flex-col gap-0.5 px-2 py-1">
                {/* Mobile Active Indicator - behind links (z-0) */}
                <motion.div
                  className="absolute top-1 left-1 z-0 h-[40px] rounded-[16px] bg-[var(--liquid-active)] border border-[var(--liquid-active-border)] shadow-[0_0_12px_rgba(240,120,36,0.10)] dark:shadow-[0_0_12px_rgba(240,120,36,0.06)]"
                  style={{ x: 0, width: 0 }}
                />
                {/* Mobile Navigation Links - on top (z-10) */}
                {links.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.name}
                      href={link.hash}
                      onClick={(e) => {
                        e.preventDefault()
                        closeMenu()
                        setActiveSection(link.hash.slice(1))
                        // Smooth scroll to the target section
                        const targetElement = document.getElementById(link.hash.slice(1))
                        if (targetElement) {
                          const headerOffset = 80
                          const elementPosition = targetElement.getBoundingClientRect().top
                          const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                          window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                          })
                        }
                      }}
                      data-section={link.hash.slice(1)}
                      className={`relative z-10 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${activeSection === link.hash.slice(1) ? 'text-[#171717] dark:text-[#F5F5F5] bg-[var(--liquid-active)]/40 dark:bg-[var(--liquid-active)]/20' : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'}`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="whitespace-nowrap">{link.name}</span>
                    </a>
                  )
                })}
                {/* No duplicate Hire Me inside mobile menu - it's in the main navbar above */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}