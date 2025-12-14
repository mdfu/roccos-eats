import { ShoppingCart } from 'lucide-react'
import { menuItems, menuCategories } from '../data/menu'
import { openVividPOS } from '../services/vividpos'

export default function MenuPage() {
  const getItemsByCategory = (category: string) => {
    return menuItems.filter(item => item.category === category)
  }

  return (
    <section id="menu" className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fresh ingredients, made to order. All items available for online ordering.
          </p>
        </div>

        {menuCategories.map((category) => {
          const items = getItemsByCategory(category)
          if (items.length === 0) return null

          return (
            <div key={category} className="mb-16">
              <h2 className="text-3xl font-bold text-primary-600 mb-8 border-b-2 border-primary-200 pb-2">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
                        <span className="text-4xl">🍽️</span>
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                    {item.description && (
                      <p className="text-gray-600 mb-4">{item.description}</p>
                    )}
                    <div className="flex items-center justify-between">
                      {item.price && item.price !== '$0.00' && (
                        <span className="text-2xl font-bold text-primary-600">{item.price}</span>
                      )}
                      <button
                        onClick={() => openVividPOS(item.vividposId)}
                        className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Order</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        <div className="text-center mt-12">
          <button
            onClick={() => openVividPOS()}
            className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors inline-flex items-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>View Full Menu & Order Online</span>
          </button>
        </div>
      </div>
    </section>
  )
}

