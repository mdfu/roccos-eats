import { Users, Phone, Mail } from 'lucide-react'
import { businessInfo } from '../data/constants'

export default function Catering() {
  return (
    <section id="catering" className="py-20 bg-primary-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Catering & Large Orders</h2>
            <p className="text-xl text-gray-600">
              Perfect for office meetings, events, and group gatherings
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                Planning a meeting, office lunch, or special event? <strong>Rocco's Eats</strong> offers catering 
                services perfect for groups of all sizes. Whether you need breakfast burritos for your morning meeting 
                or a variety of lunch options for your team, we've got you covered.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">What We Offer</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Breakfast burrito platters</li>
                <li>Lunch bowl selections</li>
                <li>Greek salad platters</li>
                <li>Sandwich and burger trays</li>
                <li>Custom menu options</li>
                <li>Beverage service available</li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Ordering Information</h3>
              <p className="text-lg text-gray-700 mb-6">
                For catering orders and large group orders (10+ people), please contact us in advance to ensure 
                availability and discuss your specific needs. We recommend placing orders at least 24-48 hours 
                in advance for best availability.
              </p>

              <div className="bg-primary-50 rounded-lg p-6 mt-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h4>
                <div className="space-y-3">
                  {businessInfo.phone && (
                    <a
                      href={`tel:${businessInfo.phone}`}
                      className="flex items-center space-x-3 text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-primary-600" />
                      <span className="font-medium">{businessInfo.phone}</span>
                    </a>
                  )}
                  {businessInfo.email && (
                    <a
                      href={`mailto:${businessInfo.email}?subject=Catering Inquiry`}
                      className="flex items-center space-x-3 text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-primary-600" />
                      <span className="font-medium">{businessInfo.email}</span>
                    </a>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Please mention "Catering" or "Large Order" when contacting us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

