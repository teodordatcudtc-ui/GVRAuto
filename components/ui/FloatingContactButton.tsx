'use client'

import { useState } from 'react'
import PhoneIcon from '@/components/icons/PhoneIcon'
import EmailIcon from '@/components/icons/EmailIcon'
import CloseIcon from '@/components/icons/CloseIcon'

export default function FloatingContactButton() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  const toggleExpanded = () => setIsExpanded(!isExpanded)
  const toggleMinimized = () => setIsMinimized(!isMinimized)

  if (isMinimized) {
    return (
      <button
        onClick={toggleMinimized}
        className="fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-label="Deschide contact rapid"
      >
        <PhoneIcon className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <div className="bg-white rounded-lg shadow-xl border-2 border-primary/20 p-4 mb-3 min-w-[200px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-lg text-neutral-dark">Contact Rapid</h3>
            <button
              onClick={toggleExpanded}
              className="text-neutral-dark hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
              aria-label="Minimizează"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3">
            <a
              href="tel:+40745998660"
              className="flex items-center space-x-3 bg-primary text-white px-4 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Sună acum: 0745998660"
            >
              <PhoneIcon className="w-5 h-5" />
              <span>Sună acum</span>
            </a>
            <a
              href="mailto:contact@gvrauto.ro"
              className="flex items-center space-x-3 bg-neutral-light text-neutral-dark px-4 py-3 rounded-lg font-semibold hover:bg-neutral-light/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Trimite email: contact@gvrauto.ro"
            >
              <EmailIcon className="w-5 h-5" />
              <span>Email</span>
            </a>
            <a
              href="/programare"
              className="block text-center bg-primary/10 text-primary px-4 py-3 rounded-lg font-semibold hover:bg-primary/20 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Programează
            </a>
          </div>
          <button
            onClick={toggleMinimized}
            className="mt-3 text-sm text-metallic hover:text-primary transition-colors w-full text-center focus:outline-none focus:ring-2 focus:ring-primary rounded"
          >
            Minimizează
          </button>
        </div>
      ) : null}
      <button
        onClick={toggleExpanded}
        className="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-label={isExpanded ? 'Închide contact rapid' : 'Deschide contact rapid'}
      >
        {isExpanded ? (
          <CloseIcon className="w-6 h-6" />
        ) : (
          <PhoneIcon className="w-6 h-6" />
        )}
      </button>
    </div>
  )
}

