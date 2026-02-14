"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaTools, FaCog, FaBox } from "react-icons/fa";
import { RiDashboardLine } from 'react-icons/ri';
import { MdAttachMoney } from "react-icons/md";
import { useUserDetails } from "./userDetails";

export default function Sidebar() {
  const pathname = usePathname();
  const { userDetails, loading } = useUserDetails();

  // Fallback dummy data
  const fallbackUser = {
    name: "John Doe",
    role: "User",
    avatar: "/man.jpg"
  };

  const user = {
    name: userDetails?.name || fallbackUser.name,
    role: userDetails?.role || fallbackUser.role,
    avatar: userDetails?.avatar || fallbackUser.avatar,
    varified: userDetails?.varified || false
  };

  const navLinks = [
    { href: "/dashboard", icon: <RiDashboardLine />, label: "Dashboard" },
    { href: "/new-order", icon: <FaBox />, label: "New Order" },
    { href: "/services", icon: <FaTools />, label: "Service" },
    { href: "/add-fund", icon: <MdAttachMoney />, label: "Add Fund" },
    { href: "/settings", icon: <FaCog />, label: "Settings" },
  ];

  return (
    <aside className="w-64 h-screen bg-primary-dark-teal text-white flex flex-col p-5">
      {/* Logo */}
      <div className="mb-5 border-b-2 pb-1 border-teal-800">
        <h1 className="text-3xl font-extrabold tracking-wide text-white">
          Growth <span className="text-teal-300">Port</span>
        </h1>
        <p className="text-xs mt-1 tracking-wider text-teal-400 italic">
          GROW YOUR REACH
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-2">
          {navLinks.map(({ href, icon, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-3 p-2 rounded-lg text-lg transition ${
                  pathname === href ? "bg-hover" : "hover:bg-hover"
                }`}
              >
                {icon}
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Profile Section */}
      <Link
        href="/settings/profile"
        className={`flex items-center gap-3 pt-6 border-t border-teal-800 mt-auto p-2 rounded-lg transition ${
          pathname === "/settings/profile" ? "bg-hover font-semibold" : "hover:bg-hover"
        }`}
      >
        <div className="relative w-12 h-12">
            <img
              src="/man.jpg"
              alt="Profile"
              className="w-15 h-15 rounded-full object-cover border border-gray-300"
            />
            {user.varified && (
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}
          </div>
        <div>
          {/* Show skeleton if loading */}
          {loading ? (
            <>
              <div className="h-5 w-24 bg-hover rounded animate-pulse mb-1"></div>
              <div className="h-4 w-16 bg-hover rounded animate-pulse"></div>
            </>
          ) : (
            <>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-teal-300">{user.role}</p>
            </>
          )}
        </div>
      </Link>
    </aside>
  );
}
