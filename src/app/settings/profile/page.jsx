"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useUserDetails } from "../../components/userDetails";
import Loading from "../../components/Loading";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { userDetails: userFromHook, loading } = useUserDetails();
  const [user, setUser] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [verifying, setVerifying] = useState(false);
   const router = useRouter();

  useEffect(() => {
    if (userFromHook) setUser(userFromHook);
  }, [userFromHook]);

  const sendOtp = async () => {
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to send OTP");
      }

      setOtpSent(true);
      toast.success("OTP sent to email");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const verifyOtp = async () => {
    setVerifying(true);
    try {
      const res = await fetch("/api/auth/all-otp");
      const data = await res.json();

      const matchedOtp = data.otps.find(
        (item) => item.email === user.email && item.otp === otp
      );

      if (!matchedOtp) throw new Error("Invalid OTP");

      const verifyRes = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });

      if (!verifyRes.ok) {
        const errorData = await verifyRes.json();
        throw new Error(errorData.message || "Verification failed");
      }

      setUser({ ...user, varified: true });
      toast.success("Email verified");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setVerifying(false);
    }
  };

  if (loading || !user) {
    return (
      <Loading/>
      
    );
  }

  return (
    <div className="h-[95vh] overflow-y-auto bg-gray-50">
      <div className="w-xl bg-white shadow-md p-6 rounded-lg">
        <button
        onClick={() => router.back()}
        className="mb-4 text-teal-600 flex gap-1 items-center hover:text-teal-800 font-semibold"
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
        <div className="flex items-center mb-6">
          <div className="relative w-20 h-20 mr-4">
            <img
              src="/man.jpg"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border border-gray-300"
            />
            {user.varified && (
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white">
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
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
        </div>

        <div className="space-y-4 text-gray-700">
          <div>
            <label className="block mb-1 text-[20px] font-serif text-teal-700">
              Full Name
            </label>
            <input
              type="text"
              value={user.name}
              readOnly
              className="w-full p-2 outline-none border rounded bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 text-[20px] font-serif text-teal-700">
              Email
            </label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full p-2 outline-none border rounded bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 text-[20px] font-serif text-teal-700">
              Role
            </label>
            <input
              type="text"
              value={user.role}
              readOnly
              className="w-full p-2 outline-none border rounded bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 text-[20px] font-serif text-teal-700">
              Balance
            </label>
            <input
              type="text"
              value={'Rs:' + user.balance.toFixed(0)}
              readOnly
              className="w-full p-2 outline-none border rounded bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 text-[20px] font-serif text-teal-700">
              Verified
            </label>
            <input
              type="text"
              value={user.varified ? "Yes ✅" : "No ❌"}
              readOnly
              className="w-full p-2 outline-none border rounded bg-gray-100"
            />
          </div>

          <div className="mt-8 pt-4 border-t border-gray-300">
            <p className="font-semibold mb-3 text-gray-800">
              📧 Email Verification
            </p>

            {user.varified ? (
              <p className="text-green-600 font-medium">Verified ✅</p>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-600">
                    Email
                  </label>
                  <input
                    type="text"
                    value={user.email}
                    readOnly
                    className="w-full p-2 border rounded bg-gray-100 text-gray-500"
                  />
                </div>

                {!otpSent && (
                  <button
                    onClick={sendOtp}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Send OTP
                  </button>
                )}

                {otpSent && (
                  <>
                    <div>
                      <label className="block mb-1 text-sm font-medium text-gray-600">
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <button
                      onClick={verifyOtp}
                      disabled={verifying}
                      className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition disabled:opacity-60"
                    >
                      {verifying ? "Verifying..." : "Verify OTP"}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
