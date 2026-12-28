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

  // Tracks whether a click-triggered scroll is in progress.
  // Prevents the IntersectionObserver from overriding click-based
  // active-section state during smooth-scroll transitions.
  const isNavigating = useRef(false)
  const scrollEndTimer = useRef(null)

  // Desktop active indicator motion values (animated pill behind active link)
  const desktopX = useMotionValue(0)
  const desktopWidth = useMotionValue(0)
  const springDesktopX = useSpring(desktopX, { stiffness: 400, damping: 32 })
  const springDesktopWidth = useSpring(desktopWidth, { stiffness: 400, damping: 32 })

  // Mobile active indicator motion values
  const mobileX = useMotionValue(0)
  const mobileWidth = useMotionValue(0)
  const springMobileX = useSpring(mobileX, { stiffness: 400, damping: 32 })
  const springMobileWidth = useSpring(mobileWidth, { stiffness: 400, damping: 32 })

  const updateDesktopIndicator = useCallback(() => {
    if (!centreRef.current) return
    const activeLink = centreRef.current.querySelector(`[data-section="${activeSection}"]`)
    if (!activeLink) return
    const rect = activeLink.getBoundingClientRect()
    const containerRect = centreRef.current.getBoundingClientRect()
    desktopX.set(rect.left - containerRect.left)
    desktopWidth.set(rect.width)
  }, [activeSection])

  const updateMobileIndicator = useCallback(() => {
    if (!mobileCentreRef.current) return
    const activeLink = mobileCentreRef.current.querySelector(`[data-section="${activeSection}"]`)
    if (!activeLink) return
    const rect = activeLink.getBoundingClientRect()
    const containerRect = mobileCentreRef.current.getBoundingClientRect()
    mobileX.set(rect.left - containerRect.left)
    mobileWidth.set(rect.width)
  }, [activeSection])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)

      // When a click-triggered scroll is in progress, wait for scrolling to
      // stop before re-enabling the IntersectionObserver. This prevents the
      // observer from overriding the click-set active section during a
      // smooth-scroll transition (e.g. Skills <-> Education where Certificates
      // can briefly be the most intersecting section).
      if (isNavigating.current) {
        if (scrollEndTimer.current) clearTimeout(scrollEndTimer.current)
        scrollEndTimer.current = setTimeout(() => {
          isNavigating.current = false
        }, 150)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (scrollEndTimer.current) clearTimeout(scrollEndTimer.current)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Skip observer updates while a click-triggered scroll is in progress.
        // This prevents the observer from overriding the click-set active
        // section during smooth-scroll transitions.
        if (isNavigating.current) return

        const intersecting = entries.filter((entry) => entry.isIntersecting)
        if (intersecting.length > 0) {
          const mostVisible = intersecting.reduce((a, b) =>
            a.intersectionRatio > b.intersectionRatio ? a : b
          )
          setActiveSection(mostVisible.target.id)
        }
      },
      { threshold: 0.1, rootMargin: '-100px 0% -10% 0%' }
    )

    links.forEach((link) => {
      const el = document.getElementById(link.hash.slice(1))
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    updateDesktopIndicator()
    updateMobileIndicator()
    window.addEventListener('resize', updateDesktopIndicator)
    window.addEventListener('resize', updateMobileIndicator)
    return () => {
      window.removeEventListener('resize', updateDesktopIndicator)
      window.removeEventListener('resize', updateMobileIndicator)
    }
  }, [activeSection, updateDesktopIndicator, updateMobileIndicator])

  const closeMenu = () => setIsOpen(false)

  // Compact frosted-glass backdrop styles
  // - Minimal vertical height, balanced horizontal padding
  // - Subtle translucent gradient
  // - Moderate backdrop blur
  // - Keeps navbar elements sharp while blurring content behind
  const backdropStyle =
    'flex-shrink-0 w-full bg-white/5 dark:bg-black/5 backdrop-blur-md border-y border-white/20 dark:border-black/10 border-t-0 border-b-0 rounded-xl py-1.5 px-4 transition-all duration-300';

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--liquid-border)] shadow-[var(--liquid-shadow)]'
          : ''
      }`}
      aria-label="Main navigation"
    >
      {/* Floating glass wrapper - horizontally centred */}
      <div className="max-w-[920px] mx-auto px-4 relative">
        {/* Compact frosted-glass backdrop - blurs content behind the navbar */}
        <div className="backdropStyle absolute inset-0 pointer-events-none" />
        <div className="relative flex items-center justify-between gap-5 py-2">

          {/* LEFT: RP Logo Container - independent floating glass */}
          <div className="shrink-0">
            <div className="group cursor-pointer" onClick={closeMenu} aria-label="Go to homepage">
              <div className={`${glassContainer}`}>
                <img
                  src="/logo.jpg"
                  alt="Rishab P. logo"
                  className="w-10 h-10 rounded-lg object-contain block"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* CENTRE: Navigation Links Pill - independent floating glass */}
          <div className="flex-1 max-w-[720px]">
            <div className="relative mx-auto">
              {/* Reflective sheen - creamy highlight along the upper edge of the pill */}
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-b from-[var(--liquid-highlight)] to-transparent opacity-60 dark:opacity-30 pointer-events-none rounded-[20px]" />

              {/* Animated Active Indicator - pale cream-peach pill BEHIND links (z-0) */}
              <motion.div
                className="absolute top-0.5 left-0.5 z-0 h-[44px] rounded-[20px] bg-[var(--liquid-active)] border border-[var(--liquid-active-border)] shadow-[0_0_16px_rgba(240,120,36,0.10)] dark:shadow-[0_0_16px_rgba(240,120,36,0.06)]"
                style={{ x: springDesktopX, width: springDesktopWidth }}
              />
              {/* Navigation Links - ON TOP of indicator (z-10), text always visible */}
              <div
                ref={centreRef}
                className="relative z-10 inline-flex items-center gap-0.5 px-1 py-1.5 rounded-[20px]"
              >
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
                        isNavigating.current = true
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
                      className={`relative z-10 flex items-center gap-1.5 px-2 py-2 rounded-xl text-sm font-semibold transition-colors duration-300 ${
                        activeSection === link.hash.slice(1)
                          ? 'text-[#171717] dark:text-[#F5F5F5]'
                          : 'text-[#555B63]/70 dark:text-[#B8B8B8]/70'
                      } hover:text-accent dark:hover:text-accent`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{link.name}</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Theme Toggle and Hire Me - side by side on desktop */}
          <div className="md:inline-block">
            <div className="flex items-center gap-2">
              <div className={`${glassContainer.replace('p-1.5', 'p-1')}`}>
                <ThemeToggle />
              </div>
              <a
                href="#contact"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-xs font-medium uppercase tracking-wider transition-colors hover:bg-accentSecondary dark:text-white"
              >
                Hire Me
              </a>
            </div>
          </div>

          {/* MOBILE: Theme Toggle (hidden on desktop) */}
          <div className="flex items-center gap-2 md:hidden">
            <div className={`${glassContainer.replace('p-1.5', 'p-1')}`}>
              <ThemeToggle />
            </div>
            <a
              href="#contact"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-medium uppercase tracking-wider transition-colors hover:bg-accentSecondary dark:text-white"
            >
              Hire Me
            </a>
          </div>
        </div>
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
                  style={{ x: springMobileX, width: springMobileWidth }}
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
                        isNavigating.current = true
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
                      className={`relative z-10 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${
                        activeSection === link.hash.slice(1)
                          ? 'text-[#171717] dark:text-[#F5F5F5] bg-[var(--liquid-active)]/40 dark:bg-[var(--liquid-active)]/20'
                          : 'text-[#171717]/80 dark:text-[#F5F5F5]/80 hover:bg-accent/10 dark:hover:bg-accent/20'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="whitespace-nowrap">{link.name}</span>
                    </a>
                  )
                })}
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="mt-1 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-medium uppercase tracking-wider transition-colors hover:bg-accentSecondary dark:text-white"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
