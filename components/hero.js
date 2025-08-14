import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen">
      <div className="absolute inset-0">
        <Image
          src="/sekolah.png"
          alt="Sekolah"
          fill
          priority
          className="object-cover object-center hidden md:block"
        />

        <Image
          src="/sekolah-mobile.png"
          alt="Sekolah Mobile"
          fill
          priority
          className="object-cover object-center md:hidden"
        />

        <div className="absolute inset-0"></div>
      </div>
    </section>
  );
}
