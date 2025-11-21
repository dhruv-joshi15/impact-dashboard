import React from "react";

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-60 bg-white shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6">Dashboard</h2>

        <nav className="space-y-3">
          <a className="block text-gray-700 hover:text-black">Overview</a>
          <a className="block text-gray-700 hover:text-black">Impact</a>
          <a className="block text-gray-700 hover:text-black">Velocity</a>
          <a className="block text-gray-700 hover:text-black">Workload</a>
          <a className="block text-gray-700 hover:text-black">Visibility</a>
        </nav>
      </aside>

      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}
