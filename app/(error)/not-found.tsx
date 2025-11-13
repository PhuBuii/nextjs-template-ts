import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="mb-2 text-3xl font-bold">404</h1>
      <p className="mb-4 text-slate-600">Trang bạn tìm không tồn tại.</p>
      <Link
        href="/"
        className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Về trang chủ
      </Link>
    </div>
  );
}
