"use client";

import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import heroImg from "../../../public/hero.png";

export default function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-br from-white via-[#F0FDF9] to-[#D1FAE5] py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-teal-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-teal-200 rounded-full opacity-10 blur-2xl animate-spin-slow"></div>

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center px-4 sm:px-6 gap-16 relative z-10">
        {/* Left Text Content */}
        <div className="flex-1 text-center lg:text-left" data-aos="fade-right">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            The #1 <span className="text-teal-600 underline decoration-wavy">SMM PANEL</span>
          </h1>
          <p
            data-aos="fade-right"
            data-aos-delay="200"
            className="text-gray-700 mb-8 text-base sm:text-lg max-w-lg mx-auto lg:mx-0"
          >
            Boost your social media presence with next-level tools, lightning-fast performance, and real results.
          </p>
          <button
            onClick={() => window.location.href = "/register"}
            type="button"
            data-aos="fade-up"
            data-aos-delay="400"
            className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-600 hover:to-teal-800 text-white px-8 py-3.5 rounded-full font-semibold text-lg shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            🚀 Get Started
          </button>
        </div>

        {/* Right Image Content */}
        <div
          className="flex-1 w-full flex justify-center relative bg-white shadow-2xl rounded-3xl h-[250px] sm:h-[320px] md:h-[400px] p-4"
          data-aos="zoom-in"
        >
          <Image
            src={heroImg}
            alt="Character Holding Phone"
            className="h-full object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
