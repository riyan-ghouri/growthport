// app/not-found.jsx
"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white px-4 text-center">
      <h1 className="text-6xl font-extrabold text-teal-700 mb-4">404</h1>
      <p className="text-2xl text-gray-700 mb-6">Page Not Found</p>

      <Link
        href="/dashboard"
        className="inline-block px-6 py-3 bg-teal-800 text-white rounded-md shadow hover:bg-blue-700 transition"
      >
        Go back home
      </Link>
    </div>
  );
}
