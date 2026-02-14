"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Loading from "../components/Loading";

export default function FundHistory() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUploads = async () => {
      try {
        const res = await fetch("/api/screenshot/return");
        const data = await res.json();

        if (res.ok) {
          setUploads(data.uploads || []);
        } else {
          console.error("Fetch failed:", data.error);
        }
      } catch (err) {
        console.error("Error fetching uploads:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUploads();
  }, []);

  if (loading) return <Loading />;

  const handleRowClick = (id) => {
    router.push(`/settings/transactions/${id}`);
  };

  return (
    <div className="w-full bg-white rounded-lg p-4">
      {/* Back Button */}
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
          </svg> Back
      </button>

      <h2 className="text-2xl font-semibold text-teal-700 mb-4">All Transactions</h2>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white text-sm text-left">
          <thead className="bg-teal-700 text-white">
            <tr>
              <th className="px-4 py-2">Image</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Method</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence>
              {uploads.length > 0 ? (
                uploads.map((upload) => (
                  <motion.tr
                    key={upload._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleRowClick(upload._id)}
                  >
                    <td className="px-4 py-2">
                      <img
                        src={upload.url}
                        alt="Uploaded proof"
                        className="w-10 h-10 object-fill rounded shadow"
                      />
                    </td>
                    <td className="px-4 py-2 text-green-700 font-semibold">
                      Rs {upload.balance || "N/A"}
                    </td>
                    <td className="px-4 py-2 text-green-700 font-semibold">
                      {upload.method || "N/A"}
                    </td>
                    <td className="px-4 py-2 uppercase text-gray-500">
                      {upload.status || "N/A"}
                    </td>
                  </motion.tr>
                ))
              ) : (
                <motion.tr
                  key="no-data"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <td
                    colSpan="4"
                    className="text-center py-6 text-gray-500 font-medium"
                  >
                    No transactions found.
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
