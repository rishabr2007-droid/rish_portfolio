import { useState, useEffect, useRef, useCallback } from 'react'
import { X } from 'lucide-react'

/**
 * CertificateViewer - A responsive, theme-aware modal for viewing certificates
 * inside the portfolio without navigating away or opening new tabs.
 *
 * Supported formats: PDF, JPG, JPEG, PNG
 * Two primary actions: VIEW and CLOSE only.
 *
 * The certificate automatically fits to the available screen space.
 * Visitors see the complete certificate without scrolling through a tiny preview.
 * The certificate retains its original proportions and colours.
 */

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.svg']
const PDF_EXTENSION = '.pdf'

export default function CertificateViewer({
  isOpen,
  onClose,
  certificate,
}) {
  const [fileType, setFileType] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const contentRef = useRef(null)
  const containerRef = useRef(null)

  // Determine file type from the certificate URL
  useEffect(() => {
    if (!certificate) return
    const url = certificate.pdf || certificate.thumbnail || ''
    const ext = url.slice(url.lastIndexOf('.')).toLowerCase()
    if (PDF_EXTENSION === ext) {
      setFileType('pdf')
    } else if (IMAGE_EXTENSIONS.includes(ext)) {
      setFileType('image')
    }
  }, [certificate])

  // Set initial zoom level to fit the certificate to screen on open
  useEffect(() => {
    if (!isOpen || !certificate) return
    // Trigger re-calculation of fit when modal opens
    // The fit calculation runs on mount via the ref observer
  }, [isOpen, certificate])

  // Observer to measure content size and auto-fit on mount
  useEffect(() => {
    if (!isOpen || !contentRef.current) return

    const content = contentRef.current
    const modal = content.parentElement

    // Wait for content to render
    const waitForRender = setTimeout(() => {
      if (!isOpen || !contentRef.current) return

      const iframe = content.querySelector('iframe')
      const img = content.querySelector('img')

      if (iframe) {
        // For PDF: set initial scale to fit width
        iframe.style.width = '100%'
        iframe.style.height = 'auto'
        // Force reflow to calculate actual dimensions
        iframe.style.height = ''
        const doc = iframe.contentDocument || iframe.contentWindow.document
        if (doc) {
          const pdfWidth = doc.documentElement.scrollWidth
          const pdfHeight = doc.documentElement.scrollHeight
          const viewportWidth = modal.clientWidth
          const viewportHeight = modal.clientHeight - 160 // account for toolbar
          const scale = Math.min(viewportWidth / pdfWidth, viewportHeight / pdfHeight, 1)
          iframe.style.transform = `scale(${scale})`
          iframe.style.transformOrigin = 'center center'
          iframe.style.width = `${pdfWidth * scale}px`
          iframe.style.height = `${pdfHeight * scale}px`
        }
      } else if (img) {
        // For images: natural dimensions
        img.style.width = 'auto'
        img.style.height = 'auto'
        img.style.maxWidth = '100%'
        img.style.maxHeight = '100%'
        // Wait for natural load calcs
        const imgRect = img.getBoundingClientRect()
        // Image already has object-contain, so it fits automatically
      }
    }, 100)

    return () => clearTimeout(waitForRender)
  }, [isOpen, contentRef])

  // Close button handler
  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, handleClose])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return
    const html = document.documentElement
    const body = document.body
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollBarWidth > 0) {
      html.style.paddingRight = `${scrollBarWidth}px`
      body.style.paddingRight = `${scrollBarWidth}px`
    }
    return () => {
      html.style.overflow = ''
      body.style.overflow = ''
      html.style.paddingRight = ''
      body.style.paddingRight = ''
    }
  }, [isOpen])

  // Click outside backdrop closes modal
  const handleContainerClick = useCallback(
    (e) => {
      if (e.target === containerRef.current) {
        handleClose()
      }
    },
    [handleClose]
  )

  // Click inside content does NOT close modal
  const handleContentClick = useCallback((e) => {
    e.stopPropagation()
  }, [])

  if (!isOpen || !certificate) return null

  const fileUrl = certificate.pdf || certificate.thumbnail || ''
  const isPdf = fileType === 'pdf'
  const isImage = fileType === 'image'
  const hasFile = Boolean(fileUrl)
  const showViewer = hasFile && (isPdf || isImage)

  if (!showViewer) return null

  // Safe URL for download-free display
  const safeUrl = fileUrl

  const containerStyle = {
    // No transform — content fills modal naturally
    transform: 'none',
    transformOrigin: 'center center',
    transformBox: 'fill-box',
  }

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className="fixed inset-0 z-[60] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate viewer"
    >
      {/* Backdrop - glass surface */}
      <div
        className="absolute inset-0 backdrop-blur-sm bg-[rgba(15,15,17,0.45)] dark:bg-[rgba(0,0,0,0.6)] transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Modal container */}
      <div
        ref={contentRef}
        onClick={handleContentClick}
        className="relative z-[61] w-full max-w-full max-h-[90vh] rounded-2xl border border-[var(--liquid-border)] backdrop-blur-md bg-[var(--liquid-surface)] shadow-[var(--liquid-shadow)] dark:border-dark-border dark:bg-dark-secondary/90 dark:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-300"
      >
        {/* Toolbar - only Title and Close */}
        <div
          className="flex items-center justify-between px-4 py-3 rounded-t-2xl border-b border-[var(--liquid-border)] dark:border-dark-border bg-[var(--liquid-active)]/60 dark:bg-[var(--liquid-active)]/40"
        >
          <span className="text-sm font-semibold text-text dark:text-dark">
            {certificate.title}
          </span>
          <button
            onClick={handleClose}
            aria-label="Close certificate viewer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-text/70 dark:text-dark/70 hover:bg-accent/10 dark:hover:bg-accent/20 hover:text-accent dark:hover:text-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate content area */}
        <div
          className="flex-1 min-h-0 p-4 overflow-hidden"
        >
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 text-secondaryText dark:text-dark-secondaryText">
              <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mb-3" />
              <span className="text-sm">Loading certificate...</span>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent dark:text-accentSecondary mb-4">
                <X className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-text dark:text-dark mb-2">
                Unable to display certificate
              </h3>
              <p className="text-secondaryText dark:text-dark-secondaryText mb-6 max-w-md">
                {error}
              </p>
            </div>
          )}

          {!isLoading && !error && showViewer && (
            <div className="flex flex-col items-center justify-center w-full h-full min-h-[300px]">
              {isPdf ? (
                <iframe
                  title={`Certificate: ${certificate.title}`}
                  src={fileUrl}
                  className="w-full h-full rounded-md"
                  style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                  allowFullScreen
                />
              ) : (
                <img
                  alt={`Certificate: ${certificate.title}`}
                  src={fileUrl}
                  className="w-full h-auto max-w-full max-h-full object-contain"
                />
              )}
            </div>
          )}

          {!hasFile && !error && !isLoading && (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent dark:text-accentSecondary mb-4">
                <X className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-text dark:text-dark mb-2">
                No certificate file available
              </h3>
              <p className="text-secondaryText dark:text-dark-secondaryText">
                This certificate does not have a viewable file.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}