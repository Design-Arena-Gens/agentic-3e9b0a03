import Link from 'next/link';
import { Profile } from '@/lib/data';

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="h-44 w-full bg-gradient-to-br from-brand-200 to-brand-50" />
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{profile.name}</h3>
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">{profile.age} yrs</span>
        </div>
        <p className="text-sm text-gray-600">
          {profile.location} ? {profile.profession}
        </p>
        <p className="line-clamp-2 text-sm text-gray-700">{profile.bio}</p>
        <div className="pt-2">
          <Link href={`/profiles/${profile.id}`} className="inline-block rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            View profile
          </Link>
        </div>
      </div>
    </div>
  );
}
