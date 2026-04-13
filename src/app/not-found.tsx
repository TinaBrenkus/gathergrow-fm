import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-neutral-800 mb-3">
          Page not found
        </h1>
        <p className="text-neutral-500 mb-6">
          This page doesn&apos;t exist — but there&apos;s plenty to explore.
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-primary-800 text-white rounded-lg font-medium hover:bg-primary-900 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
