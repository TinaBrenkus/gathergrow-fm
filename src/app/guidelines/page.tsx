import Navigation from '@/components/navigation/Navigation'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from '@phosphor-icons/react/dist/ssr'

const rules = [
  'All vendors must reserve a booth in advance via our registration form.',
  'Booths are assigned on a first-come, first-served basis.',
  'Vendors must provide their own tables, chairs, and setup materials unless otherwise arranged.',
  'No MLM, multi-level marketing, or direct sales companies.',
  'All food vendors must comply with Texas Cottage Food Law or have proper permits.',
  'Vendors must be set up and ready 30 minutes before market opens.',
  'Please keep your booth area clean and tidy throughout the market.',
  'Music, amplified sound, and generators must be approved in advance.',
  'Be kind, supportive, and respectful to fellow vendors and shoppers.',
  'Have fun! It is kind of our whole point.',
]

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Vendor Guidelines</h1>
          <p className="text-xl text-primary-200">Keeping our market running smoothly for everyone</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg border border-border p-8 mb-8">
          <p className="text-neutral-600 mb-6 leading-relaxed">
            Gather &amp; Grow is all about supporting small businesses, building community, and creating a welcoming space for everyone. By reserving a booth, vendors agree to these guidelines.
          </p>

          <div className="space-y-4">
            {rules.map((rule, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle size={20} className="text-primary-500 mt-0.5 flex-shrink-0" />
                <p className="text-neutral-700">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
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
