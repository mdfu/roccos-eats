import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'
import { businessInfo } from '../data/constants'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  const scrollToSection = (id: string) => {
    if (!isHomePage) {
      // If not on home page, navigate to home first
      window.location.href = `/#${id}`
      return
    }
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-primary-600">Rocco's Eats</h1>
              <img src="/images/logo.svg" alt="Rocco's Eats Logo" className="h-10 w-auto brightness-0" />
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/menu"
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                Menu
              </Link>
              {isHomePage && (
                <>
                  <button
                    onClick={() => scrollToSection('story')}
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Our Story
                  </button>
                  <button
                    onClick={() => scrollToSection('catering')}
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Catering
                  </button>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Contact
                  </button>
                </>
              )}
            </div>
            <button className="md:hidden text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Rocco's Eats</h3>
              <p className="text-gray-300 mb-4">
                Downtown Fresno's premier breakfast & lunch spot. Fresh, delicious food in the heart of Fresno.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{businessInfo.address}, {businessInfo.city}, {businessInfo.state} {businessInfo.zip}</span>
                </div>
                {businessInfo.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <a href={`tel:${businessInfo.phone}`} className="hover:text-white transition-colors">
                      {businessInfo.phone}
                    </a>
                  </div>
                )}
                {businessInfo.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${businessInfo.email}`} className="hover:text-white transition-colors">
                      {businessInfo.email}
                    </a>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Hours</h3>
              <div className="space-y-1 text-gray-300 text-sm">
                <div>Mon-Fri: {businessInfo.hours.monday}</div>
                <div>Sat: {businessInfo.hours.saturday}</div>
                <div>Sun: {businessInfo.hours.sunday}</div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Rocco's Eats. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

