"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Bell, User, Lock, Info } from "lucide-react";
import { CreditCard } from "lucide-react";
import Loading from "../components/Loading"; // Assuming you have a Loading component

const settingsOptions = [
  { title: "Profile", icon: <User className="w-5 h-5" />, path: "/settings/profile" },
  { title: "Transactions", icon: <CreditCard className="w-5 h-5" />, path: "/settings/transactions" },
  { title: "Security", icon: <Lock className="w-5 h-5" />, path: "/settings/security" },
  { title: "About", icon: <Info className="w-5 h-5" />, path: "/settings/about" },
];

export default function SettingsHomePage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay, e.g., fetching data or initial render
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredOptions = settingsOptions.filter(option =>
    option.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      
        <Loading />
      
    );
  }

  return (
    <div className="w-full h-full rounded-lg bg-white p-4 ">
      <h1 className="text-teal-700 text-lg font-semibold mb-2">Settings</h1>

      <input
        type="text"
        placeholder="Search for a settings..."
        className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-4">
        {filteredOptions.map((option, index) => (
          <div
            key={index}
            onClick={() => router.push(option.path)}
            className="flex items-center p-3 bg-white border rounded-lg shadow-sm cursor-pointer hover:bg-gray-100"
          >
            <div className="text-teal-600 mr-3">{option.icon}</div>
            <span className="text-gray-800 font-medium">{option.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
