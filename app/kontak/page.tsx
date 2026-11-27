"use client";

import { FormEvent, useState } from "react";
import Navbar, { ArrowUpRightIcon } from "@/components/Navbar";

const CAMPUS_PHOTOS = [
  {
    label: "Gedung Utama SMK Marhas",
    src: "/images/hero-marhas-bg.webp",
  },
  {
    label: "Halaman & Lingkungan Kampus",
    src: "/images/fasilitas-kampus.webp",
  },
  {
    label: "Lab Coding Jurusan PPLG",
    src: "/images/fasilitas-coding.webp",
  },
  {
    label: "Workshop Mesin & Otomotif",
    src: "/images/fasilitas-bubut.webp",
  },
];

export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Interactive Map Mode: "map" (Roadmap) vs "earth" (Google Earth Satellite + Campus Photos)
  const [viewMode, setViewMode] = useState<"map" | "earth">("map");
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim() || !agreed) {
      return;
    }
    setSubmitted(true);
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setAgreed(false);
  };

  const handleToggleSchoolView = () => {
    setViewMode((prev) => {
      const next = prev === "map" ? "earth" : "map";
      if (next === "map") setActivePhotoIdx(null);
      return next;
    });
  };

  const mapSrc =
    viewMode === "earth"
      ? "https://maps.google.com/maps?q=SMK+MARHAS+Margahayu+Bandung&t=k&z=18&ie=UTF8&iwloc=&output=embed"
      : "https://maps.google.com/maps?q=SMK+MARHAS+Margahayu+Bandung&t=m&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#edf4ff] via-[#e2edff] to-[#d6e6ff] text-[#0f172a]">
      {/* HERO SECTION (Consistent with homepage HeroSection + 2 uploaded group photos + centered SPMB CTA) */}
      <section className="relative h-screen min-h-[660px] w-full overflow-hidden bg-[#0a3c6b] select-none">
        <img
          src="/images/hero-marhas-bg.webp"
          alt="Gedung SMK Marhas Margahayu — SMK Pusat Keunggulan"
          className="absolute inset-0 z-0 h-full w-full origin-[50%_58%] scale-[1.1] object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,34,66,0.38) 0%, rgba(6,34,66,0.06) 28%, rgba(6,34,66,0.08) 60%, rgba(5,14,26,0.55) 100%)",
          }}
        />

        {/* Left & Right Uploaded Student Cutouts (different poses flanking bottom edges) */}
        <img
          src="/images/contact-hero-left.webp"
          alt="Siswa-siswi jurusan PPLG dan Teknik Mesin SMK Marhas"
          className="pointer-events-none absolute bottom-0 -left-2 z-20 w-[49vw] max-w-[240px] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:left-0 sm:h-[44vh] sm:w-auto sm:max-w-none md:h-[50vh] lg:left-3 lg:h-[56vh] xl:left-6 xl:h-[62vh]"
        />
        <img
          src="/images/contact-hero-right.webp"
          alt="Aktivitas belajar siswa SMK Marhas Margahayu"
          className="pointer-events-none absolute -right-2 bottom-0 z-20 w-[45vw] max-w-[220px] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:right-0 sm:h-[44vh] sm:w-auto sm:max-w-none md:h-[50vh] lg:right-3 lg:h-[56vh] xl:right-6 xl:h-[62vh]"
        />

        {/* Bottom Vignette for contrast */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[36%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,16,30,0) 0%, rgba(6,14,26,0.38) 55%, rgba(5,12,22,0.68) 100%)",
          }}
        />

        <Navbar variant="hero" />

        {/* Centered Copy & Daftar SPMB CTA */}
        <div className="absolute inset-x-0 top-[15%] z-30 flex flex-col items-center px-5 text-center sm:top-auto sm:bottom-11 md:bottom-14">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-sky-300 uppercase drop-shadow">
            Layanan Resmi &bull; SMK Marhas Margahayu
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-5xl">
            Hubungi Kami
          </h1>
          <p className="mt-3 max-w-md text-xs font-medium leading-relaxed text-white/95 drop-shadow sm:text-base">
            Informasi pendaftaran siswa baru (SPMB), kunjungan sekolah, dan
            kemitraan industri.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://spmb.smkmarhas.sch.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] hover:bg-white/95 sm:text-sm"
            >
              <span>Daftar SPMB</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#form-kontak"
              className="inline-flex items-center rounded-full bg-white/18 px-6 py-3.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/28 sm:text-sm"
            >
              Kirim Pesan &darr;
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + POINTING-DOWN PHOTO + REAL SMK MARHAS SHORTCUTS */}
      <main
        id="form-kontak"
        className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Card: Contact Form */}
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-7 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#007cc3] sm:text-[13px]">
                Layanan Informasi Sekolah
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold leading-[1.18] tracking-tight text-[#0f172a] sm:text-3xl lg:text-[2.25rem]">
                Mari Berdiskusi, Hubungi Kami
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Punya pertanyaan seputar SPMB 2027, program keahlian PPLG &amp;
                Teknik Mesin, atau kerja sama BKK? Kirim pesan Anda sekarang.
              </p>

              <div className="my-6 h-px w-full bg-slate-100" />

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="first-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Nama Depan
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Nama depan"
                      className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#007cc3]/25 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="last-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Nama Belakang
                    </label>
                    <input
                      id="last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Nama belakang"
                      className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#007cc3]/25 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#007cc3]/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau pesan Anda di sini..."
                    className="mt-1.5 w-full resize-none rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#007cc3]/25 focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-slate-500">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#007cc3] focus:ring-[#007cc3]"
                  />
                  <span>
                    Saya menyetujui ketentuan layanan komunikasi SMK Marhas
                    Margahayu
                  </span>
                </label>

                {submitted && (
                  <div className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
                    Terima kasih! Pesan Anda telah kami terima dan akan segera
                    ditindaklanjuti oleh tim SMK Marhas Margahayu.
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full cursor-pointer rounded-xl bg-[#007cc3] py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(0,124,195,0.28)] transition hover:bg-[#00649e] active:scale-[0.99]"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Pointing-Down Students Cutout + SMK Marhas Interactive Shortcuts */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Top Right: 3rd Uploaded Photo (All 3 Students Pointing Downward) */}
            <div className="relative flex min-h-[300px] flex-1 items-end justify-center overflow-hidden rounded-[28px] bg-[#d3e4ff] px-4 pt-6 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:min-h-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/65"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/35"
              />

              <img
                src="/images/contact-students-down.webp"
                alt="Siswa-siswi SMK Marhas Margahayu menunjuk kontak sekolah"
                className="relative z-10 max-h-[320px] w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(15,45,95,0.18)] sm:max-h-[350px]"
              />
            </div>

            {/* Bottom Right: Official SMK Marhas Shortcuts */}
            <div className="rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:p-6">
              <div className="space-y-3">
                {/* Official Email */}
                <a
                  href="mailto:smkmarhasmargahayu2004@gmail.com"
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-slate-50/90 p-3.5 transition hover:bg-sky-50/80"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#007cc3]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.9}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0f172a]">
                        Email Resmi SMK Marhas
                      </p>
                      <p className="truncate text-xs text-slate-500 sm:text-[13px]">
                        smkmarhasmargahayu2004@gmail.com
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#007cc3]" />
                </a>

                {/* Phone & WhatsApp Sekolah */}
                <a
                  href="https://wa.me/62225410926"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-slate-50/90 p-3.5 transition hover:bg-sky-50/80"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#007cc3]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.9}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0f172a]">
                        WhatsApp &amp; Telepon
                      </p>
                      <p className="truncate text-xs text-slate-500 sm:text-[13px]">
                        (022) 5410926 / (022) 54419331
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#007cc3]" />
                </a>

                {/* Portal SPMB & Instagram Shortcut */}
                <a
                  href="#peta-sekolah"
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-slate-50/90 p-3.5 transition hover:bg-sky-50/80"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#007cc3]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.9}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0f172a]">
                        Kampus SMK Marhas Margahayu
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                        Jl. Terusan Kopo No.385/299, Margahayu Sel., Kab.
                        Bandung 40226
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#007cc3]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* MODERN INTERACTIVE GOOGLE MAPS + "LIHAT SEKOLAH" (GOOGLE EARTH + FOTO SEKOLAH) */}
        <section
          id="peta-sekolah"
          aria-label="Lokasi dan Peta Kampus SMK Marhas Margahayu"
          className="mt-10 rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:p-8"
        >
          {/* Header Bar + 2 Action Buttons ("Lihat Sekolah" & "Google Maps") */}
          <div className="flex flex-col justify-between gap-5 pb-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold text-[#007cc3]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#007cc3]" />
                {viewMode === "earth"
                  ? "Mode Satelit & Foto Kampus"
                  : "Peta Lokasi Kampus"}
              </span>
              <h2 className="font-display mt-2 text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
                Lokasi SMK Marhas Margahayu
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Jl. Terusan Kopo No.385/299, Margahayu Selatan, Kab. Bandung,
                Jawa Barat
              </p>
            </div>

            {/* Two Buttons: "Lihat Sekolah" (in-place switch) & "Maps" (route directions) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleSchoolView}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition sm:text-sm ${
                  viewMode === "earth"
                    ? "bg-[#0b2340] text-white shadow-md"
                    : "bg-sky-50 text-[#007cc3] ring-1 ring-sky-200 hover:bg-[#007cc3] hover:text-white"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                </svg>
                <span>
                  {viewMode === "earth" ? "Kembali ke Peta" : "Lihat Sekolah"}
                </span>
              </button>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=SMK+MARHAS+Margahayu+Bandung"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#007cc3] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(0,124,195,0.25)] transition hover:bg-[#00649e] sm:text-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                <span>Maps (Rute)</span>
              </a>
            </div>
          </div>

          {/* Interactive Map / Google Earth + Campus Photos Frame */}
          <div className="relative h-[380px] w-full overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-100 sm:h-[460px]">
            <iframe
              key={viewMode}
              src={mapSrc}
              title={
                viewMode === "earth"
                  ? "Tampilan Satelit Google Earth SMK Marhas Margahayu"
                  : "Peta Lokasi SMK Marhas Margahayu"
              }
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />

            {/* Floating Campus Info Pill (top-left of map) */}
            <div className="pointer-events-none absolute top-4 left-4 hidden rounded-2xl border border-white/60 bg-white/92 px-4 py-2.5 shadow-lg backdrop-blur-md sm:block">
              <p className="text-xs font-bold text-[#0b2340]">
                SMK Marhas Margahayu
              </p>
              <p className="text-[11px] text-slate-500">
                {viewMode === "earth"
                  ? "Tampilan Google Earth · Klik foto sekolah di bawah"
                  : "Terusan Kopo Km. 8, Kab. Bandung"}
              </p>
            </div>

            {/* Selected Photo Light-in-Frame Overlay when inspecting school photo in Earth mode */}
            {viewMode === "earth" && activePhotoIdx !== null && (
              <div className="absolute inset-0 z-20 flex flex-col justify-between bg-black/80 p-4 backdrop-blur-sm sm:p-6">
                <div className="flex items-center justify-between text-white">
                  <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-md">
                    {CAMPUS_PHOTOS[activePhotoIdx].label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIdx(null)}
                    className="cursor-pointer rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-white/30"
                  >
                    Tutup Foto &rarr; Kembali ke Satelit
                  </button>
                </div>
                <div className="flex flex-1 items-center justify-center overflow-hidden py-3">
                  <img
                    src={CAMPUS_PHOTOS[activePhotoIdx].src}
                    alt={CAMPUS_PHOTOS[activePhotoIdx].label}
                    className="max-h-full w-auto rounded-2xl object-contain shadow-2xl"
                  />
                </div>
              </div>
            )}

            {/* In-place Campus Photo Strip (appears automatically when "Lihat Sekolah" Earth mode is active) */}
            {viewMode === "earth" && (
              <div className="absolute inset-x-3 bottom-3 z-10 rounded-2xl border border-white/25 bg-[#0b2340]/85 p-3 text-white shadow-xl backdrop-blur-md sm:inset-x-5 sm:bottom-4">
                <div className="mb-2 flex items-center justify-between px-1">
                  <p className="text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                    Foto Lingkungan &amp; Fasilitas SMK Marhas
                  </p>
                  <span className="text-[11px] text-white/70">
                    Klik foto untuk melihat lebih besar
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {CAMPUS_PHOTOS.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`group flex cursor-pointer items-center gap-2.5 rounded-xl border p-1.5 text-left transition ${
                        activePhotoIdx === idx
                          ? "border-sky-400 bg-white/20"
                          : "border-white/15 bg-white/10 hover:bg-white/20"
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="h-11 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <span className="line-clamp-2 text-[11px] font-medium text-white/95">
                        {photo.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
