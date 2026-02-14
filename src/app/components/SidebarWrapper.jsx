"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FaBars } from "react-icons/fa";
import { toast } from "react-hot-toast"; // Import react-hot-toast

// Import admin sidebar and regular dashboard sidebar
import AdminSidebar from "../admin/components/Sidebar";
import DashboardSidebar from "../components/Sidebar";

export default function SidebarWrapper({ children }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname(); // Get current pathname

  // Fetch the user's role
  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const res = await fetch("/api/auth/userDetails");
        const data = await res.json();

        if (res.ok && data.user?.role) {
          setRole(data.user.role); // Set the role (admin or user)
        } else {
          // If there's an issue fetching user data, redirect them
          toast.error("Failed to fetch user details.");
          router.push("/dashboard");
        }
      } catch (err) {
        console.error("Error fetching user role:", err);
        router.push("/dashboard"); // Redirect to dashboard if there's an error
      } finally {
        setLoading(false);
      }
    };

    fetchUserRole();
  }, [router]);

  // Check if pathname starts with '/admin'
  const isAdminRoute = pathname.startsWith("/admin");

  // Handle mobile sidebar toggle
  const toggleSidebar = () => setOpen(!open);

  // Redirect non-admin users trying to access /admin route
  if (!loading && role !== "admin" && isAdminRoute) {
    toast.error("You are not authorized to access this page.");
    router.push("/dashboard");
  }

  // Sidebar should be shown for admin routes or dashboard routes
  const shouldShowSidebar = isAdminRoute && role === "admin";

  return (
    <div className="flex">
      {/* Mobile Top Bar */}
      {(isAdminRoute || !isAdminRoute) && (
        <div className="md:hidden fixed top-0 left-0 right-0 bg-primary-dark-teal text-white flex items-center justify-between px-4 py-3 z-50">
          <h1 className="text-xl font-bold">
            Growth <span className="text-teal-300">Port</span>
          </h1>
          <button onClick={toggleSidebar}>
            <FaBars className="text-2xl" />
          </button>
        </div>
      )}

      {/* Sidebar for Admin */}
      {isAdminRoute && role === "admin" && (
        <div
          className={`fixed top-0 left-0 h-full z-40 transform transition-transform duration-300 md:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          } md:relative md:flex`}
        >
          <AdminSidebar />
        </div>
      )}

      {/* Sidebar for Dashboard (non-admin routes) */}
      {!isAdminRoute && (
        <div
          className={`fixed top-0 left-0 h-full z-40 transform transition-transform duration-300 md:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          } md:relative md:flex`}
        >
          <DashboardSidebar />
        </div>
      )}

      {/* Overlay */}
      {(isAdminRoute || !isAdminRoute) && open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className={`${(isAdminRoute || !isAdminRoute) ? "mt-16 md:mt-0" : ""} flex-1`}>
        {children}
      </main>
    </div>
  );
}
