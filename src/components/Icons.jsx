import { forwardRef } from 'react'

// LinkedIn and Github icons are not exported by the installed lucide-react version,
// so we render them as inline SVGs to keep the dependency tree clean.

export const LinkedInIcon = forwardRef(({ size = 20, color = 'currentColor', ...props }, ref) => (
  <svg
    ref={ref}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
))

export const GithubIcon = forwardRef(({ size = 20, color = 'currentColor', ...props }, ref) => (
  <svg
    ref={ref}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-4.77 0-0.84-.43-1.57-1.13-2.08-0.07-0.18-0.07-0.36-0.02-0.54 0.26-0.84-0.25-1.7-0.85-2.36C19 5.45 18.2 4.8 17 4.27c-1.16-0.86-2.5-0.66-3.42 0.19-1.42 1.36-2.41 2.88-3.49 4.37-1.15 1.66-1.7 3.55-1.7 4.86 0 0.49-0.02 0.98-0.07 1.44-0.03 0.24-0.07 0.47-0.07 0.72v3.87" />
    <circle cx="12" cy="13" r="4" />
  </svg>
))

LinkedInIcon.displayName = 'LinkedInIcon'
GithubIcon.displayName = 'GithubIcon'
