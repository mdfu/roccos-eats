import { useState } from 'react'
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react'

const imageFiles = [
  '/images/french_toast_eggs.jpg',
  '/images/triple-decker-sandwich.jpg',
  '/images/croissant-breakfast-sandwich.jpg',
  '/images/carprese-sandwich.png',
  '/images/french-toast.png',
]

export default function SocialFeed() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % imageFiles.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + imageFiles.length) % imageFiles.length)
  }

  return (
    <section id="social" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4">
            <Instagram className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Follow Us</h2>
          <p className="text-xl text-gray-600">
            See what's cooking at Rocco's Eats
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Image Carousel */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg shadow-xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {imageFiles.map((image, index) => (
                  <div key={index} className="min-w-full">
                    <img
                      src={image}
                      alt={`Rocco's Eats ${index + 1}`}
                      className="w-full h-[500px] object-cover"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-gray-800" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {imageFiles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-8">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow @roccoseats on Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

