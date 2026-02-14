"use client";

import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="w-full p-4 bg-white rounded-xl shadow-lg">
      <button
        onClick={() => router.back()}
        className="mb-4 text-teal-600 hover:text-teal-800 font-semibold text-xl"
        aria-label="Go back"
      >
        &lt; Back
      </button>

      <h1 className="text-2xl font-bold mb-6 text-teal-800">About</h1>

      <p className="text-gray-700 leading-relaxed">
        Welcome to our app! This page contains information about our mission, values, and the team behind the project. 
        We are dedicated to providing the best user experience and continuously improving our features.
      </p>

      <p className="mt-4 text-gray-700 leading-relaxed">
        If you have any questions or feedback, feel free to reach out through our contact page or support channels.
      </p>
    </div>
  );
}
