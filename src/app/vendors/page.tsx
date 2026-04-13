import Navigation from '@/components/navigation/Navigation'
import Link from 'next/link'
import { Storefront, ArrowRight } from '@phosphor-icons/react/dist/ssr'

const vendors = [
  { name: 'Sample Farm', type: 'Fresh Produce', description: 'Seasonal vegetables and herbs grown right here in Wise County.' },
  { name: 'Honeybee Homestead', type: 'Honey & Beeswax', description: 'Raw local honey and handmade beeswax products.' },
  { name: 'Rise & Bake', type: 'Baked Goods', description: 'Fresh sourdough, cinnamon rolls, and artisan breads.' },
  { name: 'Tallow & Co', type: 'Skincare', description: 'Grass-fed tallow lotions, balms, and soaps.' },
  { name: 'Backyard Hens', type: 'Farm Fresh Eggs', description: 'Pasture-raised eggs from happy chickens.' },
  { name: 'Woodcraft Works', type: 'Handmade Crafts', description: 'Custom woodwork, cutting boards, and home decor.' },
]

export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Vendors</h1>
          <p className="text-xl text-primary-200">Meet the growers, makers, and creators at our market</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {vendors.map((vendor) => (
            <div key={vendor.name} className="bg-white rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Storefront size={28} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-800">{vendor.name}</h3>
                  <span className="inline-block px-2 py-0.5 bg-accent-100 text-accent-700 rounded text-xs font-medium mb-2">
                    {vendor.type}
                  </span>
                  <p className="text-neutral-500 text-sm">{vendor.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-accent-50 border border-accent-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-neutral-800 mb-3">Want to join our vendor family?</h2>
          <p className="text-neutral-500 mb-6">We welcome growers, bakers, crafters, and food trucks.</p>
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Apply for a Booth
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
