"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function SecuritySettingsPage() {
  const router = useRouter();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("token="))
        ?.split("=")[1] || "";

      const res = await fetch("/api/fund/update-details", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          password: newPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Password updated successfully!");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(data.message || "Failed to update password");
      }
    } catch (error) {
      console.error("Password update error:", error);
      toast.error("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="w-full p-4 bg-white rounded-xl shadow-lg">
      <button
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1 text-teal-600 hover:text-teal-900 font-semibold transition-transform active:scale-95 select-none"
        aria-label="Go back"
      >
        <svg
          className="w-5 h-5 stroke-current"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Back
      </button>

      <h1 className="text-2xl font-bold mb-6 text-gray-800">Security Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-1">New Password</label>
          <input
            type={showNewPassword ? "text" : "password"}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-teal-500 pr-10"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={6}
            required
          />
          <button
            type="button"
            onClick={() => setShowNewPassword((prev) => !prev)}
            className="absolute right-3 top-9 text-gray-500 hover:text-teal-600"
            tabIndex={-1}
            aria-label={showNewPassword ? "Hide new password" : "Show new password"}
          >
            {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-1">Confirm New Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-teal-500 pr-10"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength={6}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-3 top-9 text-gray-500 hover:text-teal-600"
            tabIndex={-1}
            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-teal-800 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded transition ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
