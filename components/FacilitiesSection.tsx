"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type FacilityItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
};

const FACILITIES: FacilityItem[] = [
  {
    id: "gedung-utama",
    title: "Gedung Utama SMK Marhas",
    category: "Lingkungan Sekolah",
    description:
      "Gedung representatif SMK Pusat Keunggulan dengan lingkungan bersih, aman, dan ruang kelas nyaman untuk mendukung kegiatan belajar mengajar.",
    image: "/images/hero-marhas-bg.webp",
  },
  {
    id: "bengkel-mesin",
    title: "Bengkel Pemesinan & Otomotif",
    category: "Teknik Mesin Plus Otomotif",
    description:
      "Dilengkapi mesin bubut, peralatan ukur presisi, dan unit praktik otomotif berstandar industri untuk melatih keterampilan teknis siswa.",
    image: "/images/tmo-hero-bg.webp",
  },
  {
    id: "lab-pplg",
    title: "Laboratorium Komputer PPLG",
    category: "Pengembangan Perangkat Lunak & Gim",
    description:
      "Lab komputer ber-AC dengan perangkat workstation modern untuk praktik pemrograman web, aplikasi mobile, basis data, dan pengembangan gim.",
    image: "/images/pplg-hero-bg.webp",
  },
  {
    id: "stasiun-bubut",
    title: "Area Mesin Bubut Presisi",
    category: "Workshop Pemesinan",
    description:
      "Area praktik pemesinan individual dengan standar keselamatan kerja lengkap untuk mengasah ketelitian komponen mekanik.",
    image: "/images/fasilitas-bubut.webp",
  },
  {
    id: "studio-coding",
    title: "Ruang Praktik Rekayasa Perangkat Lunak",
    category: "Lab Pemrograman",
    description:
      "Lingkungan belajar kolaboratif untuk pengembangan perangkat lunak, UI/UX, dan proyek industri siswa PPLG.",
    image: "/images/fasilitas-coding.webp",
  },
  {
    id: "fasad-kampus",
    title: "Area Kampus & Lapangan Utama",
    category: "Sarana Kampus",
    description:
      "Halaman dan gedung terpadu SMK Marhas Margahayu yang mendukung kegiatan akademik, upacara, dan aktivitas siswa.",
    image: "/images/fasilitas-kampus.webp",
  },
];

export default function FacilitiesSection({
  showViewMore = true,
}: {
  showViewMore?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + FACILITIES.length) % FACILITIES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % FACILITIES.length,
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + FACILITIES.length) % FACILITIES.length,
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % FACILITIES.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? FACILITIES[activeIndex] : null;

  return (
    <section
      id="fasilitas"
      className="cv-auto relative overflow-hidden bg-slate-50 pt-20 pb-0 text-[#0b2340] sm:pt-24 lg:pt-28"
    >
      {/* Clean consistent LMS dot-grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1.25px, transparent 1.25px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Centered Wrapper keeping Side Models Flush to Section Bottom & Tight against Grid */}
      <div className="relative mx-auto max-w-[1380px]">
        {/* Left Student Model + Quiet Arch Backdrop flush on bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-10 hidden xl:block"
        >
          <div className="relative flex items-end">
            <div className="absolute bottom-0 left-4 h-[380px] w-[260px] rounded-t-full bg-[#007cc3]/10" />
            <img
              src="/images/model-left.webp"
              alt="Siswi SMK Marhas Margahayu"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[520px] w-auto object-contain object-bottom drop-shadow-[0_16px_28px_rgba(11,35,64,0.14)] 2xl:h-[580px]"
            />
          </div>
        </div>

        {/* Right Student Model + Quiet Arch Backdrop flush on bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-10 hidden xl:block"
        >
          <div className="relative flex items-end justify-end">
            <div className="absolute right-4 bottom-0 h-[380px] w-[260px] rounded-t-full bg-[#007cc3]/10" />
            <img
              src="/images/model-right.webp"
              alt="Siswi SMK Marhas Margahayu"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[520px] w-auto object-contain object-bottom drop-shadow-[0_16px_28px_rgba(11,35,64,0.14)] 2xl:h-[580px]"
            />
          </div>
        </div>

        <div className="relative z-20 mx-auto max-w-[1240px] px-6 pb-20 sm:px-10 sm:pb-24 lg:px-14 lg:pb-28 xl:max-w-[880px] 2xl:max-w-[960px]">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#007cc3] uppercase">
            Fasilitas
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#0b2340] sm:text-4xl lg:text-[2.6rem]">
            Fasilitas Kami
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Sarana praktik dan ruang belajar berstandar industri untuk mendukung
            kompetensi siswa SMK Marhas Margahayu.
          </p>
        </div>

        {/* Mobile: Compact horizontal cards with visible title + description (no hover needed). Tablet/Desktop: 6-Item 1:1 Square Grid */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {FACILITIES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl bg-white p-3 text-left shadow-[0_8px_24px_rgba(11,35,64,0.06)] focus:ring-2 focus:ring-[#007cc3] focus:outline-none sm:block sm:aspect-square sm:bg-slate-200 sm:p-0 sm:shadow-[0_12px_32px_rgba(11,35,64,0.08)]"
            >
              {/* Compact 1:1 Thumbnail on Mobile, Full Bleed on sm+ */}
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-200 sm:static sm:h-full sm:w-full sm:rounded-none">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 sm:absolute sm:inset-0"
                />
              </div>

              {/* Mobile Always-Visible Info */}
              <div className="min-w-0 flex-1 sm:hidden">
                <span className="text-[10px] font-semibold tracking-[0.14em] text-[#007cc3] uppercase">
                  {item.category}
                </span>
                <h3 className="font-display mt-0.5 truncate text-sm font-bold text-[#0b2340]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              {/* Desktop Hover Overlay showing facility name */}
              <div className="hidden sm:absolute sm:inset-0 sm:flex sm:flex-col sm:justify-end sm:bg-black/55 sm:p-6 sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-sky-300 uppercase">
                  {item.category}
                </span>
                <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">
                  {item.title}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                  Klik untuk lihat foto
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        {showViewMore && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/fasilitas"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b2340] px-7 py-3.5 text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_rgba(11,35,64,0.16)] transition hover:bg-[#123763] sm:text-sm"
            >
              <span>Lihat Selengkapnya</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
        </div>
      </div>

      {/* Instagram-style Full-Size Lightbox Pop-up */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup galeri fasilitas"
            className="fixed top-4 right-4 z-[80] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:top-6 sm:right-6"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="h-5 w-5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Foto sebelumnya"
            className="fixed top-1/2 left-3 z-[80] flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-xl transition hover:scale-105 hover:bg-white sm:left-6 sm:h-12 sm:w-12"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Foto berikutnya"
            className="fixed top-1/2 right-3 z-[80] flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-xl transition hover:scale-105 hover:bg-white sm:right-6 sm:h-12 sm:w-12"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Large Centered Photo Stage */}
          <div
            className="relative flex w-full max-w-6xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex max-h-[80vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-black shadow-2xl">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-auto max-h-[80vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Clean Bottom Caption + Dots */}
            <div className="mt-4 flex w-full flex-col items-center justify-between gap-3 px-2 text-center text-white sm:flex-row sm:text-left">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-sky-300 uppercase">
                  {activeItem.category} · {activeIndex + 1}/{FACILITIES.length}
                </p>
                <h3 className="font-display mt-0.5 text-lg font-semibold text-white sm:text-xl">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {FACILITIES.map((dot, idx) => (
                  <button
                    key={dot.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Pilih ${dot.title}`}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-7 bg-white"
                        : "w-2.5 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
