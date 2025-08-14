// src/components/Footer.js
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-black py-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Kiri - Logo & Alamat */}
        <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left space-y-4 md:space-y-0 md:space-x-4">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={300}
            height={300}
            className="object-contain"
          />
          <p className="text-sm md:text-[16px] leading-relaxed max-w-xs">
            Jl. Cincin Kota Gg. Berlian No.8, RT.01/RW.05, Kewangen, Karangsari,
            Kec. Kebumen, Kabupaten Kebumen, Jawa Tengah 54317
          </p>
        </div>

        {/* Tengah - Menu Navigasi */}
        <div className="text-center space-y-2">
          <a href="#" className="block hover:underline">
            Beranda
          </a>
          <a href="#" className="block hover:underline">
            Visi dan Misi
          </a>
          <a href="#" className="block hover:underline">
            Profil
          </a>
          <a href="#" className="block hover:underline">
            Kontak Kami
          </a>
        </div>

        {/* Kanan - Social Media */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <h3 className="font-bold">Follow us!</h3>
          <div className="flex space-x-4">
            <a href="#" target="_blank">
              <Image src="/ig.png" alt="Instagram" width={28} height={28} />
            </a>
            <a href="#" target="_blank">
              <Image src="/fb.png" alt="Facebook" width={28} height={28} />
            </a>
            <a href="#" target="_blank">
              <Image src="/tt.png" alt="TikTok" width={28} height={28} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center md:text-end text-xs text-gray-500">
        ©2025 SMA NEGERI 2 KEBUMEN | All rights reserved.
      </div>
    </footer>
  );
}
