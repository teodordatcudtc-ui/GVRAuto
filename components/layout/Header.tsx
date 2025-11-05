'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PhoneIcon from '@/components/icons/PhoneIcon'
import MenuIcon from '@/components/icons/MenuIcon'
import CloseIcon from '@/components/icons/CloseIcon'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  const navLinks = [
    { href: '/', label: 'Acasă' },
    { href: '/servicii', label: 'Servicii' },
    { href: '/camioane', label: 'Camioane' },
    { href: '/injectoare-pompe', label: 'Injectoare & Pompe' },
    { href: '/galerie', label: 'Galerie' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            aria-label="Acasă - GVR Auto Service"
          >
            <div className="flex items-center">
              <span className="text-2xl font-heading font-bold text-primary">GVR</span>
              <span className="text-2xl font-heading font-bold text-neutral-dark ml-1">
                Auto
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Centrat */}
          <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2" aria-label="Navigare principală">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-dark hover:text-primary font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:+40745998660"
              className="cta-pulse bg-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Sună acum: 0745998660"
            >
              <PhoneIcon className="w-5 h-5" />
              <span>Sună acum</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            aria-label={isMenuOpen ? 'Închide meniu' : 'Deschide meniu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <CloseIcon className="w-6 h-6 text-neutral-dark" />
            ) : (
              <MenuIcon className="w-6 h-6 text-neutral-dark" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-neutral-light"
            aria-label="Navigare mobilă"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-3 px-4 text-neutral-dark hover:text-primary hover:bg-neutral-light rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-neutral-light">
                <a
                  href="tel:+40745998660"
                  onClick={closeMenu}
                  className="cta-pulse block bg-primary text-white px-6 py-3 rounded-lg font-semibold text-center flex items-center justify-center space-x-2 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Sună acum: 0745998660"
                >
                  <PhoneIcon className="w-5 h-5" />
                  <span>Sună acum</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

