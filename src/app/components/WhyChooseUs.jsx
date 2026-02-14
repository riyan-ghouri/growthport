'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  ServerIcon,
  ShieldCheckIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

export default function WhyChooseUs() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    {
      icon: ServerIcon,
      title: 'Wide Range of Services',
      description:
        'Choose from a variety of next-gen social media services tailored to your needs.',
      delay: 100,
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Payments',
      description:
        'Multiple payment options with secure, fast, and reliable transactions.',
      delay: 200,
    },
    {
      icon: ClockIcon,
      title: '24/7 Customer Support',
      description:
        "We're here to help anytime you need assistance or have questions.",
      delay: 300,
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#FFFDF8] to-[#FFFBF5] py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[300px] h-[300px] bg-teal-300/30 rounded-full top-0 left-1/2 transform -translate-x-1/2 blur-[120px]" />
        <div className="absolute w-[200px] h-[200px] bg-amber-100/40 rounded-full bottom-0 right-1/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
            Why Choose Us?
          </h2>
          <p className="text-[#4B5563] text-lg mt-4 max-w-2xl mx-auto">
            Monitor your orders with real-time performance, insights, and service stability.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)]"
              data-aos="fade-up"
              data-aos-delay={feature.delay}
            >
              <div className="flex justify-center items-center mb-5">
                <feature.icon className="h-14 w-14 text-[#035E53] transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1A1A1A] mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
