"use client";
import Image from "next/image";

export default function Fasilitas() {
  const fasilitasData = [
    {
      title: "Labotorium TIK",
      description:
        "Laboratorium: Tersedia laboratorium komputer untuk mendukung pembelajaran TIK.",
      icon: "/lab.png",
    },
    {
      title: "Pengembangan Diri",
      description:
        "SMA Negeri 2 Kebumen mungkin memiliki program pengembangan diri yang beragam, seperti ekstrakurikuler di bidang olahraga, seni, sains, dan lainnya.",
      icon: "/development.png",
    },
    {
      title: "Perpustakaan",
      description:
        "Terdapat perpustakaan dengan koleksi buku yang lengkap untuk menunjang kegiatan belajar siswa.",
      icon: "/library.png",
    },
  ];

  return (
    <section className="bg-gray-100 py-12" id="fasilitas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl sm:text-3xl font-bold mb-10">
          Fasilitas dan Program Unggulan
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {fasilitasData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-center mb-4">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={70}
                    height={70}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-center font-semibold text-base sm:text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-center text-gray-600 text-sm sm:text-base mb-4">
                  {item.description}
                </p>
              </div>
              <div className="flex justify-center">
                <button className="border border-black rounded-full px-4 py-2 text-xs sm:text-sm hover:bg-black hover:text-white transition">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
