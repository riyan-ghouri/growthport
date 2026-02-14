import Hero from './components/Hero';
import Navbar from './components/Navbar';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWork from './components/HowItWork';
import Footer from './components/Footer';
import React from 'react';
import './globals.css';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <HowItWork />
      <Footer />
    </main>
  );
}
