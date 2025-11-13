'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded bg-white p-6 shadow">
          <h2 className="mb-2 text-xl font-semibold">Đã có lỗi xảy ra</h2>
          <p className="mb-4 text-sm text-slate-600">
            {error?.message || 'Something went wrong.'}
          </p>
          <button
            onClick={() => reset()}
            className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Thử lại
          </button>
        </div>
      </body>
    </html>
  );
}
