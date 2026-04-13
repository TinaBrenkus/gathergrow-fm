import Navigation from '@/components/navigation/Navigation'
import { CalendarDots, MapPin, Clock } from '@phosphor-icons/react/dist/ssr'

const upcomingMarkets = [
  { date: 'Sunday, April 20, 2026', time: '9:00 AM - 1:00 PM', note: null },
  { date: 'Sunday, May 4, 2026', time: '9:00 AM - 1:00 PM', note: null },
  { date: 'Sunday, May 18, 2026', time: '9:00 AM - 1:00 PM', note: null },
  { date: 'Sunday, June 1, 2026', time: '9:00 AM - 1:00 PM', note: 'Summer kick-off!' },
  { date: 'Sunday, June 15, 2026', time: '9:00 AM - 1:00 PM', note: null },
]

export default function MarketsPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Market Dates</h1>
          <p className="text-xl text-primary-200">1st &amp; 3rd Sunday of each month at Harwood Park</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg border border-border p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin size={24} className="text-primary-600" />
            <div>
              <p className="font-bold text-neutral-800">Harwood Park</p>
              <p className="text-neutral-500 text-sm">707 Hovey St, Bridgeport TX 76426</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock size={24} className="text-primary-600" />
            <div>
              <p className="font-bold text-neutral-800">Every 1st &amp; 3rd Sunday</p>
              <p className="text-neutral-500 text-sm">Rain or shine</p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-neutral-800 mb-6">Upcoming Markets</h2>
        <div className="space-y-4">
          {upcomingMarkets.map((market, i) => (
            <div key={i} className="bg-white rounded-lg border border-border p-5 flex items-center justify-between hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-4">
                <CalendarDots size={24} className="text-accent-400" />
                <div>
                  <p className="font-bold text-neutral-800">{market.date}</p>
                  <p className="text-neutral-500 text-sm">{market.time}</p>
                </div>
              </div>
              {market.note && (
                <span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">
                  {market.note}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
