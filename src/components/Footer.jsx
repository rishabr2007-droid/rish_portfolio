import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { LinkedInIcon, GithubIcon } from '../components/Icons'

export default function Footer() {
  return (
    <footer className="bg-secondary dark:bg-dark-secondary border-t border-border dark:border-dark-border">
      <div className="container-section">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.jpg" alt="Rishab P. logo" className="w-8 h-8 rounded-lg object-contain" loading="lazy" decoding="async" />
              <span className="font-heading font-bold text-lg text-text dark:text-dark">
                Rishab P.
              </span>
            </div>
            <p className="text-secondaryText text-sm leading-relaxed max-w-xs">
              Data Analytics | Financial Research | Machine Learning
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text dark:text-dark mb-4">Navigate</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#certificates" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Certificates
                </a>
              </li>
              <li>
                <a href="#education" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Education
                </a>
              </li>
              <li>
                <a href="#contact" className="text-secondaryText dark:text-dark-secondaryText text-sm hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text dark:text-dark mb-4">Connect</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-secondaryText dark:text-dark-secondaryText text-sm hover:text-dark transition-colors">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:rishabr2007@gmail.com" className="hover:text-accent transition-colors">
                  rishabr2007@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-secondaryText dark:text-dark-secondaryText text-sm hover:text-dark transition-colors">
                <Phone className="w-4 h-4 text-accent" />
                <span>+91 8122242034</span>
              </li>
              <li className="flex items-center gap-3 text-secondaryText dark:text-dark-secondaryText text-sm hover:text-dark transition-colors">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Coimbatore, Tamil Nadu, India</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.linkedin.com/in/rishab-p-858644370"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-secondaryText dark:text-dark-secondaryText hover:bg-accent hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/rishabr2007-droid"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-secondaryText dark:text-dark-secondaryText hover:bg-accent hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text dark:text-dark mb-4">Get In Touch</h4>
            <p className="text-secondaryText dark:text-dark-secondaryText text-sm mb-6 leading-relaxed">
              Interested in internships, collaborations or opportunities
              involving data analytics, financial research and machine learning.
            </p>
            <a href="#contact" className="btn-primary">
              Contact Me <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>

        <div className="border-t border-border dark:border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-secondaryText dark:text-dark-secondaryText text-xs">
          <p>Copyright © 2026 Rishab P.</p>
          <p>Built with React, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
