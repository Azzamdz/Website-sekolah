import Image from "next/image";

export default function VisiMisi() {
  return (
    <section className="bg-gray-100 py-12 md:py-16" id="visi-misi">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-8">
          <div className="text-center">
            <Image src="/visi.png" alt="Visi" width={70} height={70} />
            <h3 className="mt-3 text-lg sm:text-xl font-bold">VISI</h3>
          </div>
          <div className="text-center">
            <Image src="/misi.png" alt="Misi" width={70} height={70} />
            <h3 className="mt-3 text-lg sm:text-xl font-bold">MISI</h3>
          </div>
          <div className="text-center">
            <Image src="/tujuan.png" alt="Tujuan" width={70} height={70} />
            <h3 className="mt-3 text-lg sm:text-xl font-bold">TUJUAN</h3>
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            VISI DAN MISI
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 text-justify sm:text-left">
            SMA Negeri 8 Kebumen berkomitmen menjadi sekolah berakhlak mulia,
            berprestasi, dan global. Melalui pembelajaran kreatif, sekolah
            menanamkan iman, karakter, dan cinta tanah air, serta mendorong
            penguasaan IPTEK, literasi, dan keterampilan abad 21. Dengan
            semangat gotong royong dan teknologi, sekolah membentuk generasi
            tangguh, empatik, dan menjunjung nilai S5, Asih, Asah, dan Asuh.
          </p>
        </div>
      </div>
    </section>
  );
}
