'use client';

import { useAuth } from '../../../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Dashboard</h1>
      <p className="text-slate-600">
        Đây là trang protected, chỉ user đã login mới vào được.
      </p>

      {user && (
        <div className="mt-4 rounded border bg-white p-4 text-sm">
          <p className="font-semibold">Current user:</p>
          <pre className="mt-2 overflow-x-auto text-xs">
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
