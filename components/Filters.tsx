"use client";

import { useMemo, useState } from 'react';
import { Profile } from '@/lib/data';

export type Filters = {
  gender?: string;
  religion?: string;
  minAge?: number;
  maxAge?: number;
  location?: string;
};

export default function Filters({
  profiles,
  onFilter
}: {
  profiles: Profile[];
  onFilter: (filters: Filters) => void;
}) {
  const [gender, setGender] = useState<string>('');
  const [religion, setReligion] = useState<string>('');
  const [minAge, setMinAge] = useState<string>('');
  const [maxAge, setMaxAge] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const religions = useMemo(
    () => Array.from(new Set(profiles.map((p) => p.religion))).sort(),
    [profiles]
  );
  const locations = useMemo(
    () => Array.from(new Set(profiles.map((p) => p.location))).sort(),
    [profiles]
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <select
        value={gender}
        onChange={(e) => {
          const v = e.target.value;
          setGender(v);
          onFilter({ gender: v || undefined, religion, minAge: Number(minAge) || undefined, maxAge: Number(maxAge) || undefined, location: location || undefined });
        }}
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm"
      >
        <option value="">Any Gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        <option value="other">Other</option>
      </select>

      <select
        value={religion}
        onChange={(e) => {
          const v = e.target.value;
          setReligion(v);
          onFilter({ gender: gender || undefined, religion: v || undefined, minAge: Number(minAge) || undefined, maxAge: Number(maxAge) || undefined, location: location || undefined });
        }}
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm"
      >
        <option value="">Any Religion</option>
        {religions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      <input
        type="number"
        min={18}
        max={100}
        value={minAge}
        onChange={(e) => {
          const v = e.target.value;
          setMinAge(v);
          onFilter({ gender: gender || undefined, religion: religion || undefined, minAge: Number(v) || undefined, maxAge: Number(maxAge) || undefined, location: location || undefined });
        }}
        placeholder="Min Age"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm"
      />
      <input
        type="number"
        min={18}
        max={100}
        value={maxAge}
        onChange={(e) => {
          const v = e.target.value;
          setMaxAge(v);
          onFilter({ gender: gender || undefined, religion: religion || undefined, minAge: Number(minAge) || undefined, maxAge: Number(v) || undefined, location: location || undefined });
        }}
        placeholder="Max Age"
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm"
      />

      <select
        value={location}
        onChange={(e) => {
          const v = e.target.value;
          setLocation(v);
          onFilter({ gender: gender || undefined, religion: religion || undefined, minAge: Number(minAge) || undefined, maxAge: Number(maxAge) || undefined, location: v || undefined });
        }}
        className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm"
      >
        <option value="">Any Location</option>
        {locations.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>
    </div>
  );
}
