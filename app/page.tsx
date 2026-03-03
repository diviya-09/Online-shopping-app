import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import ProductGrid from '@/components/ProductGrid';
import { Product } from '@/types';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/products?featured=true&limit=8`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      return [];
    }
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        <div className="relative container mx-auto px-4 py-32 md:py-48 flex flex-col items-center justify-center">
          <div className="text-center space-y-8 max-w-4xl">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Welcome to Junu's World</p>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
                Premium Fashion & Lifestyle
              </h1>
            </div>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light">
              Discover curated collections of premium apparel, accessories, and lifestyle products designed for the modern individual with refined taste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/products">
                <Button size="lg" className="px-8 bg-white text-gray-900 hover:bg-gray-50 font-semibold">
                  Shop Collection
                </Button>
              </Link>
              <Link href="/products?featured=true">
                <Button size="lg" variant="outline" className="px-8 border-white text-white hover:bg-white/10 font-semibold">
                  View Featured
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="space-y-14">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row items-end justify-between gap-8">
            <div className="space-y-3 flex-1">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Featured</p>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900">
                Our Collection
              </h2>
              <p className="text-gray-600 text-lg pt-2 max-w-lg">
                Handpicked premium products from Junu's World collection
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" size="lg" className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8">
                View All Collection
              </Button>
            </Link>
          </div>

          {/* Products Grid */}
          <ProductGrid products={products} />
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="space-y-14">
            <div className="text-center space-y-4">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Categories</p>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900">
                Explore by Category
              </h2>
              <p className="text-gray-600 text-lg pt-2 max-w-2xl mx-auto">
                Discover our diverse range of premium fashion and lifestyle products
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Men', emoji: '👔', description: 'Premium menswear' },
                { name: 'Women', emoji: '👗', description: 'Elegant womenswear' },
                { name: 'Kids', emoji: '🧒', description: 'Colorful kidswear' },
                { name: 'Home', emoji: '🏠', description: 'Lifestyle essentials' },
              ].map((category) => (
                <Link key={category.name} href={`/products?category=${category.name}`}>
                  <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer h-72 flex flex-col items-center justify-center relative border border-gray-100">
                    <div className="relative text-center space-y-3 p-6">
                      <div className="text-5xl group-hover:scale-125 transition-transform duration-300">
                        {category.emoji}
                      </div>
                      <h3 className="font-semibold text-xl text-gray-900">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {category.description}
                      </p>
                      <p className="text-xs font-semibold text-gray-400 group-hover:text-gray-900 transition-colors pt-2">
                        EXPLORE →
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="space-y-14">
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">
              Premium Experience
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Fast Shipping', desc: 'Delivery within 2-3 business days', icon: '🚀' },
              { title: 'Secure Checkout', desc: 'Safe and secure payment processing', icon: '🔒' },
              { title: 'Quality Assurance', desc: 'Premium products guaranteed', icon: '✓' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Ready to Shop</p>
              <h2 className="text-5xl md:text-6xl font-black leading-tight">
                Discover Your Style
              </h2>
            </div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
              Explore our exclusive collection of premium fashion and lifestyle products designed for those who appreciate quality
            </p>
            <Link href="/products">
              <Button size="lg" className="px-8 bg-white text-gray-900 hover:bg-gray-50 font-semibold">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
