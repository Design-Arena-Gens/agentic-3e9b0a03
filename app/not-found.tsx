import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center">
      <div className="text-center">
        <h1 className="mb-2 text-3xl font-bold">Profile not found</h1>
        <p className="text-gray-600">The profile you are looking for doesn\'t exist.</p>
        <Link href="/profiles" className="mt-4 inline-block rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">Browse Profiles</Link>
      </div>
    </main>
  );
}
