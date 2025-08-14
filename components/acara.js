// src/components/Acara.js
"use client";
import Image from "next/image";

export default function Acara() {
  return (
    <section className="bg-gray-100 py-10 px-5 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Bagian Teks */}
        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            SMAN 2 Kebumen menggelar
          </h2>
          <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-4">
            KAKAFEST 2025
          </h1>
          <p className="text-gray-800 mb-3">
            Mas Mbak Smanda menggelar ajang pemilihan siswa terbaik dari kelas X
            dan XI menuju tingkat kabupaten. Mamafest diikuti oleh 22 kelas yang
            berlomba menangkap ikan dan memasak sehat, menonjolkan gotong royong
            dan kreativitas.
          </p>
          <p className="text-gray-800 mb-3">
            Kegiatan ini bertujuan untuk memeriahkan Hari Kartini, melestarikan
            budaya, dan meningkatkan kepedulian lingkungan. Fajar Indra dan
            Handin Noval dari kelas XI B terpilih sebagai juara Mas Mbak Smanda.
          </p>
          <p className="text-gray-800 mb-3">
            Mamafest melibatkan 20 ribu ikan dan menerapkan prinsip ramah
            lingkungan. Acara turut dihadiri oleh Komite Sekolah, Polres, DLHKP,
            dan sponsor.
          </p>
        </div>

        {/* Bagian Gambar */}
        <div className="w-full">
          <Image
            src="/acara.png"
            alt="Kakafest 2025"
            width={800}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
