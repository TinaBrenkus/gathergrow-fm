import Navigation from '@/components/navigation/Navigation'
import { Storefront } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-accent-400 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Storefront size={48} className="text-neutral-800 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            Become a Vendor
          </h1>
          <p className="text-xl text-neutral-700">
            Join our growing community of makers, growers, and creators
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg border border-border p-8 mb-8">
          <h2 className="text-2xl font-bold text-neutral-800 mb-4">How It Works</h2>
          <div className="space-y-4 text-neutral-600">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">1</div>
              <p>Fill out the vendor application form below</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">2</div>
              <p>We&apos;ll review your application and reach out</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">3</div>
              <p>Reserve your booth for upcoming market dates</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">4</div>
              <p>Show up, set up, and start selling!</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-border p-8 mb-8">
          <h2 className="text-2xl font-bold text-neutral-800 mb-6">Vendor Application</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Business Name *</label>
                <input type="text" required className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Contact Name *</label>
                <input type="text" required className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Email *</label>
                <input type="email" required className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Phone</label>
                <input type="tel" className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">What do you sell? *</label>
              <input type="text" required placeholder="e.g., fresh produce, baked goods, handmade crafts" className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Tell us about your business</label>
              <textarea rows={4} placeholder="A brief description of what you make or grow" className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
            </div>
            <button type="submit" className="w-full px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors">
              Submit Application
            </button>
          </form>
        </div>

        <div className="text-center">
          <p className="text-neutral-500">
            Read our <Link href="/guidelines" className="text-primary-600 hover:text-primary-700 underline">vendor guidelines</Link> before applying.
          </p>
        </div>
      </div>
    </div>
  )
}
