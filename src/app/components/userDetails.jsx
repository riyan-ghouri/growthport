// src/app/components/userDetails.jsx
"use client";

import { useEffect, useState } from "react";

export function useUserDetails() {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUserDetails() {
      try {
        const res = await fetch("/api/auth/userDetails");
        const data = await res.json();

        if (res.ok) {
          setUserDetails(data.user); // Adjust if your response format is different
        } else {
          console.error("Failed to fetch user details:", data.message);
        }
      } catch (err) {
        console.error("Error fetching user details:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUserDetails();
  }, []);

  return { userDetails, loading }; // ✅ Corrected: returned variable matches what Sidebar expects
}
