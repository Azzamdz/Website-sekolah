// src/components/Form.js
"use client";
import Image from "next/image";

export default function Form() {
  return (
    <section className="bg-gray-100 py-10 px-4">
      {/* Judul */}
      <h2 className="text-center text-blue-600 font-bold text-2xl mb-8">
        YUK DAFTAR SEKARANG !!!
      </h2>

      <div className="max-w-6xl mx-auto bg-white rounded-lg p-6 flex flex-col md:flex-row gap-8">
        {/* Kolom Form */}
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-4">
            Fill your personal information
          </h3>
          <form className="flex flex-col gap-4">
            {/* Nama */}
            <div>
              <label className="block font-medium mb-1">Your name</label>
              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              />
            </div>
            {/* HP */}
            <div>
              <label className="block font-medium mb-1">Handphone</label>
              <input
                type="tel"
                placeholder="+6212345680"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              />
            </div>
            {/* Email */}
            <div>
              <label className="block font-medium mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Student@gmail.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              />
            </div>
            {/* Tombol */}
            <button
              type="submit"
              className="border px-6 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              submit
            </button>
          </form>
        </div>

        {/* Kolom Map */}
        <div className="flex-1 flex flex-col items-center text-center">
          {/* Gambar Maps */}
          <div className="rounded-lg overflow-hidden">
            <Image
              src="/map.image.png" // simpan gambar maps ke public/map-image.png
              alt="Lokasi Sekolah"
              width={500}
              height={300}
              className="rounded-lg"
            />
          </div>
          {/* Alamat */}
          <p className="mt-4 text-sm md:text-base leading-relaxed">
            Jl. Cincin Kota Gg. Berlian No.8, RT.01/RW.05 Kewangen, Karangsari
            Kec. Kebumen, Kab. Kebumen Jawa Tengah 54317
          </p>
        </div>
      </div>
    </section>
  );
}
