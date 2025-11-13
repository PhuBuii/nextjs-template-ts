import { NextRequest, NextResponse } from 'next/server';

const AUTH_SERVER_URL = process.env.API_BASE_URL || 'https://api.example.com';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const res = await fetch(`${AUTH_SERVER_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }

  const data = await res.json();
  const { access_token, refresh_token, user } = data;

  const response = NextResponse.json({ user });

  const isProd = process.env.NODE_ENV === 'production';

  response.cookies.set('access_token', access_token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 15, // 15 minutes
  });

  response.cookies.set('refresh_token', refresh_token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return response;
}
