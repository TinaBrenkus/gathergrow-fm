import Navigation from '@/components/navigation/Navigation'
import { MapPin, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-primary-200">We&apos;d love to hear from you</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-border p-6">
            <EnvelopeSimple size={28} className="text-primary-600 mb-3" />
            <h3 className="font-bold text-neutral-800 mb-1">Email</h3>
            <a href="mailto:gathergrowfm@gmail.com" className="text-primary-600 hover:text-primary-700">
              gathergrowfm@gmail.com
            </a>
          </div>
          <div className="bg-white rounded-lg border border-border p-6">
            <MapPin size={28} className="text-primary-600 mb-3" />
            <h3 className="font-bold text-neutral-800 mb-1">Location</h3>
            <p className="text-neutral-500 text-sm">Harwood Park</p>
            <p className="text-neutral-500 text-sm">707 Hovey St, Bridgeport TX 76426</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-border p-8">
          <h2 className="text-2xl font-bold text-neutral-800 mb-6">Send us a message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
            </div>
            <button type="submit" className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
