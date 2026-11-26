import Navbar, { ArrowUpRightIcon } from "@/components/Navbar";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[660px] w-full overflow-hidden bg-[#0a3c6b] select-none">
      {/* Layer 1: Full HD SMK Marhas Building & Sky Background */}
      <img
        src="/images/hero-marhas-bg.webp"
        alt="Gedung SMK Marhas Margahayu — SMK Pusat Keunggulan"
        className="absolute inset-0 z-0 h-full w-full origin-[50%_58%] scale-[1.1] object-cover object-center"
      />

      {/* Subtle atmospheric top & bottom readability vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,34,66,0.34) 0%, rgba(6,34,66,0.02) 26%, rgba(6,34,66,0) 64%, rgba(5,14,26,0.42) 100%)",
        }}
      />

      {/* Layer 2: Left & Right Student Models (HD Cutouts) */}
      <img
        src="/images/model-left.webp"
        alt="Siswi SMK Marhas Margahayu mengenakan seragam praktik"
        className="pointer-events-none absolute bottom-0 -left-7 z-20 h-[41vh] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:-left-2 sm:h-[56vh] md:left-0 md:h-[64vh] lg:left-1 lg:h-[72vh] xl:left-3 xl:h-[76vh]"
      />
      <img
        src="/images/model-right.webp"
        alt="Siswi SMK Marhas Margahayu mengenakan seragam sekolah"
        className="pointer-events-none absolute -right-9 bottom-0 z-20 h-[41vh] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:-right-2 sm:h-[56vh] md:right-0 md:h-[64vh] lg:right-1 lg:h-[72vh] xl:right-3 xl:h-[76vh]"
      />

      {/* Subtle bottom courtyard gradient for crisp bottom CTA contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[34%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,16,30,0) 0%, rgba(6,14,26,0.35) 55%, rgba(5,12,22,0.62) 100%)",
        }}
      />

      {/* Layer 3: Fixed Sticky Navigation */}
      <Navbar variant="hero" />

      {/* Layer 4: Headline & Primary CTA */}
      <div className="absolute inset-x-0 top-[13%] z-30 flex flex-col items-center px-6 text-center sm:top-auto sm:bottom-10 md:bottom-12">
        <h1 className="font-display text-3xl font-light uppercase tracking-[0.18em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:text-5xl md:text-[3.1rem]">
          SPMB 2027
        </h1>
        <p className="mt-5 max-w-xl text-sm font-medium leading-relaxed tracking-[0.02em] text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)] sm:mt-4 sm:text-base md:text-[17px]">
          Wujudkan Masa Depan Unggul Bersama SMK Marhas Margahayu.{" "}
          <span className="block sm:inline">
            Pendaftaran Resmi Telah Dibuka.
          </span>
        </p>

        {/* Mobile Secondary Action Button below subtitle */}
        <a
          href="#profil"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111827] sm:hidden"
        >
          <span>Profil Sekolah</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="M19 12l-7 7-7-7" />
          </svg>
        </a>

        {/* Desktop & Tablet inline CTA */}
        <div className="mt-6 hidden items-center justify-center gap-2.5 sm:flex">
          <a
            href="https://spmb.smkmarhas.sch.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-full bg-white px-8 py-4 text-[14px] font-semibold tracking-[0.01em] text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all hover:scale-[1.02] hover:bg-white/95 active:scale-[0.99]"
          >
            Daftar SPMB Sekarang
          </a>
          <a
            href="https://spmb.smkmarhas.sch.id/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka portal pendaftaran SPMB SMK Marhas"
            className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-white text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all hover:scale-[1.05] hover:bg-white/95 active:scale-[0.98]"
          >
            <ArrowUpRightIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-5 z-40 flex items-center justify-center gap-2 px-4 sm:hidden">
        <a
          href="https://spmb.smkmarhas.sch.id/"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer rounded-full bg-white px-5 py-3 text-[12.5px] font-semibold tracking-[0.01em] text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.32)] transition-transform active:scale-[0.98]"
        >
          Daftar SPMB Sekarang
        </a>
        <a
          href="https://spmb.smkmarhas.sch.id/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buka portal pendaftaran SPMB SMK Marhas"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.32)] transition-transform active:scale-[0.97]"
        >
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
