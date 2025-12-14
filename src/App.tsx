import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'

function App() {
  useEffect(() => {
    // Add schema.org Restaurant markup for SEO
    const schema = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Rocco's Eats",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2119 Merced St",
        "addressLocality": "Fresno",
        "addressRegion": "CA",
        "postalCode": "93721",
        "addressCountry": "US"
      },
      "servesCuisine": "American, Greek",
      "priceRange": "$$",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "07:00",
          "closes": "14:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "08:00",
          "closes": "14:00"
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App

