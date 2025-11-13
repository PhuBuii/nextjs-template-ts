'use client';

export default function Navbar({ onLogout }: { onLogout?: () => void }) {
  return (
    <div className="flex h-12 w-full items-center justify-between border-b bg-white px-4 text-sm">
      <span className="font-medium text-slate-700">Dashboard</span>
      {onLogout && (
        <button
          onClick={onLogout}
          className="rounded bg-slate-900 px-3 py-1 text-xs font-medium text-white"
        >
          Logout
        </button>
      )}
    </div>
  );
}
