import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { certificates } from '../data/certificates'
import CertificateViewer from '../components/CertificateViewer'

export default function Certificates() {
  const isReducedMotion = useReducedMotion()
  const [openCertificate, setOpenCertificate] = useState(null)

  const revealVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const cardHoverVariants = isReducedMotion
    ? {}
    : {
        hover: {
          y: -8,
          scale: 1.02,
          rotateX: 5,
          rotateY: 5,
          boxShadow: '0 12px 40px -8px rgba(37, 99, 235, 0.12)',
          transition: { duration: 0.3, ease: 'easeOut' }
        }
      }

  const visibleCertificates = certificates.filter((c) => c.visible)

  const handleViewCertificate = (cert) => {
    setOpenCertificate(cert)
  }

  const handleCloseViewer = () => {
    setOpenCertificate(null)
  }

  return (
    <section id="certificates" className="container-section">
      <div className="section-header">
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-text dark:text-dark mb-4 tracking-tight"
        >
          Certifications
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          transition={{ delay: 0.2 }}
          className="text-secondaryText dark:text-dark-secondaryText text-lg max-w-2xl mx-auto leading-relaxed mb-6"
        >
          Professional certifications and continuous learning across different domains.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCertificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
            animate={{ y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
            variants={revealVariants}
            transition={{ delay: 0.3 + index * 0.05 }}
            whileHover={cardHoverVariants.hover}
            whileTap={{ scale: 0.98 }}
            className="card p-0 rounded-2xl border border-border shadow-soft overflow-hidden flex flex-col h-full"
          >
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-heading font-bold text-base text-text dark:text-dark mb-2 leading-snug">
                {cert.title}
              </h3>
              <p className="text-secondaryText dark:text-dark-secondaryText text-sm mb-4">
                {cert.organisation} · {cert.date}
              </p>

              {/* View Certificate button - opens in modal viewer */}
              {cert.hasPdf && cert.pdf ? (
                <button
                  onClick={() => handleViewCertificate(cert)}
                  className="w-full btn-primary flex items-center justify-center gap-2 mt-auto"
                >
                  <FileText className="w-4 h-4" /> View Certificate
                </button>
              ) : (
                <button
                  disabled
                  className="w-full btn-ghost flex items-center justify-center gap-2 border-border text-secondaryText/50 dark:text-dark-secondaryText/50 cursor-not-allowed opacity-80 mt-auto"
                >
                  <FileText className="w-4 h-4" /> View Certificate
                </button>
              )}
            </div>
          </motion.div>
        ))}
        {visibleCertificates.length === 0 && (
          <div className="col-span-3 card p-16 text-center">
            <FileText className="w-12 h-12 mx-auto text-secondaryText/30 dark:text-dark-secondaryText/30 mb-4" />
            <p className="text-secondaryText dark:text-dark-secondaryText">No certificates available.</p>
          </div>
        )}
      </div>

      {/* Certificate Viewer Modal */}
      {openCertificate && (
        <CertificateViewer
          isOpen={true}
          onClose={handleCloseViewer}
          certificate={openCertificate}
        />
      )}
    </section>
  )
}
