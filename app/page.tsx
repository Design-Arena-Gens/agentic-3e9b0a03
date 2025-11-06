import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="py-16">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">Matrimony reimagined</span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            MatchNest ? Where meaningful connections begin
          </h1>
          <p className="text-lg text-gray-600">
            Discover compatible profiles curated with thoughtful details. Browse, filter, and connect with confidence.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/profiles" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700">
              Browse Profiles
            </Link>
            <Link href="/signup" className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50">
              Create Your Profile
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-gray-600 sm:grid-cols-3">
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-500"/>Verified details</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-500"/>Advanced filters</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-500"/>Modern, clean design</li>
          </ul>
        </div>
        <div className="relative h-80 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-white to-brand-200 shadow-sm lg:h-full">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-2 p-4 opacity-90">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="rounded-lg bg-white/70 shadow-sm" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
