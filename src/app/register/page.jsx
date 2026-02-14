"use client";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";


export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
    const router = useRouter();
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  if (!acceptTerms) {
    toast.error("You must accept the terms");
    return;
  }

  try {
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      toast.error(data.error || "Registration failed");
      return;
    }

    toast.success(data.response || "Registered successfully!");
    router.push("/login");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setAcceptTerms(false);
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong");
    setLoading(false);
  }
};


  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="bg-background-cream rounded-xl shadow-lg max-w-sm w-full">
        <div className="bg-primary-dark-teal rounded-t-xl py-4 text-center">
          <h1 className="text-white text-2xl font-semibold">GROWTH PORT</h1>
        </div>

        <div className="p-6 text-center">
          <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-medium-teal flex items-center justify-center">
            <img
              src="/man.jpg"
              alt="Avatar"
              className="w-[94px] h-[94px] rounded-full"
            />
          </div>

          <h2 className="text-primary-dark-teal text-3xl font-bold mb-6">
            Register
          </h2>

          <form className="text-left space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-text-dark-charcoal mb-1 font-medium"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-md border border-light-teal px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                placeholder="Your full name"
                required
              />
            </div>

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
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-md border border-light-teal px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                placeholder="you@example.com"
                required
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
                  placeholder="Your password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-md border border-light-teal px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-primary-dark-teal"
                >
                  {showPassword ? (
                    // Eye open icon (using SVG)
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
                    // Eye closed icon (using SVG)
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

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-text-dark-charcoal mb-1 font-medium"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full rounded-md border border-light-teal px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-dark-teal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-primary-dark-teal"
                >
                   {showConfirmPassword ? (
                    // Eye open icon (using SVG)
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
                    // Eye closed icon (using SVG)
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

            <div className="flex items-center space-x-2 text-primary-dark-teal font-medium text-sm">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={() => setAcceptTerms(!acceptTerms)}
                className="w-5 h-5"
                id="terms"
              />
              <label htmlFor="terms">
                I accept the{" "}
                <a
                  href="#"
                  className="underline hover:text-medium-teal"
                  onClick={(e) => e.preventDefault()}
                >
                  terms and conditions
                </a>
              </label>
            </div>


            <button
              type="submit"
              disabled={!acceptTerms || loading}
              className={`w-full py-3 rounded-md font-semibold text-lg text-white transition ${
                acceptTerms
                  ? "bg-primary-dark-teal hover:bg-medium-teal"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? "Registering..." : "Register"}
            </button>
            <p className="mt-4 text-center text-primary-dark-teal font-medium">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="text-medium-teal underline hover:text-primary-dark-teal"
              >
                Login
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
