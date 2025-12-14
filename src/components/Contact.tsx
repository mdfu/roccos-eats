import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { businessInfo } from '../data/constants'

export default function Contact() {
  const address = `${businessInfo.address}, ${businessInfo.city}, ${businessInfo.state} ${businessInfo.zip}`
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Find Us</h2>
          <p className="text-xl text-gray-600">
            Visit us in downtown Fresno or get in touch
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-700">{address}</p>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 text-sm mt-1 inline-block"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {businessInfo.phone && (
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <a
                      href={`tel:${businessInfo.phone}`}
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>
              )}

              {businessInfo.email && (
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <a
                      href={`mailto:${businessInfo.email}`}
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      {businessInfo.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Hours</h4>
                  <div className="space-y-1 text-gray-700">
                    <div>Monday - Friday: {businessInfo.hours.monday}</div>
                    <div>Saturday: {businessInfo.hours.saturday}</div>
                    <div>Sunday: {businessInfo.hours.sunday}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <iframe
              src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBFw0Qbyq9zTFTd-tUY6d-s6U4UUbRvbU'}&q=${encodeURIComponent(address)}`}
              width="100%"
              height="100%"
              style={{ minHeight: '400px', border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Rocco's Eats Location"
              aria-label="Google Maps showing Rocco's Eats location at 2119 Merced St, Fresno, CA"
            />
          </div>
        </div>

        {/* Local SEO Content */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Near Me</h3>
            <p className="text-gray-700">
              Looking for breakfast near <strong>Selland Arena</strong>? We're just a short walk away! 
              Rocco's Eats is the perfect spot for downtown Fresno breakfast and lunch. Whether you're 
              heading to a game, attending a downtown event, or just exploring the area, stop by for 
              fresh, delicious food made to order.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

