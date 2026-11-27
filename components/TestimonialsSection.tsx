"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@/components/Navbar";

type Story = {
  id: string;
  headline: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  imgBg: string;
};

const STORIES: Story[] = [
  {
    id: "s1",
    headline: "Siap terjun langsung di lini produksi industri",
    quote:
      "Lulusan SMK Marhas Margahayu cepat beradaptasi di bengkel produksi kami. Disiplin kerja serta ketelitian pengukuran presisinya sangat baik.",
    name: "Hendri Kurniawan",
    role: "Supervisor Produksi · Mitra Otomotif",
    image: "/images/tmo-hero-bg.webp",
    imgBg: "bg-slate-900",
  },
  {
    id: "s2",
    headline: "Langsung berkontribusi sejak masa PKL",
    quote:
      "Siswa PPLG SMK Marhas mampu berkolaborasi membangun aplikasi web modern dengan pemahaman logika dan alur kerja tim yang solid.",
    name: "Nadia Putri Rahma",
    role: "Tech Lead · Mitra Software House",
    image: "/images/pplg-hero-bg.webp",
    imgBg: "bg-sky-900",
  },
  {
    id: "s3",
    headline: "Praktik nyata dengan fasilitas berstandar industri",
    quote:
      "Pembelajaran praktik langsung dan bimbingan guru membuat kami percaya diri menghadapi uji kompetensi hingga siap bekerja.",
    name: "Siti & Rekan",
    role: "Siswi Teknik Mesin Plus Otomotif",
    image: "/images/model-left.webp",
    imgBg: "bg-[#dce9fe]",
  },
  {
    id: "s4",
    headline: "Akhlak mulia berjalan seiring keahlian teknis",
    quote:
      "Sebagai orang tua, kami tenang melihat perkembangan kemandirian, kedisiplinan, serta kesiapan karier anak selama belajar di SMK Marhas.",
    name: "Keluarga Besar Siswa",
    role: "SMK Pusat Keunggulan Bandung",
    image: "/images/contact-students.webp",
    imgBg: "bg-[#d6e6ff]",
  },
  {
    id: "s5",
    headline: "Penyaluran karier aktif lewat BKK sekolah",
    quote:
      "Pendampingan Bursa Kerja Khusus membantu siswa mengenali dunia kerja sejak dini hingga terhubung dengan perusahaan mitra terpercaya.",
    name: "Siswi Berprestasi",
    role: "Program Keahlian SMK Marhas",
    image: "/images/model-right.webp",
    imgBg: "bg-[#e2ecfc]",
  },
  {
    id: "s6",
    headline: "Pembekalan presisi & K3 sejak hari pertama",
    quote:
      "Standar keselamatan kerja dan kedisiplinan di bengkel membiasakan kami bekerja teliti sesuai budaya industri manufaktur modern.",
    name: "Tim Praktik Pemesinan",
    role: "Teknik Mesin Plus Otomotif",
    image: "/images/tmo-hero-students.webp",
    imgBg: "bg-[#d9e7fd]",
  },
  {
    id: "s7",
    headline: "Siap membangun produk digital dan gim",
    quote:
      "Lab komputer lengkap serta proyek nyata membuat siswa PPLG terbiasa merancang antarmuka, kode bersih, hingga presentasi produk.",
    name: "Tim Pengembang PPLG",
    role: "Pengembangan Perangkat Lunak & Gim",
    image: "/images/pplg-hero-students.webp",
    imgBg: "bg-[#dbe9fe]",
  },
  {
    id: "s8",
    headline: "Lingkungan sekolah aman, bersih, dan suportif",
    quote:
      "Suasana belajar yang nyaman dan kolaboratif mendorong siswa berkembang secara akademik maupun soft skill kepemimpinan.",
    name: "Hj. Siti Maryam, S.H., M.M.",
    role: "Kepala SMK Marhas Margahayu",
    image: "/images/kepsek-cutout.webp",
    imgBg: "bg-[#dce9fe]",
  },
  {
    id: "s9",
    headline: "Bengkel bubut lengkap mendukung uji kompetensi",
    quote:
      "Ketersediaan unit mesin praktik yang memadai mempercepat penguasaan teknik bubut, frais, dan metrologi industri bagi setiap siswa.",
    name: "Workshop Pemesinan",
    role: "Fasilitas Utama Teknik Mesin",
    image: "/images/fasilitas-bubut.webp",
    imgBg: "bg-slate-800",
  },
];

const LEFT_STRIPS = [
  { offset: -4, sizeClass: "hidden xl:block h-[210px] min-w-[64px] flex-1", borderClass: "border-4" },
  { offset: -3, sizeClass: "hidden lg:block h-[250px] w-20 xl:w-24", borderClass: "border-4" },
  { offset: -2, sizeClass: "hidden md:block h-[290px] w-24 xl:w-28", borderClass: "border-[5px]" },
  { offset: -1, sizeClass: "hidden sm:block h-[330px] w-24 lg:w-32", borderClass: "border-[5px]" },
];

const RIGHT_STRIPS = [
  { offset: 1, sizeClass: "hidden sm:block h-[330px] w-24 lg:w-32", borderClass: "border-[5px]" },
  { offset: 2, sizeClass: "hidden md:block h-[290px] w-24 xl:w-28", borderClass: "border-[5px]" },
  { offset: 3, sizeClass: "hidden lg:block h-[250px] w-20 xl:w-24", borderClass: "border-4" },
  { offset: 4, sizeClass: "hidden xl:block h-[210px] min-w-[64px] flex-1", borderClass: "border-4" },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const count = STORIES.length;
  const getIndex = (offset: number) => (active + offset + count) % count;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Only auto-rotate coverflow when desktop coverflow is active, visible in viewport, and tab is active
    if (paused || !inView) return;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!isDesktop) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActive((prev) => (prev + 1) % count);
      }
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, inView, count]);

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 300;
    const idx = Math.round(el.scrollLeft / (cardWidth + 16));
    if (idx >= 0 && idx < count && idx !== active) {
      setActive(idx);
    }
  };

  const scrollMobileTo = (idx: number) => {
    setActive(idx);
    const el = mobileTrackRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const handleCoverflowTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleCoverflowTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const dx = endX - startX;
      if (dx < -40) {
        setActive((prev) => (prev + 1) % count);
      } else if (dx > 40) {
        setActive((prev) => (prev - 1 + count) % count);
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const activeStory = STORIES[active];

  return (
    <section
      ref={sectionRef}
      id="prestasi"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="cv-auto relative overflow-hidden bg-gradient-to-b from-[#234d94] via-[#6d8ec9] to-[#eef4fc] py-18 text-[#0b2340] sm:py-24 lg:py-28"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-[900px] px-6 text-center text-white">
        <p className="text-[11px] font-semibold tracking-[0.24em] text-white/85 uppercase">
          Testimonial
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          Kata Mereka. Hasil Nyata.
        </h2>
      </div>

      {/* Desktop Coverflow (also supports horizontal touch swipe) */}
      <div
        onTouchStart={handleCoverflowTouchStart}
        onTouchEnd={handleCoverflowTouchEnd}
        className="mt-12 hidden w-full touch-pan-y items-center justify-center gap-3 px-0 lg:flex lg:gap-4"
      >
        {LEFT_STRIPS.map((strip) => {
          const item = STORIES[getIndex(strip.offset)];
          return (
            <button
              key={`left-${strip.offset}`}
              type="button"
              onClick={() => setActive(getIndex(strip.offset))}
              aria-label={`Lihat cerita ${item.name}`}
              className={`${strip.sizeClass} ${strip.borderClass} shrink-0 cursor-pointer overflow-hidden rounded-2xl border-white shadow-[0_14px_32px_rgba(10,30,68,0.18)] transition-all duration-300 hover:scale-[1.04] ${item.imgBg}`}
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </button>
          );
        })}

        {/* Center Active Card (strict uniform height regardless of portrait/landscape image) */}
        <article
          key={activeStory.id}
          className="grid h-[360px] w-full max-w-[660px] shrink-0 grid-cols-12 overflow-hidden rounded-3xl bg-white p-3.5 shadow-[0_28px_70px_rgba(10,30,68,0.22)] transition-all duration-300"
        >
          <div className="col-span-6 flex h-full flex-col justify-between p-5">
            <div>
              <h3 className="font-display line-clamp-3 text-xl font-bold leading-snug tracking-tight text-[#0b2340] lg:text-[1.4rem]">
                {activeStory.headline}
              </h3>

              <blockquote className="font-serif-quote mt-4 line-clamp-4 text-[15px] leading-relaxed text-slate-700 lg:text-base">
                &ldquo;{activeStory.quote}&rdquo;
              </blockquote>
            </div>

            <div className="pt-2">
              <p className="truncate text-xs font-bold text-[#0b2340] lg:text-[13px]">
                {activeStory.name}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                {activeStory.role}
              </p>
            </div>
          </div>

          <div
            className={`relative col-span-6 h-full overflow-hidden rounded-2xl ${activeStory.imgBg}`}
          >
            <img
              src={activeStory.image}
              alt={activeStory.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </article>

        {RIGHT_STRIPS.map((strip) => {
          const item = STORIES[getIndex(strip.offset)];
          return (
            <button
              key={`right-${strip.offset}`}
              type="button"
              onClick={() => setActive(getIndex(strip.offset))}
              aria-label={`Lihat cerita ${item.name}`}
              className={`${strip.sizeClass} ${strip.borderClass} shrink-0 cursor-pointer overflow-hidden rounded-2xl border-white shadow-[0_14px_32px_rgba(10,30,68,0.18)] transition-all duration-300 hover:scale-[1.04] ${item.imgBg}`}
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </button>
          );
        })}
      </div>

      {/* Mobile & Tablet Horizontal Swipeable Scroll Track (uniform card size) */}
      <div
        ref={mobileTrackRef}
        onScroll={handleMobileScroll}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="mt-9 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 lg:hidden sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {STORIES.map((story) => (
          <article
            key={`mob-${story.id}`}
            className="flex h-[430px] w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl bg-white p-3 shadow-[0_20px_45px_rgba(10,30,68,0.18)] sm:w-[46vw] sm:max-w-[360px]"
          >
            <div
              className={`relative h-[190px] w-full shrink-0 overflow-hidden rounded-2xl ${story.imgBg}`}
            >
              <img
                src={story.image}
                alt={story.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between px-2.5 pt-3.5 pb-2">
              <div>
                <h3 className="font-display line-clamp-2 text-lg font-bold leading-snug text-[#0b2340]">
                  {story.headline}
                </h3>
                <blockquote className="font-serif-quote mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-2">
                <p className="truncate text-xs font-bold text-[#0b2340]">
                  {story.name}
                </p>
                <p className="truncate text-[11px] font-medium text-slate-500">
                  {story.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Indicator Bar + Counter */}
      <div className="mt-7 flex flex-col items-center gap-2.5 sm:mt-10">
        <div className="flex items-center justify-center gap-1.5 sm:gap-2">
          {STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => scrollMobileTo(idx)}
              aria-label={`Pilih testimonial ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                idx === active
                  ? "w-10 bg-[#007cc3]"
                  : "w-2 bg-[#0b2340]/20 hover:bg-[#0b2340]/45"
              }`}
            />
          ))}
        </div>
        <p className="text-[11px] font-semibold tracking-widest text-[#0b2340]/65">
          {active + 1} / {count}
        </p>

        <Link
          href="/kontak"
          className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-[#0b2340] px-7 py-3.5 text-xs font-semibold text-white shadow-[0_12px_28px_rgba(11,35,64,0.18)] transition hover:scale-[1.02] hover:bg-[#007cc3] sm:text-sm"
        >
          <span>Hubungi Kami</span>
          <ArrowUpRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
