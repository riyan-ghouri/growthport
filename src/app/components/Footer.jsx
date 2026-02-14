'use client';

import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');

  const validateEmail = (email) => {
    // simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !validateEmail(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      const res = await fetch('/api/email/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Subscription failed');
      } else {
        toast.success('Thank you for subscribing!');
        setEmail('');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <footer className="bg-primary-dark-teal text-light-teal py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center sm:text-left">

        {/* Brand */}
        <div className="border-b-2 pb-2 border-teal-800 sm:border-none">
          <h1 className="text-3xl font-extrabold tracking-wide text-white">
            Growth <span className="text-teal-300">Port</span>
          </h1>
          <p className="text-xs mt-1 tracking-wider text-teal-400 italic">
            GROW YOUR REACH
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Social + Newsletter */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-3">Follow Us</h4>
          <div className="flex justify-center sm:justify-start gap-4 text-xl mb-5">
            <a href="#" className="hover:text-white transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition"><FaInstagram /></a>
          </div>

          <h4 className="text-lg font-semibold text-white mb-2">Subscribe to Newsletter</h4>
          <form
            onSubmit={handleSubmit}
            className="flex  sm:flex-row items-stretch sm:items-center bg-white p-1 rounded-[50px] gap-2 mt-3 w-full max-w-sm mx-auto sm:max-w-none"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full sm:w-[360px] px-3 py-2 rounded-3xl bg-white text-primary-dark-teal placeholder:text-gray-400 text-sm outline-none transition"
            />
            <button
              type="submit"
              className="sm:w-[100px] bg-medium-teal hover:bg-hover text-white px-4 py-2 rounded-3xl text-sm font-semibold transition shadow-md"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-medium-teal pt-6 text-center text-sm text-light-teal px-4">
        &copy; {new Date().getFullYear()} GrowthPort. All rights reserved.
      </div>
    </footer>

  );
}
