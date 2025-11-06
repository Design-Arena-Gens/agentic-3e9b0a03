"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setSubmitting(true);
    setError(null);
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          gender: payload.gender,
          age: Number(payload.age),
          location: payload.location,
          religion: payload.religion,
          education: payload.education,
          profession: payload.profession,
          bio: payload.bio,
          interests: String(payload.interests || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        })
      });
      if (!res.ok) throw new Error('Failed to create profile');
      const created = await res.json();
      router.push(`/profiles/${created.id}`);
    } catch (e: any) {
      setError(e.message ?? 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="py-10">
      <h1 className="mb-6 text-2xl font-bold">Create Your Profile</h1>
      <form action={onSubmit} className="grid max-w-2xl gap-4 rounded-xl border border-gray-200 bg-white p-6">
        {error && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <div className="grid gap-1">
          <label className="text-sm font-medium">Full Name</label>
          <input name="name" required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Gender</label>
          <select name="gender" required className="rounded-md border border-gray-300 p-2">
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Age</label>
          <input name="age" type="number" min={18} max={100} required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Location</label>
          <input name="location" required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Religion</label>
          <input name="religion" required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Education</label>
          <input name="education" required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Profession</label>
          <input name="profession" required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Short Bio</label>
          <textarea name="bio" rows={4} required className="rounded-md border border-gray-300 p-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Interests (comma separated)</label>
          <input name="interests" placeholder="music, travel, reading" className="rounded-md border border-gray-300 p-2" />
        </div>
        <button disabled={submitting} className="mt-2 rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
          {submitting ? 'Creating?' : 'Create Profile'}
        </button>
      </form>
    </main>
  );
}
