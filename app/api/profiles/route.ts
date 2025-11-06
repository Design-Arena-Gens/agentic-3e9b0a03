import { NextRequest, NextResponse } from 'next/server';
import { addProfile, getProfiles } from '@/lib/data';

export async function GET() {
  const data = await getProfiles();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || !body.name || !body.gender || !body.age) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }
    const created = await addProfile({
      name: String(body.name),
      gender: body.gender,
      age: Number(body.age),
      religion: String(body.religion || ''),
      location: String(body.location || ''),
      education: String(body.education || ''),
      profession: String(body.profession || ''),
      bio: String(body.bio || ''),
      interests: Array.isArray(body.interests)
        ? body.interests.map((x: unknown) => String(x))
        : String(body.interests || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
    });
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
