"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full flex items-center justify-between p-4 shadow-md bg-white sticky top-0 z-50 font-[var(--font-kanit)]">
      <div className="flex items-center space-x-2">
        <Image src="/logo.svg" alt="Logo" width={156} height={47} />
      </div>

      <nav className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex space-x-5 text-black">
        <a href="#" className="hover:text-blue-500">
          Beranda
        </a>
        <a href="#visi-misi" className="hover:text-blue-500">
          Visi dan Misi
        </a>
        <a href="#profil" className="hover:text-blue-500">
          Profil
        </a>
        <a href="#kontak" className="hover:text-blue-500">
          Kontak Kami
        </a>
      </nav>

      <div className="hidden md:flex items-center space-x-2">
        <button className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition">
          Login
        </button>
      </div>

      <div className="md:hidden flex items-center">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <Image
            src={menuOpen ? "/close.png" : "/menu.png"}
            alt="Menu Icon"
            width={28}
            height={28}
          />
        </button>
      </div>

      {/* Dropdown Mobile */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden flex flex-col space-y-4 px-6 py-4">
          <a
            href="#"
            className="hover:text-blue-500"
            onClick={() => setMenuOpen(false)}
          >
            Beranda
          </a>
          <a
            href="#visi-misi"
            className="hover:text-blue-500"
            onClick={() => setMenuOpen(false)}
          >
            Visi dan Misi
          </a>
          <a
            href="#profil"
            className="hover:text-blue-500"
            onClick={() => setMenuOpen(false)}
          >
            Profil
          </a>
          <a
            href="#kontak"
            className="hover:text-blue-500"
            onClick={() => setMenuOpen(false)}
          >
            Kontak Kami
          </a>
          <button className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition">
            Login
          </button>
        </div>
      )}
    </header>
  );
}
