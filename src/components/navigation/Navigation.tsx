'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { List, X } from '@phosphor-icons/react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Vendors', href: '/vendors' },
  { label: 'Markets', href: '/markets' },
  { label: 'Guidelines', href: '/guidelines' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Desktop */}
      <header className="hidden md:block bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-primary-600">Gather & Grow</span>
              <span className="text-xs text-neutral-400">Farmers Market</span>
            </Link>

            <nav className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/apply"
              className="px-4 py-2 bg-accent-400 text-neutral-800 rounded-lg text-sm font-semibold hover:bg-accent-500 transition-colors"
            >
              Become a Vendor
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile */}
      <div className="md:hidden">
        <header className="bg-white border-b border-border sticky top-0 z-50">
          <div className="flex justify-between items-center h-14 px-4">
            <Link href="/" className="font-bold text-primary-600">Gather & Grow</Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-neutral-500">
              {menuOpen ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </header>

        {menuOpen && (
          <div className="fixed inset-0 top-14 bg-white z-40 p-4">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-neutral-500 hover:bg-neutral-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/apply"
                onClick={() => setMenuOpen(false)}
                className="block text-center mt-4 px-4 py-3 bg-accent-400 text-neutral-800 rounded-lg font-semibold"
              >
                Become a Vendor
              </Link>
            </nav>
          </div>
        )}
      </div>
    </>
  )
}
