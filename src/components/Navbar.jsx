import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Briefcase,
  GraduationCap,
  FileText,
  Award,
  Phone,
  Mail,
  MapPin,
  ArrowRight
} from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { name: 'Home', hash: '#home' },
  { name: 'About', hash: '#about' },
  { name: 'Skills', hash: '#skills' },
  { name: 'Projects', hash: '#projects' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Certificates', hash: '#certificates' },
  { name: 'Education', hash: '#education' },
  { name: 'Contact', hash: '#contact' }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting)
        if (intersecting.length > 0) {
          const mostVisible = intersecting.reduce((a, b) =>
            a.intersectionRatio > b.intersectionRatio ? a : b
          )
          setActiveSection(mostVisible.target.id)
        }
      },
      { threshold: 0.1, rootMargin: '-100px 0% -70% 0%' }
    )

    const sectionIds = links.map((link) => link.hash.slice(1))
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-primary/90 backdrop-blur-md shadow-soft border-b border-border dark:bg-[rgba(28,28,30,0.85)] dark:border-white/10 dark:border-b dark:shadow-soft'
          : 'bg-transparent dark:bg-[rgba(28,28,30,0.85)] dark:border-white/10 dark:border-b dark:backdrop-blur-md'
      }`}
      aria-label="Main navigation"
    >
      <div className="container-section flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={closeMenu} aria-label="Go to homepage">
          <img src="/logo.jpg" alt="Rishab P. logo" className="w-10 h-10 rounded-lg object-contain" loading="lazy" decoding="async" />
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.hash}
              onClick={closeMenu}
              className={`nav-link ${scrolled ? '' : 'text-text/80'} ${activeSection === link.name.toLowerCase() ? 'nav-link-active' : ''} dark:text-[#E5E5E5]`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-primary" onClick={closeMenu}>
            Hire Me
          </a>
          <ThemeToggle />
        </div>

        <button
          className="md:hidden p-2 rounded-md text-text dark:text-[#E5E5E5] hover:bg-accent/5 transition-colors"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle mobile menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#121212] border-b border-white/10 dark:border-white/20"
            style={{ overflow: 'hidden' }}
          >
            <div className="px-6 py-8 space-y-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.hash}
                  onClick={closeMenu}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium text-text dark:text-[#E5E5E5] hover:bg-accent/5 hover:text-accent transition-colors ${
                    activeSection === link.name.toLowerCase() ? 'nav-link-active' : ''
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="w-full btn-primary"
              >
                Hire Me
              </a>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
