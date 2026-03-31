export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-900 via-coffee-800 to-coffee-950"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/coffee-texture.png')] bg-cover bg-center"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-amber-600 text-white text-sm font-semibold rounded-full tracking-wider uppercase">
              New Arrival
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 text-shadow">
            Brew & Bean
          </h1>
          <p className="text-xl md:text-2xl text-coffee-100 mb-8 max-w-2xl mx-auto">
            Awaken your senses with our premium single-origin coffee, sourced from the world's finest high-altitude farms
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg">
              Shop Now
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-coffee-900 transition-all">
              Learn More
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-coffee-50 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-coffee-900">
            Why Choose Our Coffee
          </h2>
          <p className="text-coffee-600 text-center mb-16 max-w-2xl mx-auto">
            Every cup tells a story of passion, craftsmanship, and dedication to quality
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="☕"
              title="Premium Quality"
              description="Hand-selected beans from the top 1% of harvests, roasted to perfection"
            />
            <FeatureCard
              icon="🌍"
              title="Ethically Sourced"
              description="Direct trade partnerships ensuring fair wages for farmers"
            />
            <FeatureCard
              icon="✨"
              title="Fresh Roasted"
              description="Roasted in small batches and delivered within 48 hours"
            />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4 bg-coffee-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-coffee-900">
            Our Signature Blends
          </h2>
          <p className="text-coffee-600 text-center mb-16 max-w-2xl mx-auto">
            Discover our carefully curated selection of exceptional coffees
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <ProductCard
              name="Ethiopian Yirgacheffe"
              origin="Ethiopia"
              notes="Floral, citrus, bright acidity"
              price="$18.99"
            />
            <ProductCard
              name="Colombian Supremo"
              origin="Colombia"
              notes="Rich, chocolate, smooth finish"
              price="$16.99"
            />
            <ProductCard
              name="Sumatra Mandheling"
              origin="Indonesia"
              notes="Earthy, bold, full body"
              price="$19.99"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-coffee-800 to-coffee-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get 20% Off Your First Order
          </h2>
          <p className="text-coffee-100 text-xl mb-8">
            Join our coffee community and receive exclusive offers, brewing tips, and more
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-coffee-950 text-coffee-200 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Brew & Bean</h3>
              <p className="text-sm">Crafting exceptional coffee experiences since 2015</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-400 transition">Shop</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-400 transition">FAQ</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Shipping</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Returns</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Track Order</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-coffee-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-coffee-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition">
                  <span>📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-coffee-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition">
                  <span>🐦</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-coffee-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Brew & Bean. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-coffee-900 mb-2">{title}</h3>
      <p className="text-coffee-600">{description}</p>
    </div>
  );
}

function ProductCard({ name, origin, notes, price }: { name: string; origin: string; notes: string; price: string }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="h-48 bg-gradient-to-br from-coffee-400 to-coffee-600 flex items-center justify-center">
        <span className="text-8xl">☕</span>
      </div>
      <div className="p-6">
        <p className="text-amber-600 text-sm font-semibold mb-1">{origin}</p>
        <h3 className="text-xl font-bold text-coffee-900 mb-2">{name}</h3>
        <p className="text-coffee-600 text-sm mb-4">{notes}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-coffee-900">{price}</span>
          <button className="px-4 py-2 bg-coffee-800 hover:bg-coffee-900 text-white text-sm font-semibold rounded-lg transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
