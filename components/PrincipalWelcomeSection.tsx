export default function PrincipalWelcomeSection() {
  return (
    <section
      id="profil"
      className="cv-auto relative overflow-hidden bg-gradient-to-b from-[#f8fbff] via-white to-white pt-16 pb-0 text-[#0b2340] sm:pt-24 lg:pt-28"
    >
      {/* Subtle organic ambient accents (radial gradients instead of heavy GPU Gaussian blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-96 w-96"
        style={{
          background:
            "radial-gradient(circle, rgba(224,242,254,0.85) 0%, rgba(224,242,254,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 h-80 w-80"
        style={{
          background:
            "radial-gradient(circle, rgba(254,243,199,0.65) 0%, rgba(254,243,199,0) 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1220px] grid-cols-1 items-end gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Cutout with organic colorful editorial splash behind (not boxy) */}
        <div className="relative order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
          {/* Layered organic color shapes behind Ibu Kepala Sekolah */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-[310px] w-[310px] -translate-x-1/2 rounded-[44%_56%_62%_38%/48%_42%_58%_52%] bg-gradient-to-tr from-[#0073b8]/22 via-sky-200/75 to-amber-200/65 sm:h-[370px] sm:w-[370px] lg:left-4 lg:h-[420px] lg:w-[420px] lg:translate-x-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-1/2 h-60 w-60 -translate-x-1/2 sm:h-72 sm:w-72 lg:left-8 lg:translate-x-0"
            style={{
              background:
                "radial-gradient(circle, rgba(0,134,209,0.18) 0%, rgba(0,134,209,0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-0 h-36 w-36 sm:h-44 sm:w-44"
            style={{
              background:
                "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(251,191,36,0) 70%)",
            }}
          />
          {/* Subtle decorative dot pattern on top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 left-4 hidden h-28 w-28 opacity-45 sm:block"
            style={{
              backgroundImage:
                "radial-gradient(#007cc3 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <img
              src="/images/kepsek-cutout.webp"
              alt="Hj. Siti Maryam, S.H., M.M. — Kepala SMK Marhas Margahayu"
              loading="lazy"
              decoding="async"
              className="h-[370px] w-auto object-contain object-bottom drop-shadow-md sm:h-[450px] sm:drop-shadow-[0_14px_24px_rgba(11,35,64,0.16)] lg:h-[520px]"
            />
            {/* Soft dark gradient base under the portrait for crisp name legibility */}
            <div className="relative -mt-20 w-full max-w-[340px] rounded-2xl bg-gradient-to-t from-[#081c36] via-[#0b2749]/95 to-[#0e325c]/80 px-5 py-4 text-center text-white shadow-[0_14px_32px_rgba(8,28,54,0.28)] backdrop-blur-md">
              <p className="font-display text-base font-bold tracking-wide text-white sm:text-lg">
                Hj. Siti Maryam, S.H., M.M.
              </p>
              <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] text-sky-200 uppercase">
                Kepala SMK Marhas Margahayu
              </p>
            </div>
          </div>
        </div>

        {/* Right: Asymmetrical Editorial Pull-Quote with Mixed Typography */}
        <div className="order-1 relative pb-4 sm:pb-8 lg:order-2 lg:col-span-7 lg:self-center lg:pb-24">
          {/* Oversized decorative serif quote mark behind text */}
          <span
            aria-hidden="true"
            className="font-serif-quote pointer-events-none absolute -top-10 -left-3 text-[8rem] italic leading-none text-sky-200/85 select-none sm:-top-14 sm:-left-6 sm:text-[11rem]"
          >
            &ldquo;
          </span>

          {/* Slightly tilted organic tag */}
          <div className="relative z-10 inline-block -rotate-1 rounded-full bg-amber-100/85 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#0e4a8a] uppercase">
            Sambutan Kepala Sekolah
          </div>

          <h2 className="font-serif-quote relative z-10 mt-5 text-2xl font-medium italic leading-snug text-[#0b2340] sm:text-3xl lg:text-[2.2rem]">
            Mencetak generasi yang{" "}
            <span className="font-sans text-[0.92em] font-extrabold not-italic tracking-tight text-[#007cc3]">
              kompeten, berkarakter,
            </span>{" "}
            dan siap melangkah ke dunia industri.
          </h2>

          <blockquote className="relative z-10 mt-6 sm:pl-6">
            <p className="font-serif-quote text-lg leading-[1.75] text-slate-600 sm:text-[1.22rem]">
              &ldquo;Selamat datang di{" "}
              <span className="font-sans font-semibold text-[#0b2340]">
                SMK Marhas Margahayu
              </span>
              . Sebagai{" "}
              <span className="italic text-[#007cc3]">
                SMK Pusat Keunggulan
              </span>
              , kami hadir memadukan keterampilan vokasi modern, teknologi, dan
              nilai akhlak mulia untuk menyambut masa depan gemilang pada{" "}
              <span className="font-display font-semibold tracking-wide text-[#0b2340]">
                SPMB 2027
              </span>
              .&rdquo;
            </p>
          </blockquote>

          {/* Staggered Signature-style Sign-off */}
          <div className="relative z-10 mt-8 flex flex-col items-start sm:pl-14">
            <span className="font-signature text-3xl leading-none text-[#007cc3] sm:text-4xl">
              Hj. Siti Maryam, S.H., M.M.
            </span>
            <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
              Kepala SMK Marhas Margahayu · Pusat Keunggulan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
