import type { Metadata } from "next";
import Link from "next/link";
import Navbar, { ArrowUpRightIcon } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Teknik Mesin Plus Otomotif",
  description:
    "Program keahlian Teknik Mesin Plus Otomotif SMK Marhas Margahayu berstandar industri.",
};

export default function TeknikMesinPage() {
  return (
    <section className="relative h-screen min-h-[660px] w-full overflow-hidden bg-[#111827] text-white select-none">
      {/* Real Workshop Background Photo */}
      <img
        src="/images/tmo-hero-bg.webp"
        alt="Bengkel praktik Teknik Mesin SMK Marhas Margahayu"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-black/55"
      />

      {/* Mobile: Left & Right Students clustered closely at bottom center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-center -space-x-2 sm:hidden"
      >
        <img
          src="/images/tmo-student-left.webp"
          alt="Siswa Teknik Mesin SMK Marhas Margahayu"
          className="h-[43vh] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
        />
        <img
          src="/images/tmo-student-right.webp"
          alt="Siswi Teknik Mesin SMK Marhas Margahayu"
          className="h-[43vh] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Tablet & Desktop: Left Student (Boy) & Right Student (Girl) framing center copy */}
      <img
        src="/images/tmo-student-left.webp"
        alt="Siswa Teknik Mesin SMK Marhas Margahayu"
        className="pointer-events-none absolute bottom-0 left-0 z-20 hidden w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:block sm:h-[56vh] md:h-[64vh] lg:left-2 lg:h-[74vh] xl:left-6 xl:h-[78vh]"
      />
      <img
        src="/images/tmo-student-right.webp"
        alt="Siswi Teknik Mesin SMK Marhas Margahayu"
        className="pointer-events-none absolute right-0 bottom-0 z-20 hidden w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:block sm:h-[56vh] md:h-[64vh] lg:right-2 lg:h-[74vh] xl:right-6 xl:h-[78vh]"
      />

      <Navbar variant="hero" />

      {/* Centered Concise Copy */}
      <div className="relative z-30 mx-auto flex h-full max-w-2xl flex-col items-center justify-start px-6 pt-28 text-center sm:justify-center sm:pt-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-orange-400 uppercase">
          Program Keahlian · SMK Marhas
        </p>

        <h1 className="font-display mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.3rem]">
          Teknik Mesin Plus Otomotif
        </h1>

        <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-white/90 sm:text-base">
          Kuasai pemesinan presisi dan teknologi otomotif berstandar industri.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://spmb.smkmarhas.sch.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold text-[#111827] shadow-lg transition hover:bg-white/90 sm:text-sm"
          >
            <span>Daftar Sekarang</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-white/15 px-6 py-3.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/25 sm:text-sm"
          >
            Profil Sekolah
          </Link>
        </div>
      </div>
    </section>
  );
}
