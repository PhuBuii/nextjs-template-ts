import { API_BASE_URL } from '@/lib/constants';
import { NextRequest, NextResponse } from 'next/server';

const AUTH_SERVER_URL = API_BASE_URL || 'https://api.example.com';

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get('refresh_token')?.value;

  if (!refreshToken) {
    return NextResponse.json({ message: 'No refresh token' }, { status: 401 });
  }

  const res = await fetch(`${AUTH_SERVER_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!res.ok) {
    const response = NextResponse.json({ message: 'Refresh failed' }, { status: 401 });
    response.cookies.set('access_token', '', { path: '/', maxAge: 0 });
    response.cookies.set('refresh_token', '', { path: '/', maxAge: 0 });
    return response;
  }

  const data = await res.json();
  const { access_token, refresh_token } = data;

  const response = NextResponse.json({ ok: true });

  const isProd = process.env.NODE_ENV === 'production';

  response.cookies.set('access_token', access_token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 15,
  });

  if (refresh_token) {
    response.cookies.set('refresh_token', refresh_token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return response;
}
