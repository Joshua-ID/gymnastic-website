"use client";

import About from "@/component/About";
import CTA from "@/component/CTA";
import Footer from "@/component/Footer";
import Hero from "@/component/Hero";
import Navbar from "@/component/Navbar";
import Pricing from "@/component/Pricing";
import Programs from "@/component/Programs";
import Testimonials from "@/component/Testimonials";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <About />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
