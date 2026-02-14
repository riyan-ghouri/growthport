"use client";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);

        // Assuming your token is in data.token
        if (data.token) {
  // Set cookie (expires in 1 day)
  document.cookie = `token=${data.token}; path=/; max-age=${24 * 60 * 60}; Secure; SameSite=Strict`;
}


        // Clear inputs
        setEmail("");
        setPassword("");

        // Redirect after a short delay
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }

    setLoading(false);
  }

  return (
    <>
      <Toaster position="top-right" />
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
        style={{ backgroundImage: "url('/background.jpg')" }}
      >
        <div className="bg-background-cream rounded-xl shadow-lg max-w-sm w-full">
          {/* Header */}
          <div className="bg-primary-dark-teal rounded-t-xl py-4 text-center">
            <h1 className="text-white text-2xl font-semibold">GROWTH PORT</h1>
          </div>

          {/* Content */}
          <div className="p-6 text-center">
            {/* Avatar */}
            <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-medium-teal flex items-center justify-center">
              <img
                src="/man.jpg"
                alt="Avatar"
                className="w-[94px] h-[94px] rounded-full"
              />
            </div>

            {/* Login Title */}
            <h2 className="text-primary-dark-teal text-3xl font-bold mb-6">
              Login
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="text-left space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-text-dark-charcoal mb-1 font-medium"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-md border border-light-teal px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-text-dark-charcoal mb-1 font-medium"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className="w-full rounded-md border border-light-teal px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-primary-dark-teal"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.223-3.633m2.25-2.25A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.05 10.05 0 01-1.277 2.488M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3l18 18"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot Password */}
              <div className="flex items-center justify-between text-primary-dark-teal font-medium text-sm">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="w-5 h-5 rounded border-primary-dark-teal bg-primary-dark-teal checked:bg-primary-dark-teal checked:border-primary-dark-teal"
                  />
                  <span>Remember me</span>
                </label>

                <a
                  href="#"
                  className="hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  Forgot password?
                </a>
              </div>

              {/* Log in Button */}
              {/* Log in Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-dark-teal text-white py-3 rounded-md font-semibold text-lg hover:bg-medium-teal transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Log in"}
              </button>

              {/* Register Link */}
              <p className="mt-4 text-center text-primary-dark-teal font-medium">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => router.push("/register")}
                  className="text-medium-teal underline hover:text-primary-dark-teal"
                >
                  Register
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
