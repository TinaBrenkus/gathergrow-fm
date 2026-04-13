import Navigation from '@/components/navigation/Navigation'
import Link from 'next/link'
import { ArrowRight, Heart } from '@phosphor-icons/react/dist/ssr'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Who We Are</h1>
          <p className="text-xl text-primary-200">The story behind the market</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg border border-border p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Heart size={28} className="text-accent-400" />
            <h2 className="text-2xl font-bold text-neutral-800">Hello and welcome!</h2>
          </div>
          <div className="space-y-4 text-neutral-600 leading-relaxed">
            <p>
              We are <strong className="text-neutral-800">Gather &amp; Grow Farmers Market</strong> here in Bridgeport, TX &mdash; though many locals lovingly call us <em>&quot;The Brittanys.&quot;</em>
            </p>
            <p>
              We&apos;re two best friends who wanted a place where families could find everything they need (and plenty of fun extras!) all in one spot: fresh eggs, breads, treats, meats, tallow lotions, handmade shirts, outdoor crafts, woodwork, and so much more.
            </p>
            <p>
              When we couldn&apos;t quite find the kind of market we were looking for, we decided to build it ourselves. With the support of the <strong className="text-neutral-800">City of Bridgeport</strong>, we created Gather &amp; Grow Farmers Market at Harwood Park &mdash; a twice-a-month market designed to bring our community together and highlight the incredible local makers, growers, and small businesses right here in our area.
            </p>
            <p className="text-lg font-semibold text-primary-600 italic">
              Our motto: Locally Grown. Community Driven.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Become a Vendor
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
