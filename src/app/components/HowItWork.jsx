'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Image from 'next/image';

export default function HowItWork() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const steps = [
    {
      title: 'Register',
      icon: '/register.jpg',
      description: 'Create your free account in just a few seconds.',
      aos: 'fade-right',
    },
    {
      title: 'Add Funds',
      icon: '/fund.png',
      description: 'Top up your account securely to place orders.',
      aos: 'zoom-in-up',
    },
    {
      title: 'Place Order',
      icon: '/order.png',
      description: 'Choose a service and submit your order easily.',
      aos: 'fade-left',
    },
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-gray-100 py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Floating Glow Background (optional) */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-teal-200 opacity-10 blur-3xl rounded-full z-0" />

        {/* Title */}
        <div className="relative z-10 text-center mb-16" data-aos="fade-down">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-teal-500 to-emerald-400 text-transparent bg-clip-text tracking-tight">
            How It Works
          </h2>
          <p className="text-[#4B5563] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Our process is simple, powerful, and built to impress.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 relative z-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative flex flex-col justify-between items-center text-center px-5 py-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition duration-500 border border-gray-200 hover:border-transparent hover:bg-gradient-to-br from-white to-teal-50"
              data-aos={step.aos}
              data-aos-delay={index * 150}
            >
              <div className="flex justify-center mb-6 ">
                <div className="bg-white p-3 group-hover:scale-110">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={80}
                    height={80}
                    
                  />
                </div>
              </div>
              <span>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 ">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 group-hover:text-gray-700 ">
                {step.description}
              </p>
              </span>
              <div className="absolute inset-0 rounded-3xl z-[-1] group-hover:shadow-[0_0_25px_2px_rgba(13,148,136,0.3)] transition duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
