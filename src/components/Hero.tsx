import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock } from 'lucide-react'
import { openVividPOS } from '../services/vividpos'
import { businessInfo } from '../data/constants'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Downtown Fresno's Premier
              <span className="text-primary-600"> Breakfast & Lunch</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Fresh, delicious food made with love in the heart of downtown Fresno
            </p>
            
            {/* Key Information */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-700">
                <MapPin className="w-5 h-5 text-primary-600" />
                <span>{businessInfo.address}, {businessInfo.city}, {businessInfo.state} {businessInfo.zip}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-700">
                <Clock className="w-5 h-5 text-primary-600" />
                <span>Mon-Fri: {businessInfo.hours.monday} | Sat: {businessInfo.hours.saturday}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => openVividPOS()}
                className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Order Online</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/menu"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors border-2 border-primary-600 text-center inline-block"
              >
                View Menu
              </Link>
            </div>
            
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => scrollToSection('contact')}
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                Find Us →
              </button>
              <button
                onClick={() => scrollToSection('catering')}
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                Catering & Large Orders →
              </button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/logo.png"
                alt="Rocco's Eats"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

