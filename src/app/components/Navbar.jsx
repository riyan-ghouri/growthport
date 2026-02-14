'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-[#0a4b43] text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          GrowthPort
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/login">Dashboard</Link>
          <Link href="/services">Services</Link>
          <Link href="/login">Add Funds</Link>
          <Link href="/login">Settings</Link>
          <Link href="/register">Sign Up</Link>
          <Link href="/login">Log In</Link>
        </nav>
      </div>
    </header>
  );
}
