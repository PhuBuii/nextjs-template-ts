import Link from 'next/link';

export default function RootPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="mt-3 h-1 w-3 p-3 text-3xl font-bold">Next Template</h1>
      <Link
        href="/login"
        className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Go to Login
      </Link>
    </main>
  );
}
