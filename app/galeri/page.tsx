import type { Metadata } from "next";
import SubpageHeroBanner from "@/components/SubpageHeroBanner";

export const metadata: Metadata = {
  title: "Galeri Sekolah",
  description:
    "Galeri foto aktivitas pembelajaran, bengkel, laboratorium, dan lingkungan SMK Marhas Margahayu.",
};

const GALLERY_PHOTOS = [
  {
    title: "Lingkungan Kampus Utama SMK Marhas",
    category: "Kampus",
    src: "/images/hero-marhas-bg.webp",
  },
  {
    title: "Praktik Pemrograman di Lab PPLG",
    category: "PPLG",
    src: "/images/fasilitas-coding.webp",
  },
  {
    title: "Praktik Mesin Bubut Presisi",
    category: "Teknik Mesin",
    src: "/images/fasilitas-bubut.webp",
  },
  {
    title: "Workshop Perawatan Kendaraan Bermotor",
    category: "Otomotif",
    src: "/images/tmo-hero-bg.webp",
  },
  {
    title: "Kelas Diskusi Proyek Aplikasi Web",
    category: "PPLG",
    src: "/images/pplg-hero-bg.webp",
  },
  {
    title: "Halaman & Sarana Kampus Terpadu",
    category: "Kampus",
    src: "/images/fasilitas-kampus.webp",
  },
];

export default function GaleriPage() {
  return (
    <div className="min-h-screen bg-white text-[#0b2340]">
      <SubpageHeroBanner
        badge="Dokumentasi Visual"
        title="Galeri Kegiatan & Lingkungan Sekolah"
        subtitle="Kumpulan momen aktivitas belajar, praktik bengkel, suasana laboratorium, dan kegiatan siswa SMK Marhas Margahayu."
        image="/images/hero-marhas-bg.webp"
        imageAlt="Galeri dokumentasi SMK Marhas Margahayu"
        metaTitle="Dokumentasi Resmi"
        metaSub="Kampus • Bengkel • Laboratorium"
        ctaLabel="Kunjungi Sekolah"
        ctaHref="/kontak"
      />

      <main className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="border-b border-slate-100 pb-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0b2340] sm:text-3xl">
            Koleksi Foto Sekolah
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Potret suasana praktik kejuruan dan lingkungan belajar sehari-hari.
          </p>
        </div>

        <div className="mt-8 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.title}
              className="group w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_6px_22px_rgba(11,35,64,0.04)] sm:w-[46vw] sm:max-w-[360px] lg:w-auto lg:max-w-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  {photo.category}
                </span>
              </div>
              <figcaption className="p-4 text-sm font-semibold text-[#0b2340]">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </main>
    </div>
  );
}
