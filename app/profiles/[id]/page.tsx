import { getProfileById } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ProfileDetail({ params }: { params: { id: string } }) {
  const profile = await getProfileById(params.id);
  if (!profile) return notFound();

  return (
    <main className="py-10">
      <Link href="/profiles" className="text-sm text-brand-700 hover:underline">? Back to profiles</Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="h-64 w-full rounded-xl bg-gradient-to-br from-brand-200 to-brand-50" />
          <div className="mt-6 space-y-4">
            <h1 className="text-3xl font-bold">{profile.name}</h1>
            <p className="text-gray-700">{profile.bio}</p>
            <div className="grid grid-cols-2 gap-4 rounded-xl border border-gray-200 bg-white p-4">
              <Info label="Age" value={`${profile.age}`} />
              <Info label="Gender" value={profile.gender} />
              <Info label="Location" value={profile.location} />
              <Info label="Religion" value={profile.religion} />
              <Info label="Education" value={profile.education} />
              <Info label="Profession" value={profile.profession} />
            </div>
            <div>
              <h2 className="mb-2 text-lg font-semibold">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((i) => (
                  <span key={i} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">{i}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <h3 className="mb-2 text-lg font-semibold">Express Interest</h3>
            <p className="text-sm text-gray-600">Sign up to send interest and connect.</p>
            <Link href="/signup" className="mt-3 inline-block rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">Create your profile</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
      <div className="text-gray-900">{value}</div>
    </div>
  );
}
