import { API_BASE_URL } from '@/lib/constants';
import { NextRequest, NextResponse } from 'next/server';

const AUTH_SERVER_URL = API_BASE_URL || 'https://api.example.com';

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value;

  if (!accessToken) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const res = await fetch(`${AUTH_SERVER_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    return NextResponse.json({ user: null }, { status: res.status });
  }

  const data = await res.json();
  const user = (data as any).user ?? data;

  return NextResponse.json({ user }, { status: 200 });
}
