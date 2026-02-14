"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUserDetails } from "@/app/components/userDetails";
import Loading from "../../../components/Loading";

export default function UploadDetails() {
  const { id } = useParams();
  const [upload, setUpload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const { userDetails } = useUserDetails();

  useEffect(() => {
    if (!id) return;
    const fetchUpload = async () => {
      try {
        const res = await fetch(`/api/screenshot/return/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              document.cookie
                .split("; ")
                .find((row) => row.startsWith("token="))
                ?.split("=")[1] || ""
            }`,
          },
        });
        const data = await res.json();

        if (res.ok) {
          setUpload(data.upload);
        } else {
          console.error("Fetch failed:", data.error);
        }
      } catch (err) {
        console.error("Error fetching upload:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUpload();
  }, [id]);

  if (loading) return <Loading />;

  if (!upload)
    return (
      <div className="p-8 max-w-lg mx-auto text-center text-red-500 font-semibold select-none">
        Upload not found.
      </div>
    );

  return (
    <>
      {/* Main Content */}
      <div className="w-full p-6 bg-gradient-to-tr from-white to-teal-50 rounded-2xl shadow-xl border-2 border-teal-700">
        <button
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-1 text-teal-600 hover:text-teal-900 font-semibold transition-transform active:scale-95 select-none"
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

        <h1 className="text-2xl font-extrabold mb-5 text-gray-900 tracking-tight select-none">
          Transaction Details
        </h1>

        <div className="flex w-full items-center justify-around">
          <div
            onClick={() => setIsModalOpen(true)}
            className="w-56 h-56 p-1 rounded-xl overflow-hidden shadow-lg mb-10 border-2 border-teal-800 cursor-pointer"
            title="Click to view full image"
          >
            <img
              src={upload.url}
              alt="Uploaded proof"
              className="object-fill rounded-lg w-full h-full transition-transform duration-300"
              loading="lazy"
            />
          </div>

          <dl className="grid grid-cols-1 gap-y-5 gap-x-5 text-teal-800 text-lg">
            <div className="flex justify-between gap-20 border-b border-gray-200 pb-3">
              <dt className="font-semibold">User Name:</dt>
              <dd className="truncate max-w-[70%]">{userDetails?.name}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <dt className="font-semibold">Amount:</dt>
              <dd className="text-teal-700 font-semibold">Rs {upload.balance}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <dt className="font-semibold">Method:</dt>
              <dd>{upload.method || "N/A"}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <dt className="font-semibold">Status:</dt>
              <dd
                className={`font-semibold uppercase ${
                  upload.status === "approved"
                    ? "text-green-600"
                    : upload.status === "rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {upload.status || "N/A"}
              </dd>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <dt className="font-semibold">Uploaded At:</dt>
              <dd>{new Date(upload.createdAt).toLocaleString()}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Image Popup Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center cursor-zoom-out"
        >
          <img
            src={upload.url}
            alt="Full Size"
            className="w-[500px] h-[500px] rounded-lg shadow-lg"
          />
        </div>
      )}
    </>
  );
}
