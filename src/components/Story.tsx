export default function Story() {
  return (
    <section id="story" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Story</h2>
          </div>
          
          <div className="mb-8">
            <img
              src="/images/roccos-eats-our-story.png"
              alt="Rocco's Eats - Our Story"
              className="w-full rounded-lg shadow-lg"
              loading="lazy"
            />
          </div>
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg">
              <p className="text-lg text-gray-700 mb-6">
                Welcome to <strong>Rocco's Eats</strong>, a beloved breakfast and lunch spot nestled in the heart of downtown Fresno. 
                Located just steps away from Selland Arena, we've been serving the Fresno community with fresh, delicious meals 
                made with care and attention to detail.
              </p>
              
              <p className="text-lg text-gray-700 mb-6">
                Our journey began with a simple mission: to provide high-quality, affordable food that brings people together. 
                Whether you're starting your day with one of our signature breakfast burritos, enjoying a hearty lunch bowl, 
                or savoring our classic Greek salads, every dish is prepared fresh to order using the finest ingredients.
              </p>
              
              <p className="text-lg text-gray-700 mb-6">
                What sets us apart is our commitment to the downtown Fresno community. We're not just a restaurant—we're a 
                gathering place where neighbors meet, where business professionals grab a quick, satisfying meal, and where 
                families come together to enjoy great food. Our cozy atmosphere and friendly staff make every visit feel like 
                coming home.
              </p>
              
              <p className="text-lg text-gray-700">
                From our perfectly seasoned breakfast burritos to our mouth-watering burgers and fresh Greek salads, every 
                item on our menu reflects our passion for great food. We're proud to be part of the vibrant downtown Fresno 
                community and look forward to serving you soon!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

