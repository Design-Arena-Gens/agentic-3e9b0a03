import ProfileCard from '@/components/ProfileCard';
import Filters, { type Filters as FiltersType } from '@/components/Filters';
import { getProfiles } from '@/lib/data';
'use server';

export default async function ProfilesPage() {
  const profiles = await getProfiles();

  return (
    <main className="py-10">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Browse Profiles</h1>
          <p className="text-sm text-gray-600">Filter by preferences to find compatible matches.</p>
        </div>
      </header>

      <FiltersWrapper initialProfiles={profiles} />
    </main>
  );
}

function applyFilters(list: Awaited<ReturnType<typeof getProfiles>>, f: FiltersType) {
  return list.filter((p) => {
    if (f.gender && p.gender !== f.gender) return false;
    if (f.religion && p.religion !== f.religion) return false;
    if (typeof f.minAge === 'number' && p.age < f.minAge) return false;
    if (typeof f.maxAge === 'number' && p.age > f.maxAge) return false;
    if (f.location && p.location !== f.location) return false;
    return true;
  });
}

function FiltersWrapper({ initialProfiles }: { initialProfiles: Awaited<ReturnType<typeof getProfiles>> }) {
  // Client boundary by including a client child
  // We'll pass initial data to client filters
  return (
    <ClientFilters initialProfiles={initialProfiles} />
  );
}

'use client';
import { useMemo, useState } from 'react';

function ClientFilters({ initialProfiles }: { initialProfiles: Awaited<ReturnType<typeof getProfiles>> }) {
  const [filters, setFilters] = useState<FiltersType>({});

  const filtered = useMemo(() => applyFilters(initialProfiles, filters), [initialProfiles, filters]);

  return (
    <div className="space-y-6">
      <Filters profiles={initialProfiles} onFilter={setFilters} />
      {filtered.length === 0 ? (
        <p className="rounded-md border border-dashed border-gray-300 p-6 text-center text-gray-600">No profiles match your filters. Try broadening your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProfileCard key={p.id} profile={p} />
          ))}
        </div>
      )}
    </div>
  );
}
