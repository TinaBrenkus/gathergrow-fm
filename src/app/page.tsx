import Link from 'next/link'
import { MapPin, CalendarDots, Storefront, ArrowRight, Clock } from '@phosphor-icons/react/dist/ssr'
import Navigation from '@/components/navigation/Navigation'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      {/* Hero */}
      <section className="bg-primary-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Gather & Grow
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-2">
            Farmers Market
          </p>
          <p className="text-lg text-primary-200 mb-8">
            Locally grown. Community driven.
          </p>

          {/* Next Market Callout */}
          <div className="inline-block bg-white/10 backdrop-blur rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <CalendarDots size={24} className="text-accent-400" />
              <span className="text-accent-400 font-semibold text-lg">Next Market</span>
            </div>
            <p className="text-2xl font-bold">Sunday, May 4, 2026</p>
            <p className="text-primary-200 text-sm mt-1">1st & 3rd Sunday of each month</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/vendors"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent-400 text-neutral-800 rounded-lg font-semibold text-lg hover:bg-accent-500 transition-colors"
            >
              Meet Our Vendors
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/apply"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Become a Vendor
            </Link>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="max-w-4xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-border p-6 text-center shadow-sm">
            <MapPin size={32} className="text-primary-600 mx-auto mb-3" />
            <h3 className="font-bold text-neutral-800 mb-1">Harwood Park</h3>
            <p className="text-neutral-500 text-sm">707 Hovey St, Bridgeport TX</p>
          </div>
          <div className="bg-white rounded-lg border border-border p-6 text-center shadow-sm">
            <CalendarDots size={32} className="text-primary-600 mx-auto mb-3" />
            <h3 className="font-bold text-neutral-800 mb-1">1st & 3rd Sunday</h3>
            <p className="text-neutral-500 text-sm">Every month, rain or shine</p>
          </div>
          <div className="bg-white rounded-lg border border-border p-6 text-center shadow-sm">
            <Storefront size={32} className="text-primary-600 mx-auto mb-3" />
            <h3 className="font-bold text-neutral-800 mb-1">Local Vendors</h3>
            <p className="text-neutral-500 text-sm">Fresh produce, crafts, food & more</p>
          </div>
        </div>
      </section>

      {/* What You'll Find */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-neutral-800 text-center mb-10">
          What You&apos;ll Find at the Market
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'Fresh Eggs', 'Homemade Bread', 'Local Honey',
            'Seasonal Produce', 'Handmade Crafts', 'Baked Goods',
            'Tallow Products', 'Food Trucks'
          ].map((item) => (
            <div key={item} className="bg-white rounded-lg border border-border p-4 text-center hover:shadow-sm transition-shadow">
              <p className="text-neutral-700 font-medium text-sm">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-primary-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-neutral-800 mb-4">
            Built by Two Best Friends
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto mb-6">
            When we couldn&apos;t find the kind of market we were looking for, we decided to build it ourselves. With the support of the City of Bridgeport, we created a place for our community to gather, grow, and support local.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            Read Our Story
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-neutral-800 mb-4">
          Want to sell at the market?
        </h2>
        <p className="text-neutral-500 mb-6">
          We welcome growers, bakers, makers, and food trucks. Booth spots fill up fast!
        </p>
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors"
        >
          Apply for a Booth
          <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-primary-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-3">Gather & Grow</h3>
              <p className="text-primary-200 text-sm">Locally grown. Community driven.</p>
              <p className="text-primary-200 text-sm mt-2">Harwood Park</p>
              <p className="text-primary-200 text-sm">707 Hovey St, Bridgeport TX 76426</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Market Days</h3>
              <p className="text-primary-200 text-sm">1st & 3rd Sunday of each month</p>
              <p className="text-primary-200 text-sm mt-2">gathergrowfm@gmail.com</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Follow Us</h3>
              <div className="space-y-1">
                <a href="https://www.facebook.com/profile.php?id=61582311369817" className="block text-primary-200 text-sm hover:text-white">Facebook</a>
                <a href="https://www.instagram.com/gatherandgrowfm" className="block text-primary-200 text-sm hover:text-white">Instagram</a>
                <a href="https://www.tiktok.com/@gathergrowfm" className="block text-primary-200 text-sm hover:text-white">TikTok</a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-500 mt-8 pt-6 text-center">
            <p className="text-primary-300 text-sm">&copy; {new Date().getFullYear()} Gather & Grow Farmers Market. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
