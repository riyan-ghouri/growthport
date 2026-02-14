"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation"; // Import usePathname to get the current route
import { toast } from "react-hot-toast"; // Import react-hot-toast

export function useCheckRole() {
  const router = useRouter();
  const pathname = usePathname(); // Get the current path

  useEffect(() => {
    async function fetchUserRole() {
      try {
        const res = await fetch("/api/auth/userDetails");
        const data = await res.json();

        if (res.ok) {
          if (data.user?.role === "admin") {
            // If the user is an admin, show success toast and redirect to admin page
           
              toast.success("You are an Admin!");
              router.push("/admin");
          
          } else if (data.user?.role === "user") {
            // If the user is a regular user, show message and redirect to dashboard only when trying to go to /admin
            if (pathname.startsWith("/admin")) {
              toast.error("You are a User.");
              router.push("/dashboard");
            }
          }
        } else {
          console.error("Failed to fetch user details:", data.message);
        }
      } catch (err) {
        console.error("Error fetching user details:", err);
      }
    }

    fetchUserRole();
  }, [router, pathname]); // Adding pathname as a dependency to track changes in the URL

  return; // No need to return anything, this hook handles the redirection
}
