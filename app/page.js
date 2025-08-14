"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/hero";
import VisiMisi from "@/components/visimisi";
import Fasilitas from "@/components/fasilitas";
import Acara from "@/components/acara";
import Form from "@/components/form";
import Footer from "@/components/footer";

export default function HomePage() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-white font-[var(--font-kanit)]">
      <Navbar />
      <Hero />
      <VisiMisi />
      <Fasilitas />
      <Acara />
      <Form />
      <Footer />

      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-white-600 rounded-full shadow-lg hover:bg-white-900 transition"
        >
          <Image src="/arrow.png" alt="Scroll to Top" width={24} height={24} />
        </button>
      )}
    </div>
  );
}
